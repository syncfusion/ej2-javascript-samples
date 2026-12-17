/**
 * Sample for the allowDecimals axis property.
 */
this.default = function () {
    var chart;
    function showLabels() {
        var host = document.getElementById('axisLabels');
        if (!host) { return; }
        host.innerHTML = '';
        chart.primaryYAxis.visibleLabels.forEach(function (label) {
            var chip = document.createElement('span');
            var isDecimal = label.value % 1 !== 0;
            chip.className = 'ad-chip' + (isDecimal ? ' ad-chip-decimal' : '');
            chip.textContent = label.text;
            chip.title = isDecimal ? 'No country can win ' + label.text + ' medals' : label.text + ' medals';
            host.appendChild(chip);
        });
        document.getElementById('allowDecimalsValue').textContent = String(chart.primaryYAxis.allowDecimals);
    }
    var medalTable = [
        { country: 'Australia', gold: 3, silver: 2, bronze: 1 },
        { country: 'Great Britain', gold: 3, silver: 1, bronze: 1 },
        { country: 'Czechia', gold: 2, silver: 2, bronze: 1 },
        { country: 'Slovenia', gold: 2, silver: 1, bronze: 1 }
    ];
    var dataLabel = { visible: true, position: 'Outer', font: { size: '13px', fontWeight: '600' } };
    function column(yName, name, fill) {
        return {
            type: 'Column', dataSource: medalTable, xName: 'country', yName: yName, name: name, fill: fill,
            columnWidth: 0.7, columnSpacing: 0.08, cornerRadius: { topLeft: 6, topRight: 6 }, marker: { dataLabel: dataLabel }
        };
    }
    chart = new ej.charts.Chart({
        primaryXAxis: {
            valueType: 'Category',
            majorGridLines: { width: 0 },
            majorTickLines: { width: 0 }
        },
        primaryYAxis: {
            title: 'Number of medals',
            allowDecimals: false,
            lineStyle: { width: 0 },
            majorTickLines: { width: 0 },
            majorGridLines: { dashArray: '4,4' }
        },
        chartArea: { border: { width: 0 } },
        series: [column('gold', 'Gold', '#D4A017'), column('silver', 'Silver', '#9CA3AF'), column('bronze', 'Bronze', '#B87333')],
        title: 'Milano Cortina 2026 Winter Olympics – Medals Won, Ranks 14 to 17',
        subTitle: 'Source: Milano Cortina 2026 final medal table, olympics.com',
        legendSettings: { visible: true, position: 'Top' },
        width: ej.base.Browser.isDevice ? '100%' : '85%',
        axisLabelRender: function (args) {
            if (args.axis.name === 'primaryYAxis' && args.value % 1 !== 0) {
                args.labelStyle.color = '#DC2626';
                args.labelStyle.fontWeight = '600';
            }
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
            showLabels();
        }
    });
    chart.appendTo('#container');
    var allowDecimals = new ej.buttons.Switch({
        checked: false,
        change: function (args) {
            chart.primaryYAxis.allowDecimals = args.checked;
            chart.refresh();
        }
    });
    allowDecimals.appendTo('#allowDecimals');
};
