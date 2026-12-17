this.default = function () {
    var chart = new ej.charts.Chart({
        primaryXAxis: {
            valueType: 'Category', majorGridLines: { width: 0 }, majorTickLines: { width: 0 },
            labelIntersectAction: ej.base.Browser.isDevice ? 'Rotate45' : 'Wrap'
        },
        primaryYAxis: {
            title: 'Electricity generation (TWh)', labelFormat: 'n0', lineStyle: { width: 0 },
            majorTickLines: { width: 0 }, majorGridLines: { dashArray: '3,3' },
            breaks: [{
                enable: true, start: 5000, end: 10000, gap: 14, lineType: 'Wave', fill: '#CBD5E1', opacity: 1,
                border: { color: '#64748B', width: 1 }, amplitude: 4, frequency: 6
            }]
        },
        chartArea: { border: { width: 0 } },
        series: [{
            type: 'Column', name: 'Electricity generation', xName: 'country', yName: 'generation', columnWidth: 0.62,
            cornerRadius: { topLeft: 6, topRight: 6 },
            dataSource: [
                { country: 'China', generation: 10583.36 },
                { country: 'United States', generation: 4519.79 },
                { country: 'India', generation: 2081.60 },
                { country: 'Russia', generation: 1192.79 },
                { country: 'Japan', generation: 1029.86 },
                { country: 'Brazil', generation: 750.53 },
                { country: 'Canada', generation: 652.44 },
                { country: 'South Korea', generation: 624.66 },
                { country: 'France', generation: 569.98 },
                { country: 'Germany', generation: 500.47 }
            ],
            marker: { dataLabel: { visible: true, position: 'Outer', format: 'n0', font: { size: '11px', fontWeight: '600' } } }
        }],
        title: 'Top 10 Electricity Producers, 2025',
        subTitle: 'Source: Ember and Energy Institute – Statistical Review of World Energy, via Our World in Data',
        legendSettings: { visible: false },
        tooltip: { enable: true, header: '', format: '<b>${point.x}</b><br/>${point.y} TWh' },
        width: '100%',
        height: ej.base.Browser.isDevice ? '340px' : '380px',
        // custom code start
        load: function (args) {
            var selectedTheme = location.hash.split('/')[1];
            selectedTheme = selectedTheme ? selectedTheme : 'Fluent2';
            args.chart.theme = (selectedTheme.charAt(0).toUpperCase() +
                selectedTheme.slice(1)).replace(/-dark/i, 'Dark').replace(/contrast/i, 'Contrast').replace(/-highContrast/i, 'HighContrast');
        }
        // custom code end
    });
    chart.appendTo('#container');

    function yBreak() {
        return chart.primaryYAxis.breaks[0];
    }

    var enable = new ej.buttons.CheckBox({
        checked: true,
        change: function (args) { yBreak().enable = args.checked; chart.dataBind(); }
    });
    enable.appendTo('#breakVisible');

    var startBox = new ej.inputs.NumericTextBox({
        value: 5000, min: 0, max: 10500, step: 500, format: 'n0', width: '100%',
        change: function (args) { yBreak().start = args.value; chart.dataBind(); }
    });
    startBox.appendTo('#breakStart');

    var endBox = new ej.inputs.NumericTextBox({
        value: 10000, min: 0, max: 10500, step: 500, format: 'n0', width: '100%',
        change: function (args) { yBreak().end = args.value; chart.dataBind(); }
    });
    endBox.appendTo('#breakEnd');

    var lineType = new ej.dropdowns.DropDownList({
        dataSource: ['Wave', 'ZigZag', 'Curve', 'Straight', 'None'], value: 'Wave', width: '100%',
        change: function (args) { yBreak().lineType = args.value; chart.dataBind(); }
    });
    lineType.appendTo('#breakLineType');

    document.getElementById('breakGap').onchange = function (e) {
        yBreak().gap = +document.getElementById('breakGap').value;
        chart.dataBind();
    };

    var fill = new ej.inputs.ColorPicker({
        value: '#CBD5E1', mode: 'Palette', showButtons: false,
        change: function (args) { yBreak().fill = args.currentValue.hex; chart.dataBind(); }
    });
    fill.appendTo('#breakFill');

    document.getElementById('breakOpacity').onchange = function (e) {
        yBreak().opacity = +document.getElementById('breakOpacity').value;
        chart.dataBind();
    };
};
