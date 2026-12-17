/**
 * Smart data labels: solar's share of electricity generation on a Line series, where several countries' lines converge.
 */
this.default = function () {
        var YEARS = [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025];
        var SOLAR_SHARE_DATA = {
            'China': [0.7, 1.1, 1.8, 2.5, 3.0, 3.4, 3.8, 4.8, 6.2, 8.3, 11.1],
            'India': [0.5, 0.9, 1.5, 2.4, 2.3, 3.4, 3.9, 5.3, 6.0, 7.0, 9.4],
            'Japan': [3.4, 4.1, 5.0, 5.7, 6.4, 7.5, 8.1, 8.8, 9.6, 9.5, 9.8],
            'Brazil': [0.0, 0.0, 0.1, 0.6, 1.1, 1.7, 2.6, 4.4, 7.2, 9.6, 11.8],
            'United Kingdom': [2.2, 3.1, 3.4, 3.8, 3.8, 4.0, 3.9, 4.1, 4.7, 5.2, 6.6]
        };

        /** Economies in legend order. Hidden ones can be switched on from the legend. */
        var ECONOMIES = [
            { name: 'China', shape: 'Diamond', visible: true },
            { name: 'India', shape: 'Rectangle', visible: true },
            { name: 'Japan', shape: 'Pentagon', visible: true },
            { name: 'Brazil', shape: 'InvertedTriangle', visible: true },
            { name: 'United Kingdom', shape: 'Diamond', visible: true }
        ];

        var container = document.getElementById('container');
        var compact = ej.base.Browser.isDevice || container.offsetWidth < 600;
        var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        function setText(id, text) {
            var el = document.getElementById(id);
            if (el) { el.textContent = text; }
        }
        var visibility = {};
        ECONOMIES.forEach(function (e) { visibility[e.name] = e.visible; });
        var chart;
        var overlapAction = 'None';
        var pointerShape = 'Arrow';
        var connectorOpacity = 0.5;

        function buildSeries(animate) {
            return ECONOMIES.map(function (e) {
                return {
                    type: 'Line', name: e.name, xName: 'x', yName: 'y',
                    dataSource: YEARS.map(function (y, i) { return { x: String(y), y: SOLAR_SHARE_DATA[e.name][i] }; }),
                    visible: visibility[e.name],
                    width: 2,
                    animation: { enable: animate && !reduceMotion },
                    legendShape: 'SeriesType',
                    marker: {
                        visible: true, width: 8, height: 8, shape: e.shape, isFilled: true,
                        // Smart labels: the same settings on every series, so collisions are resolved across all of them.
                        dataLabel: {
                            visible: true, format: 'n1', position: 'Top',
                            font: { size: compact ? '9px' : '11px', fontWeight: '600' },
                            smartLabelSettings: {
                                seriesOverlapAction: overlapAction,
                                pointerShape: pointerShape,
                                connectorLineStyle: { opacity: connectorOpacity }
                            }
                        }
                    }
                };
            });
        }

        function redraw() {
            if (!chart || chart.isDestroyed) { return; }
            chart.series = buildSeries(false);
            chart.refresh();
        }

        chart = new ej.charts.Chart({
            title: 'Solar\u2019s Share of Electricity Generation',
            subTitle: 'Source: Ember, Yearly Electricity Data (2015 - 2025)',
            titleStyle: { fontWeight: '600', size: compact ? '14px' : '16px' },
            subTitleStyle: { size: compact ? '11px' : '12px' },
            primaryXAxis: { valueType: 'Category', majorGridLines: { width: 0 }, majorTickLines: { width: 0 } },
            primaryYAxis: {
                minimum: 0, labelFormat: '{value}%', title: 'Share of generation', rangePadding: 'Round',
                lineStyle: { width: 0 }, majorTickLines: { width: 0 }, majorGridLines: { dashArray: '4,4' }
            },
            chartArea: { border: { width: 0 } },
            series: buildSeries(true),
            // Chart-level smart labels: collision detection against labels, markers, series shapes and chart bounds.
            enableSmartLabels: true,
            // Keep a single label when two series share a point and the same text.
            showDuplicateLabels: false,
            legendSettings: { visible: true, position: 'Top', enableHighlight: true, toggleVisibility: true },
            tooltip: { enable: true, shared: true, header: '<b>${point.x}</b>', format: '${series.name}: <b>${point.y}</b>' },
            height: compact ? '460px' : '540px',
            textRender: function (args) { args.text = args.text + '%'; },
            legendClick: function (args) {
                visibility[args.series.name] = !args.series.visible;
            },
            // custom code start
            load: function (args) {
                var selectedTheme = location.hash.split('/')[1];
                selectedTheme = selectedTheme ? selectedTheme : 'Fluent2';
                args.chart.theme = (selectedTheme.charAt(0).toUpperCase() +
                    selectedTheme.slice(1)).replace(/-dark/i, 'Dark').replace(/contrast/i, 'Contrast').replace(/-highContrast/i, 'HighContrast');
            },
            // custom code end
            loaded: function () {
                var visibleSeries = ECONOMIES.filter(function (e) { return visibility[e.name]; }).length;
                var labels = container.querySelectorAll('[id*="_Text_"]').length;
                setText('csl-count', labels + ' of ' + visibleSeries * YEARS.length + ' labels placed for ' +
                    visibleSeries + ' economies');
            }
        });
        chart.appendTo('#container');
    

        // Property panel

        var smartLabels = new ej.buttons.Switch({
            checked: true,
            change: function (e) { if (chart) { chart.enableSmartLabels = e.checked; redraw(); } }
        });
        smartLabels.appendTo('#csl-smart');

        var overlap = new ej.dropdowns.DropDownList({
            index: 1, width: '100%',
            change: function () { overlapAction = overlap.value; redraw(); }
        });
        overlap.appendTo('#csl-overlap');

        var pointer = new ej.dropdowns.DropDownList({
            index: 0, width: '100%',
            change: function () { pointerShape = pointer.value; redraw(); }
        });
        pointer.appendTo('#csl-pointer');

        var duplicates = new ej.buttons.Switch({
            checked: false,
            change: function (e) { if (chart) { chart.showDuplicateLabels = e.checked; redraw(); } }
        });
        duplicates.appendTo('#csl-duplicates');

        document.getElementById('csl-opacity').onchange = function (e) {
            connectorOpacity = +document.getElementById('csl-opacity').value;
            redraw();
        };
};
