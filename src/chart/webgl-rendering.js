/**
 * WebGL rendering: drivetrain vibration monitoring with up to 5 accelerometer channels of 5 million samples each.
 * The signals are simulated with a fixed seed, so every visit draws the same data.
 */
this.default = function () {
        var SAMPLE_RATE = 10000;        // samples per second (10 kHz)
        var CHUNK = 250000;             // samples generated per task, to keep the page responsive
        var CHANNELS = [
            { name: 'Main bearing', offset: 0, shaftHz: 0.25, meshHz: 3.1, burstEvery: 0 },
            { name: 'Gearbox input', offset: 5, shaftHz: 0.25, meshHz: 7.9, burstEvery: 0 },
            { name: 'Gearbox output', offset: 10, shaftHz: 25, meshHz: 412, burstEvery: 37 },
            { name: 'Generator drive end', offset: 15, shaftHz: 25, meshHz: 50, burstEvery: 0 },
            { name: 'Generator fan end', offset: 20, shaftHz: 25, meshHz: 100, burstEvery: 0 }
        ];

        /** Signals are cached for the browser session, so changing the series type or count does not regenerate them. */
        var cache = null;

        /**
         * Small, fast, seeded pseudo-random generator.
         */
        function random(seed) {
            return function () {
                seed = (seed * 9301 + 49297) % 233280;
                return seed / 233280;
            };
        }

        /**
         * Fill one channel: offset + shaft and gear-mesh tones whose amplitude follows a slow wind-load cycle,
         * approximately normal noise, and (for the gearbox output) a decaying impact every few tens of seconds.
         */
        function fillChannel(y, start, end, index, rand) {
            var c = CHANNELS[index];
            var twoPi = Math.PI * 2;
            for (var i = start; i < end; i++) {
                var t = i / SAMPLE_RATE;
                var load = 1 + 0.35 * Math.sin(twoPi * t / 90 + index) + 0.15 * Math.sin(twoPi * t / 23);
                var noise = (rand() + rand() + rand() - 1.5) * 0.5;
                var value = c.offset + load * (0.5 * Math.sin(twoPi * c.shaftHz * t) + 0.35 * Math.sin(twoPi * c.meshHz * t)) + noise;
                if (c.burstEvery) {
                    var since = t % c.burstEvery;
                    if (since < 0.5) { value += 2.4 * Math.exp(-since * 9) * Math.sin(twoPi * 180 * since); }
                }
                y[i] = value;
            }
        }

        var intl = new ej.base.Internationalization();
        var container = document.getElementById('container');
        var compact = ej.base.Browser.isDevice || container.offsetWidth < 600;
        var chart;
        var pointsPerSeries = 1000000;
        var seriesType = 'Scatter';
        var seriesCount = 5;
        var job = 0;               // increments to cancel an older generation run
        var renderStart = 0;
        var boosted = {};
        function setText(id, text) {
            var el = document.getElementById(id);
            if (el) { el.textContent = text; }
        }
        function alive() { return document.body.contains(container); }
        var hasWebGL = (function () {
            try {
                var canvas = document.createElement('canvas');
                return !!(canvas.getContext('webgl2') || canvas.getContext('webgl'));
            } catch (e) { return false; }
        }());
        function formatCount(n) { return intl.formatNumber(n, { format: 'n0' }); }

        /**
         * Generate (or extend) the cached signals in chunks; resolves with the cache once enough channels exist.
         */
        function ensureSignals(points, channels, run) {
            if (!cache || cache.points !== points) {
                cache = null; // release the previous arrays before allocating new ones
                var x = new Float64Array(points);
                for (var i = 0; i < points; i++) { x[i] = i / SAMPLE_RATE; }
                cache = { points: points, x: x, y: [], generatedMs: 0 };
            }
            var set = cache;
            return new Promise(function (resolve) {
                var started = performance.now();
                var channel = set.y.length;
                var offset = 0;
                var y = channel < channels ? new Float64Array(points) : null;
                var rand = random(1000 + channel);
                function step() {
                    if (run !== job || !alive()) { return; }  // a newer request or a sample switch cancels this run
                    if (channel >= channels) {
                        set.generatedMs += performance.now() - started;
                        resolve(set);
                        return;
                    }
                    var end = Math.min(points, offset + CHUNK);
                    fillChannel(y, offset, end, channel, rand);
                    offset = end;
                    var done = (channel * points + offset) / (channels * points);
                    setText('wgl-progress', 'Generating ' + formatCount(points * channels) + ' samples\u2026 ' + Math.round(done * 100) + '%');
                    if (offset >= points) {
                        set.y.push(y);
                        channel++;
                        offset = 0;
                        y = channel < channels ? new Float64Array(points) : null;
                        rand = random(1000 + channel);
                    }
                    window.setTimeout(step, 0);
                }
                step();
            });
        }

        function updateKpis(set) {
            setText('wgl-points', formatCount(pointsPerSeries * seriesCount));
            setText('wgl-points-note', seriesCount + ' \u00d7 ' + formatCount(pointsPerSeries) + ' per series');
        }

        function render() {
            var run = ++job;
            if (cache && cache.points !== pointsPerSeries && chart && !chart.isDestroyed) {
                chart.destroy();  // release the old arrays before allocating a different size
                chart = null;
            }
            document.getElementById('wgl-shell').classList.add('wgl-busy');
            setText('wgl-time', '\u2026');
            setText('wgl-renderer', hasWebGL ? 'Waiting for chart' : 'WebGL is not available in this browser');
            ensureSignals(pointsPerSeries, seriesCount, run).then(function (set) {
                if (run !== job || !alive()) { return; }
                updateKpis(set);
                setText('wgl-progress', 'Rendering\u2026');
                if (chart && !chart.isDestroyed) { chart.destroy(); }
                boosted = {};

                chart = new ej.charts.Chart({
                    title: 'Drivetrain Vibration Analysis',
                    subTitle: 'Acceleration per sensor, offset by 5 g for readability',
                    titleStyle: { fontWeight: '600', size: compact ? '14px' : '16px' },
                    subTitleStyle: { size: compact ? '11px' : '12px' },
                    primaryXAxis: {
                        valueType: 'Double', title: 'Time (s)', labelFormat: '{value}s', edgeLabelPlacement: 'Shift',
                        minimum: 0, maximum: pointsPerSeries / SAMPLE_RATE, majorGridLines: { width: 0 }
                    },
                    primaryYAxis: {
                        title: 'Acceleration (g)', labelFormat: '{value}', minimum: -5, maximum: seriesCount * 5, interval: 5,
                        lineStyle: { width: 0 }, majorTickLines: { width: 0 }, majorGridLines: { dashArray: '3,3' }
                    },
                    chartArea: { border: { width: 0 } },
                    // WebGL rendering: series above the threshold draw on the GPU from typed arrays.
                    boostSettings: { enable: true, useGPUTranslation: true, seriesThreshold: 50, chunkSize: 3000 },
                    series: set.y.slice(0, seriesCount).map(function (y, i) {
                        return {
                            type: seriesType, name: CHANNELS[i].name, width: 1,
                            opacity: seriesType === 'Area' ? 0.55 : 1,
                            marker: { width: 2, height: 2 },
                            animation: { enable: false },
                            boostThreshold: 5000,
                            dataSource: { x: set.x, y: y },
                            xName: 'x', yName: 'y'
                        };
                    }),
                    legendSettings: { visible: false, position: 'Top' },
                    zoomSettings: { enableSelectionZooming: true, enableMouseWheelZooming: true, enablePan: true, mode: 'X' },
                    height: compact ? '420px' : '480px',
                    // custom code start
                    load: function (args) {
                        var selectedTheme = location.hash.split('/')[1];
                        selectedTheme = selectedTheme ? selectedTheme : 'Fluent2';
                        args.chart.theme = (selectedTheme.charAt(0).toUpperCase() +
                            selectedTheme.slice(1)).replace(/-dark/i, 'Dark').replace(/contrast/i, 'Contrast').replace(/-highContrast/i, 'HighContrast');
                        renderStart = performance.now();
                    },
                    // custom code end
                    loaded: function () {
                        // Measure to the next frame so the GPU draw is included.
                        window.requestAnimationFrame(function () {
                            if (run !== job) { return; }
                            if (renderStart) {
                                setText('wgl-time', intl.formatNumber(performance.now() - renderStart, { format: 'n1' }) + ' ms');
                                renderStart = 0;
                            }
                            if (!Object.keys(boosted).length) {
                                setText('wgl-renderer', hasWebGL ? 'No boost state reported' : 'WebGL is not available in this browser');
                            }
                            setText('wgl-progress', '');
                            document.getElementById('wgl-shell').classList.remove('wgl-busy');
                        });
                    },
                    boostStateChanged: function (args) {
                        boosted[args.series.name] = args.isBoosted;
                        var names = Object.keys(boosted);
                        var onGpu = names.filter(function (n) { return boosted[n]; }).length;
                        var summary = onGpu + ' of ' + seriesCount + ' series on the GPU';
                        setText('wgl-renderer', onGpu === names.length ? 'WebGL: ' + summary : summary + ' (' + args.reason + ')');
                    },
                    boostFallback: function (args) {
                        setText('wgl-renderer', 'Fallback: ' + args.message);
                    }
                });
                chart.appendTo('#container');
            });
        }

        var pointsList = new ej.dropdowns.DropDownList({
            index: 2, width: '100%',
            change: function () { pointsPerSeries = +pointsList.value; render(); }
        });
        pointsList.appendTo('#wgl-points-select');

        var typeList = new ej.dropdowns.DropDownList({
            index: 0, width: '100%',
            change: function () { seriesType = typeList.value; render(); }
        });
        typeList.appendTo('#wgl-type-select');

        var countList = new ej.dropdowns.DropDownList({
            index: 3, width: '100%',
            change: function () { seriesCount = +countList.value; render(); }
        });
        countList.appendTo('#wgl-count-select');

        render();
};
