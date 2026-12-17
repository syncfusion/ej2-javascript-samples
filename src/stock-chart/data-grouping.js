var HOUR_MS = 3600000;
var DAY_MS = 24 * HOUR_MS;
var TOTAL_POINTS = 26280; // 3 years x 365 days x 24 hours

var intervals = [
    { text: '1H', label: '1 Hour', type: 'Hours', multiple: 1 },
    { text: '4H', label: '4 Hours', type: 'Hours', multiple: 4 },
    { text: '12H', label: '12 Hours', type: 'Hours', multiple: 12 },
    { text: '1D', label: '1 Day', type: 'Days', multiple: 1 },
    { text: '1W', label: '1 Week', type: 'Weeks', multiple: 1 },
    { text: '1M', label: '1 Month', type: 'Months', multiple: 1 }
];

// 'days' is the length of the window that ends at the last data point. 0 means the whole data set.
var ranges = [
    { text: '5D', label: '5 Days', days: 5 },
    { text: '1M', label: '1 Month', days: 30 },
    { text: '3M', label: '3 Months', days: 91 },
    { text: '6M', label: '6 Months', days: 182 },
    { text: '1Y', label: '1 Year', days: 365 },
    { text: 'All', label: 'All', days: 0 }
];

function roundValue(value) {
    return Math.round(value * 100) / 100;
}

/**
 * Generates deterministic hourly OHLC data (no random values between page loads).
 * The first bar is 2022-01-02 00:00 and the last bar is 2024-12-31 23:00.
 */
function generateHourlyData() {
    var data = [];
    var start = new Date(2022, 0, 2).getTime();
    var seed = 20220102;
    var random = function () {
        seed = (seed + 0x6D2B79F5) | 0;
        var t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
    // Smooth market cycles plus a mean-reverting random walk keep the price in a realistic band.
    var target = function (i) {
        return 150 + 35 * Math.sin(i / 3600) + 15 * Math.sin(i / 640) + i * 0.0009;
    };
    var deviation = 0;
    var price = target(0);
    for (var i = 0; i < TOTAL_POINTS; i++) {
        var open = price;
        deviation = deviation * 0.985 + (random() - 0.5) * 2.4;
        var close = Math.max(5, target(i + 1) + deviation);
        var high = Math.max(open, close) * (1 + random() * 0.004);
        var low = Math.min(open, close) * (1 - random() * 0.004);
        data.push({
            x: new Date(start + i * HOUR_MS),
            open: roundValue(open),
            high: roundValue(high),
            low: roundValue(low),
            close: roundValue(close)
        });
        price = close;
    }
    return data;
}

/** Start of the data-grouping bucket (browser local time, weeks start on Sunday) the date belongs to. */
function bucketStart(date, interval) {
    var y = date.getFullYear();
    var m = date.getMonth();
    var d = date.getDate();
    switch (interval.type) {
    case 'Hours':
        return new Date(y, m, d, Math.floor(date.getHours() / interval.multiple) * interval.multiple).getTime();
    case 'Days':
        return new Date(y, m, d).getTime();
    case 'Weeks':
        return new Date(y, m, d - date.getDay()).getTime();
    default:
        return new Date(y, m, 1).getTime();
    }
}

function countBars(data, interval) {
    var count = 0;
    var last = NaN;
    for (var i = 0; i < data.length; i++) {
        var key = bucketStart(data[i].x, interval);
        if (key !== last) {
            count++;
            last = key;
        }
    }
    return count;
}

function formatDate(date) {
    var pad = function (n) { return (n < 10 ? '0' : '') + n; };
    return date.getFullYear() + '-' + pad(date.getMonth() + 1) + '-' + pad(date.getDate());
}

/**
 * Sample for Stock Chart data grouping with interval and range selection
 */
this.default = function () {
    var hourlyData = generateHourlyData();
    var dataStart = hourlyData[0].x;
    // Exclusive end of the data (the instant after the last hourly bar).
    var dataEnd = new Date(hourlyData[hourlyData.length - 1].x.getTime() + HOUR_MS);
    var totalBarsCache = {};

    var selectedInterval = intervals[3];
    var selectedRange = ranges[1];

    var info = document.getElementById('dg-info');

    /** Returns the [from, to) window of the selected range, `to` being exclusive. */
    var getWindow = function () {
        if (selectedRange.days === 0) {
            return { from: dataStart, to: dataEnd };
        }
        return { from: new Date(dataEnd.getTime() - selectedRange.days * DAY_MS), to: dataEnd };
    };

    var visibleData = function () {
        var win = getWindow();
        var from = win.from.getTime();
        var to = win.to.getTime();
        return hourlyData.filter(function (bar) {
            return bar.x.getTime() >= from && bar.x.getTime() < to;
        });
    };

    var groupingSettings = function () {
        return {
            enabled: true,
            // Always group, using exactly the selected interval instead of a size picked from the plot width.
            forced: true,
            // A tiny pixel width keeps the plot-width capacity larger than any bar count, so the single unit below is always used.
            groupPixelWidth: 0.001,
            approximation: 'Ohlc',
            units: [{ intervalType: selectedInterval.type, intervals: [selectedInterval.multiple] }]
        };
    };

    var chip = function (text) {
        return '<span style="display: inline-block; padding: 1px 10px; margin-right: 4px; border-radius: 10px; background: #4f46e5; ' +
            'color: #fff; font-size: 12px; font-weight: 600; text-transform: uppercase;">' + text + '</span>';
    };

    var updateInfo = function (inView) {
        var key = selectedInterval.text;
        if (totalBarsCache[key] === undefined) {
            totalBarsCache[key] = countBars(hourlyData, selectedInterval);
        }
        var win = getWindow();
        var viewBars = countBars(inView, selectedInterval);
        info.innerHTML =
            chip('Interval ' + selectedInterval.text.toLowerCase()) +
            '<span class="dg-stat">' +
                totalBarsCache[key].toLocaleString('en-US') +
                ' bars aggregated from ' +
                hourlyData.length.toLocaleString('en-US') +
                ' hourly points' +
            '</span>' +
            '<span class="dg-sep" aria-hidden="true">  </span>' +
            chip('Range ' + selectedRange.text) +
            '<span class="dg-stat">' +
                formatDate(win.from) + ' to ' + formatDate(win.to) +
                ', ' + viewBars.toLocaleString('en-US') +
                ' bars in view' +
            '</span>';
    };

    var stockChart = new ej.charts.StockChart({
        title: 'NOVA/USD Price History',
        border: { width: 0 },
        chartArea: { border: { width: 0 } },
        primaryXAxis: {
            valueType: 'DateTime', majorGridLines: { width: 0 }, crosshairTooltip: { enable: true }, edgeLabelPlacement: 'Shift'
        },
        primaryYAxis: {
            title: 'Price (USD)', labelFormat: '${value}', opposedPosition: false, labelPosition: 'Outside', tickPosition: 'Outside',
            lineStyle: { width: 0 }, majorTickLines: { height: 0 },
            crosshairTooltip: { enable: true }
        },
        series: [{
            dataSource: visibleData(),
            enableSolidCandles: true,
            xName: 'x',
            open: 'open',
            high: 'high',
            low: 'low',
            close: 'close',
            yName: 'close',
            type: 'Candle',
            dataGrouping: groupingSettings()
        }],
        enablePeriodSelector: false,
        enableSelector: false,
        tooltip: { enable: true },
        crosshair: { enable: true, lineType: 'Both' },
        zoomSettings: {
            enableSelectionZooming: true,
            enableMouseWheelZooming: true,
            enablePinchZooming: true,
            enablePan: true,
            mode: 'X'
        },
        // custom code start
        load: function (args) {
            var selectedTheme = location.hash.split('/')[1];
            selectedTheme = selectedTheme ? selectedTheme : 'Fluent2';
            args.stockChart.theme = (selectedTheme.charAt(0).toUpperCase() +
                selectedTheme.slice(1)).replace(/-dark/i, 'Dark').replace(/contrast/i, 'Contrast').replace(/-highContrast/i, 'HighContrast');
        }
        // custom code end
    });
    stockChart.appendTo('#container');
    updateInfo(stockChart.series[0].dataSource);

    var apply = function () {
        var inView = visibleData();
        stockChart.series[0].dataSource = inView;
        stockChart.series[0].dataGrouping = groupingSettings();
        stockChart.refresh();
        updateInfo(inView);
    };

    var intervalList = new ej.dropdowns.DropDownList({
        dataSource: intervals.map(function (i) { return { text: i.text, label: i.label }; }),
        fields: { text: 'label', value: 'text' },
        value: selectedInterval.text,
        width: '100%',
        popupHeight: '260px',
        change: function (args) {
            selectedInterval = intervals.filter(function (i) { return i.text === args.value; })[0];
            apply();
        }
    });
    intervalList.appendTo('#dg-interval');

    var rangeList = new ej.dropdowns.DropDownList({
        dataSource: ranges.map(function (r) { return { text: r.text, label: r.label }; }),
        fields: { text: 'label', value: 'text' },
        value: selectedRange.text,
        width: '100%',
        popupHeight: '260px',
        change: function (args) {
            selectedRange = ranges.filter(function (r) { return r.text === args.value; })[0];
            apply();
        }
    });
    rangeList.appendTo('#dg-range');
};
