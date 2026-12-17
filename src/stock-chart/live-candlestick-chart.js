/*
 * Wrap the entire module body in an IIFE so every `var`
 * and `function` declared below lives in this file's
 * closure, not on the global object. Without this, the
 * `var stockChart = null;` declaration at the top of this
 * file is a global property, and the binance sample's
 * module also declares `var stockChart = null;` as a
 * global property at its top level. Both files then
 * share the same `stockChart` global, so when the binance
 * sample is re-entered (its <script> tag is removed and
 * re-added by the registry teardown, which re-runs the
 * binance file's top-level var declarations), the binance
 * file's `var stockChart = null;` clobbers the live
 * candlestick's `stockChart` reference. The chart on
 * screen is still mounted, but `getCandlesSeries()` reads
 * a null `stockChart` from the global and silently
 * no-ops every setData() / addPoint() call -- which is
 * exactly the "frozen candle" symptom in the screenshot.
 *
 * Hoisting the entire module into a closure eliminates
 * the global namespace collision entirely. The
 * `this.default` function we attach is the only export;
 * everything else (state, helpers, timers) stays private
 * to this sample.
 */
(function () {
'use strict';

/*
 * The sample browser evaluates this file as a plain
 * function call, so once we enter the IIFE the bare
 * keyword `this` is `undefined` under 'use strict'. The
 * contract this file relies on is that
 * `this.default = function () { ... }` assigns the entry
 * point onto whatever object the sample browser passes
 * in (usually `window` or its own `default` host). Capture
 * that host here, before strict-mode makes `this` undefined,
 * so the assignment at the bottom of the file still works.
 * If we somehow ran without an outer host, fall back to
 * `window` so the assignment is at least a no-op rather
 * than a TypeError.
 */
var moduleHost = (typeof this !== 'undefined' && this) || window;

/*
 * Simulated one-minute candle in milliseconds.
 */
var ONE_MINUTE_MS = 60 * 1000;

/*
 * Tick frequency for updating the chart.
 * In a real app this would be ~60000 (one minute).
 * For demo purposes it is 100 ms so changes are visible quickly.
 */
var UPDATE_INTERVAL_MS = 100;

/*
 * After this many ticks, a brand-new one-minute candle is appended.
 */
var UPDATES_PER_CANDLE = 10;

/*
 * Animation is disabled for setData() because it is called frequently.
 */
var UPDATE_ANIMATION_DURATION = 0;

/*
 * Short animation when a new candle is added via addPoint().
 */
var ADD_ANIMATION_DURATION = 100;

/*
 * Multiplier used to amplify the random price walk so the chart
 * shows visible movement within the demo interval.
 */
var PRICE_MOVEMENT_MULTIPLIER = 2;

/*
 * Number of historical one-minute candles generated locally.
 */
var INITIAL_CANDLE_COUNT = 120;

/*
 * Starting price used when generating the historical data.
 */
var INITIAL_PRICE = 375;

/*
 * Local in-memory candle data, replacing an external API.
 */
var stocksData = [];

/*
 * Reference to the rendered StockChart instance.
 */
var stockChart = null;

/*
 * Interval id for the dynamic update timer.
 */
var updateTimer = null;

/*
 * setInterval id that waits for the chart's series to
 * become available before starting the update timer.
 * Tracked at module scope so disposeSamples() can cancel
 * it; otherwise a stale wait interval from a previous
 * mount can race with a new one and leave updateTimer
 * stuck or pointing at a dead series after navigating
 * between samples.
 */
var waitForSeriesTimer = null;

/*
 * Counts ticks since the last candle was added.
 */
var updateIndex = 0;

/*
 * Guards against updates firing while the page is unloading.
 */
var isPageClosing = false;

/*
 * Increments every time the sample is (re-)entered.
 * Captured by every timer / WebSocket callback so that
 * stale callbacks from a previous mount no-op against a
 * new chart instance. This prevents the "leaked state"
 * bug where navigating from one sample to another (or
 * re-entering the same sample) leaves the previous
 * setInterval firing against a destroyed chart.
 */
var sampleInstanceId = 0;

/*
 * Holds the currently mounted chart so disposeSamples()
 * can destroy it before a new instance is created.
 */
var activeChart = null;

/*
 * =====================================================
 * HTML ELEMENT IDS
 * =====================================================
 *
 * Element lookups are performed INSIDE each helper, not cached
 * at module load time. The sample browser injects the
 * .control-section markup after (or replaces it after) the JS
 * module is evaluated, so a reference captured at module
 * load would point to a detached node and the update would
 * silently no-op. Re-resolving by ID every call guarantees
 * we talk to the currently mounted DOM.
 */

var ELEMENT_IDS = {
    connectionStatus: 'connection-status',
    candleStatus: 'candle-status',
    openValue: 'open-value',
    highValue: 'high-value',
    lowValue: 'low-value',
    closeValue: 'close-value',
    volumeValue: 'volume-value'
};

/*
 * =====================================================
 * DISPLAY HELPERS
 * =====================================================
 */

function setElementValue(elementId, value) {
    var element = document.getElementById(elementId);
    if (element) {
        element.textContent = value;
    }
}

function updateConnectionStatus(message, statusClass) {
    var element = document.getElementById(ELEMENT_IDS.connectionStatus);
    if (!element) {
        return;
    }
    element.textContent = message;
    element.className = 'connection-status ' + statusClass;
}

function formatPrice(value) {
    if (!isFinite(value)) {
        return '\u2014';
    }
    return Number(value).toFixed(2);
}

function formatVolume(value) {
    if (!isFinite(value)) {
        return '\u2014';
    }
    return Number(value).toFixed(4);
}

function updateMarketValues(candle, status) {
    if (!candle) {
        return;
    }
    setElementValue(ELEMENT_IDS.openValue, formatPrice(candle.open));
    setElementValue(ELEMENT_IDS.highValue, formatPrice(candle.high));
    setElementValue(ELEMENT_IDS.lowValue, formatPrice(candle.low));
    setElementValue(ELEMENT_IDS.closeValue, formatPrice(candle.close));
    setElementValue(ELEMENT_IDS.volumeValue, formatVolume(candle.volume));
    setElementValue(ELEMENT_IDS.candleStatus, status);
}

/*
 * Round a number to 4 decimal places.
 */
function correctFloat(value) {
    return Number(value.toFixed(4));
}

/*
 * Random number between min and max.
 */
function randomBetween(minimum, maximum) {
    return minimum + Math.random() * (maximum - minimum);
}

/*
 * The timestamp (ms) representing the start of the current minute.
 */
function getCurrentMinute() {
    return Math.floor(Date.now() / ONE_MINUTE_MS) * ONE_MINUTE_MS;
}

/*
 * Build a single historical OHLCV candle.
 */
function createHistoricalCandle(timestamp, openingPrice) {
    var movement = randomBetween(-1.5, 1.5);
    var close = correctFloat(Math.max(1, openingPrice + movement));
    var high = correctFloat(
        Math.max(openingPrice, close) + randomBetween(0.05, 0.7)
    );
    var low = correctFloat(
        Math.max(1, Math.min(openingPrice, close) - randomBetween(0.05, 0.7))
    );
    return {
        x: new Date(timestamp),
        open: correctFloat(openingPrice),
        high: high,
        low: low,
        close: close,
        volume: correctFloat(randomBetween(1, 30))
    };
}

/*
 * Populate `stocksData` with `INITIAL_CANDLE_COUNT` historical candles.
 * This replaces the typical "fetch every minute from an API" flow
 * with a deterministic local array.
 */
function createInitialLocalData() {
    var currentMinute = getCurrentMinute();
    var startingTime = currentMinute - (INITIAL_CANDLE_COUNT - 1) * ONE_MINUTE_MS;
    var price = INITIAL_PRICE;
    stocksData = [];
    for (var index = 0; index < INITIAL_CANDLE_COUNT; index++) {
        var timestamp = startingTime + index * ONE_MINUTE_MS;
        var candle = createHistoricalCandle(timestamp, price);
        stocksData.push(candle);
        price = candle.close;
    }
}

/*
 * Resolve the underlying Candle series that supports setData / addPoint.
 * Tries the StockChart series first, then falls back to the inner Chart.
 */
function getCandlesSeries() {
    if (
        stockChart && stockChart.series && stockChart.series.length &&
        typeof stockChart.series[0].setData === 'function' &&
        typeof stockChart.series[0].addPoint === 'function'
    ) {
        return stockChart.series[0];
    }
    if (
        stockChart && stockChart.chart && stockChart.chart.series &&
        stockChart.chart.series.length &&
        typeof stockChart.chart.series[0].setData === 'function' &&
        typeof stockChart.chart.series[0].addPoint === 'function'
    ) {
        return stockChart.chart.series[0];
    }
    return null;
}

/*
 * Build an updated version of the current (in-progress) candle.
 * Open price is preserved; close/high/low/volume are re-randomized.
 */
function createUpdatedCandle(currentCandle) {
    var movement = correctFloat((Math.random() - 0.5) * PRICE_MOVEMENT_MULTIPLIER);
    var newClose = correctFloat(Math.max(1, currentCandle.close + movement));
    return {
        x: currentCandle.x,
        open: currentCandle.open,
        high: correctFloat(Math.max(currentCandle.high, newClose)),
        low: correctFloat(Math.min(currentCandle.low, newClose)),
        close: newClose,
        volume: correctFloat(currentCandle.volume + randomBetween(0.01, 0.3))
    };
}

/*
 * Build the next one-minute candle, opening at the previous close.
 */
function createNewCandle(previousCandle) {
    var openingPrice = previousCandle.close;
    return {
        x: new Date(previousCandle.x.getTime() + ONE_MINUTE_MS),
        open: openingPrice,
        high: openingPrice,
        low: openingPrice,
        close: openingPrice,
        volume: correctFloat(randomBetween(0.1, 1))
    };
}

/*
 * Same timestamp as the last candle -> update the current candle.
 * ============================================================
 * >>> series.setData() is called here to replace the last point <<<
 * ============================================================
 */
function updateCurrentPoints(candle) {
    var series = getCandlesSeries();
    if (!series) {
        return;
    }
    series.setData(candle, UPDATE_ANIMATION_DURATION);
}

/*
 * New timestamp (one minute later) -> append a new candle.
 * ===========================================================
 * >>> series.addPoint() is called here to append a new point <<<
 * ===========================================================
 */
function addNewPoint(candle) {
    var series = getCandlesSeries();
    if (!series) {
        return;
    }
    series.addPoint(candle, ADD_ANIMATION_DURATION);
}

/*
 * Decide whether the current tick should update the existing candle
 * or append a new one, then call the appropriate series method.
 *
 * `myInstanceId` is captured by the timer closure so that ticks
 * queued before disposeSamples() ran can detect that the sample
 * has been unmounted and bail out instead of touching a chart
 * that no longer exists.
 */
function processDynamicUpdate(myInstanceId) {
    if (myInstanceId !== sampleInstanceId || isPageClosing || !stocksData.length) {
        return;
    }
    /*
     * The sample browser destroys the chart when navigating to the
     * next/previous sample without calling our teardown, so stop
     * the timers once the chart or its container is gone.
     */
    var container = document.getElementById('liveStock');
    if (!stockChart || stockChart.isDestroyed || !container || !container.isConnected ||
        !stockChart.chart || !stockChart.chart.series) {
        disposeSamples();
        return;
    }
    var lastIndex = stocksData.length - 1;
    var currentCandle = stocksData[lastIndex];
    var shouldAddNewCandle =
        updateIndex > 0 && updateIndex % UPDATES_PER_CANDLE === 0;

    if (shouldAddNewCandle) {
        var newCandle = createNewCandle(currentCandle);
        stocksData.push(newCandle);
        addNewPoint(newCandle);
        updateMarketValues(newCandle, 'New simulated one-minute candle');
    } else {
        var updatedCandle = createUpdatedCandle(currentCandle);
        stocksData[lastIndex] = updatedCandle;
        updateCurrentPoints(updatedCandle);
        updateMarketValues(updatedCandle, 'Current candle updated');
    }
    updateIndex++;
}

function startDynamicUpdates(myInstanceId) {
  
    if (updateTimer !== null) {
        clearInterval(updateTimer);
        updateTimer = null;
    }
    if (waitForSeriesTimer !== null) {
        clearInterval(waitForSeriesTimer);
        waitForSeriesTimer = null;
    }
    waitForSeriesTimer = setInterval(function () {
        /*
         * Bail if the sample was disposed or the chart was
         * replaced while we were waiting.
         */
        if (myInstanceId !== sampleInstanceId || isPageClosing) {
            clearInterval(waitForSeriesTimer);
            waitForSeriesTimer = null;
            return;
        }
        if (getCandlesSeries()) {
            clearInterval(waitForSeriesTimer);
            waitForSeriesTimer = null;
            updateTimer = setInterval(function () {
                processDynamicUpdate(myInstanceId);
            }, UPDATE_INTERVAL_MS);
        }
    }, 20);

    setTimeout(function () {
        if (myInstanceId === sampleInstanceId && updateTimer === null) {
            if (waitForSeriesTimer !== null) {
                clearInterval(waitForSeriesTimer);
                waitForSeriesTimer = null;
            }
            updateTimer = setInterval(function () {
                processDynamicUpdate(myInstanceId);
            }, UPDATE_INTERVAL_MS);
        }
    }, 5000);
}


function disposeSamples() {
    sampleInstanceId++;
    isPageClosing = false;

    if (updateTimer !== null) {
        clearInterval(updateTimer);
        updateTimer = null;
    }
    if (waitForSeriesTimer !== null) {
        clearInterval(waitForSeriesTimer);
        waitForSeriesTimer = null;
    }
    activeChart = null;
    stockChart = null;
    stocksData = [];
    updateIndex = 0;
}

moduleHost.default = function () {
    disposeSamples();
    var myInstanceId = sampleInstanceId;
    var REGISTRY_KEY = 'stock-chart/_liveSampleTeardowns';
    var registry = window[REGISTRY_KEY] = window[REGISTRY_KEY] || {};
    var myKey = 'stock-chart/live-candlestick-chart';
    Object.keys(registry).forEach(function (key) {
        if (key !== myKey && typeof registry[key] === 'function') {
            try {
                registry[key]();
            } catch (e) {
                /* The previous sample's teardown may already be done. */
            }
            delete registry[key];
        }
    });
    registry[myKey] = function () {
        disposeSamples();
        /*
         * CRITICAL: Force the next visit to re-evaluate this
         * .js file. The JS sample browser's loadScriptfile()
         * caches <script> tags by src and never re-runs the
         * module body on revisit. Without this removal, all
         * the var declarations at the top of this file keep
         * their old values (stocksData, updateTimer,
         * sampleInstanceId, activeChart, stockChart) and
         * this.default reuses stale state, which is why
         * the chart appears to mount but never updates.
         */
        var cachedTag = document.querySelector('script[src="src/stock-chart/live-candlestick-chart.js"]');
        if (cachedTag && cachedTag.parentNode) {
            cachedTag.parentNode.removeChild(cachedTag);
        }

        if (typeof execFunction !== 'undefined' && execFunction['stock-chart/live-candlestick-chart']) {
            delete execFunction['stock-chart/live-candlestick-chart'];
        }
        if (window.default) {
            window.default = undefined;
        }
    };

    createInitialLocalData();

    updateConnectionStatus('Local data ready', 'connected');
    updateMarketValues(
        stocksData.length ? stocksData[stocksData.length - 1] : null,
        stocksData.length ? 'Local data loaded' : 'No local data available'
    );

    stockChart = new ej.charts.StockChart({
        width: '100%',
        height: '100%',
        title: 'Real-Time Stock Market Data',
        chartArea: { border: { width: 0 } },
        primaryXAxis: {
            valueType: 'DateTime',
            intervalType: 'Auto',
            labelFormat: 'HH:mm',
            lineStyle: { color: 'transparent' },
            majorGridLines: { width: 1, color: '#e5e7eb' },
            crosshairTooltip: { enable: false }
        },
        primaryYAxis: {
            labelPosition: 'Outside',
            lineStyle: { color: 'transparent' },
            majorTickLines: { color: 'transparent', height: 0 },
            majorGridLines: { width: 0.5, color: '#e5e7eb' },
            crosshairTooltip: { enable: false }
        },
        crosshair: { enable: false },
        tooltip: { enable: false },
        series: [
            {
                dataSource: stocksData,
                type: 'Candle',
                xName: 'x',
                open: 'open',
                high: 'high',
                low: 'low',
                close: 'close',
                volume: 'volume',
                name: 'Local dynamic data',
                bullFillColor: '#90EE90',
                bearFillColor: '#FF7F7F',
                enableSolidCandles: true,
                border: { width: 1 },
                animation: { enable: false },
                lastValueLabel: {
                    enable: true,
                    background: '#FF7F7F',
                    dashArray: '3,2',
                    lineWidth: 0.5,
                    font: { color: '#ffffff', size: '11px' }
                }
            }
        ],
        seriesType: [],
        indicatorType: [],
        trendlineType: [],
        periods: [
            { text: '15m', interval: 15, intervalType: 'Minutes' },
            { text: '1h', interval: 1, intervalType: 'Hours', selected: true },
            { text: 'All' }
        ],
        enableCustomRange: false,
        // custom code start
        load: function (args) {
            var selectedTheme = location.hash.split('/')[1];
            selectedTheme = selectedTheme ? selectedTheme : 'Fluent2';
            args.stockChart.theme = (selectedTheme.charAt(0).toUpperCase() +
                selectedTheme.slice(1)).replace(/-dark/i, 'Dark').replace(/contrast/i, 'Contrast').replace(/-highContrast/i, 'HighContrast');
        }
        // custom code end
    });
    activeChart = stockChart;
    stockChart.appendTo('#liveStock');
    startDynamicUpdates(myInstanceId);

   addEventListener('beforeunload', function () {
        isPageClosing = true;
        if (updateTimer !== null) {
            clearInterval(updateTimer);
            updateTimer = null;
        }
    });
};

})();
