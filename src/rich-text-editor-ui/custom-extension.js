this.default = function () {
    var Chart = ej.charts.Chart;
    var chartNode = 'chart';
    var chartClass = 'e-rte-chart';
    Chart.Inject(
        ej.charts.ColumnSeries,
        ej.charts.Category,
        ej.charts.Legend,
        ej.charts.DataLabel,
        ej.charts.Tooltip
    );
    var sampleChart = {
        title: 'Quarterly Revenue',
        subTitle: 'Revenue performance by quarter',
        dataSource: [
            { label: 'Q1', value: 42 },
            { label: 'Q2', value: 58 },
            { label: 'Q3', value: 51 },
            { label: 'Q4', value: 73 }
        ]
    };
    var themeSettings = {
        'material': ['Material', ['#00bdae', '#357cd2', '#e56590', '#70ad47']],
        'material-dark': ['MaterialDark', ['#9ECB08', '#56AEFF', '#C57AFF', '#61EAA9']],
        'material3': ['Material3', ['#6355C7', '#00AEE0', '#FFB400', '#F7523F']],
        'material3-dark': ['Material3Dark', ['#4EAAFF', '#FA4EAB', '#FFF500', '#17EA58']],
        'fabric': ['Fabric', ['#4472c4', '#ed7d31', '#ffc000', '#70ad47']],
        'fabric-dark': ['FabricDark', ['#4472c4', '#ed7d31', '#ffc000', '#70ad47']],
        'bootstrap': ['Bootstrap', ['#a16ee5', '#f7ce69', '#55a5c2', '#7ddf1e']],
        'bootstrap-dark': ['BootstrapDark', ['#a16ee5', '#f7ce69', '#55a5c2', '#7ddf1e']],
        'bootstrap4': ['Bootstrap4', ['#a16ee5', '#f7ce69', '#55a5c2', '#7ddf1e']],
        'bootstrap5': ['Bootstrap5', ['#FD7E14', '#6610F2', '#0DCAF0', '#198754']],
        'bootstrap5-dark': ['Bootstrap5Dark', ['#FD7E14', '#6610F2', '#0DCAF0', '#198754']],
        'bootstrap5.3': ['Bootstrap5', ['#FD7E14', '#6610F2', '#0DCAF0', '#198754']],
        'bootstrap5.3-dark': ['Bootstrap5Dark', ['#FD7E14', '#6610F2', '#0DCAF0', '#198754']],
        'tailwind': ['Tailwind', ['#5A61F6', '#65A30D', '#334155', '#14B8A6']],
        'tailwind-dark': ['TailwindDark', ['#8B5CF6', '#22D3EE', '#F87171', '#4ADE80']],
        'tailwind3': ['Tailwind3', ['#2F4074', '#03B4B4', '#0D72DE', '#FF5733']],
        'tailwind3-dark': ['Tailwind3Dark', ['#8029F1', '#1ABC9C', '#0D72DE', '#FF5733']],
        'fluent': ['Fluent', ['#1AC9E6', '#DA4CB2', '#EDBB40', '#1BD565']],
        'fluent-dark': ['FluentDark', ['#1AC9E6', '#DA4CB2', '#EDBB40', '#1BD565']],
        'fluent2': ['Fluent2', ['#6200EE', '#09AF74', '#0076E5', '#CB3587']],
        'fluent2-dark': ['Fluent2Dark', ['#9BB449', '#2A72D5', '#43B786', '#E85F9C']],
        'fluent2-highcontrast': ['Fluent2HighContrast', ['#9BB449', '#2A72D5', '#43B786', '#E85F9C']],
        'highcontrast': ['HighContrast', ['#79ECE4', '#E98272', '#DFE6B6', '#C6E773']]
    };

    function getThemeSettings() {
        var selectedTheme = location.hash.split('/')[1];
        return themeSettings[selectedTheme] || themeSettings.material;
    }

    function readChartData(raw) {
        try {
            var data = JSON.parse(raw);
            return data && Array.isArray(data.dataSource) ? data : sampleChart;
        } catch (e) {
            return sampleChart;
        }
    }

    function renderChart(host, data, current) {
        if (current) {
            current.title = data.title;
            current.subTitle = data.subTitle || '';
            current.series[0].dataSource = data.dataSource;
            current.refresh();
            return current;
        }
        var chart = new Chart({
            width: '100%',
            height: '320px',
            theme: getThemeSettings()[0],
            title: data.title,
            subTitle: data.subTitle || '',
            chartArea: {
                border: { width: 0 }
            },
            primaryXAxis: {
                valueType: 'Category',
                interval: 1,
                majorGridLines: { width: 0 },
                majorTickLines: { width: 0 },
                minorTickLines: { width: 0 }
            },
            primaryYAxis: {
                title: 'Revenue (in thousands)',
                minimum: 0,
                interval: 20,
                majorTickLines: { width: 0 },
                lineStyle: { width: 0 },
                labelFormat: '${value}K'
            },
            series: [{
                type: 'Column',
                name: 'Revenue',
                dataSource: data.dataSource,
                xName: 'label',
                yName: 'value',
                columnWidth: 0.5,
                cornerRadius: { topLeft: 6, topRight: 6 },
                marker: {
                    dataLabel: {
                        visible: true,
                        position: 'Outer',
                        format: '${value}K'
                    }
                }
            }],
            tooltip: {
                enable: true,
                header: '<b>Quarterly Revenue</b>',
                format: '${point.x}: $${point.y}K'
            },
            legendSettings: { visible: false },
            pointRender: function (args) {
                var colors = getThemeSettings()[1];
                args.fill = colors[args.point.index % colors.length];
            }
        });
        chart.appendTo(host);
        return chart;
    }

    function createChartView(attrs) {
        var dom = document.createElement('div');
        dom.className = chartClass;
        dom.setAttribute('contenteditable', 'false');
        var chart = renderChart(dom, readChartData(attrs.chartData));
        return {
            dom: dom,
            update: function (next) {
                if (attrs.chartData !== next.chartData) {
                    chart = renderChart(dom, readChartData(next.chartData), chart);
                    attrs = next;
                }
                return true;
            },
            ignoreMutation: function () {
                return true;
            },
            destroy: function () {
                chart.destroy();
            }
        };
    }

    function insertChart(editor) {
        editor.commands()
            .insertContent()
            .content({
                type: chartNode,
                attrs: {
                    chartData: JSON.stringify(sampleChart)
                },
                children: []
            })
            .apply();
    }

    var chartExtension = ej.richtexteditorui.editorDefineExtension({
        name: 'chart',
        selectNodeOnDelete: true,
        nodes: function () {
            return [{
                name: chartNode,
                group: 'block',
                leaf: true,
                attrs: [{
                    name: 'chartData',
                    type: 'string',
                    default: ''
                }]
            }];
        },
        domSpecs: function () {
            return {
                nodes: {
                    chart: {
                        toDOM: function (attrs) {
                            return ['div', {
                                'class': chartClass,
                                'data-chart': String(attrs.chartData || '')
                            }];
                        },
                        parseDOM: [{
                            tag: 'div.' + chartClass,
                            getAttrs: function (element) {
                                return {
                                    chartData: element.getAttribute('data-chart') || ''
                                };
                            }
                        }]
                    }
                }
            };
        },
        nodeViews: function () {
            return {
                chart: createChartView
            };
        }
    });

    var editor = new ej.richtexteditorui.RichTextEditorUI({
        valueFormat: 'html',
        value:
            '<h3>Quarterly Business Performance</h3>' +
            '<p>The following report provides an overview of the company\'s ' +
            'quarterly revenue performance. The interactive chart below ' +
            'visualizes revenue trends throughout the year.</p>' +
            '<div class="' + chartClass + '" data-chart=\'' +
                JSON.stringify(sampleChart) +
            '\'></div>' +
            '<h3>Performance Summary</h3>' +
            '<p>The company achieved its highest revenue in the fourth quarter, ' +
            'with a total of <strong>$73,000</strong>. The overall revenue trend ' +
            'demonstrates positive growth throughout the year.</p>' +
            '<p>Hover over the chart columns to view individual revenue values. ' +
            'Use the <strong>Chart</strong> toolbar item to insert additional ' +
            'charts into the editor content.</p>',
        placeholder: 'Type something, then insert a chart.',
        toolbarSettings: {
            items: [
                {
                    id: 'insertChart',
                    actionId: 'insertChart',
                    tooltipText: 'Insert Chart',
                    template:
                        '<button class="e-tbar-btn e-btn" tabindex="-1" id="insertChartBtn" style="width:100%" aria-label="Insert Chart">' +
                            '<span class="e-icons e-chart e-btn-icon e-icon-left"></span>' +
                            '<span class="e-tbar-btn-text">Chart</span>' +
                        '</button>'
                }, '|',
                'Bold', 'Italic', 'Underline', '|',
                'FontColor', 'BackgroundColor', '|',
                'BulletList', 'NumberedList', 'Checklist', '|',
                'Formats', 'Alignment', '|',
                'Link', 'Image', 'Table', '|',
                'Undo', 'Redo'
            ],
            itemClicked: function (args) {
                if (args.item && args.item.actionId === 'insertChart') {
                    insertChart(editor);
                }
            }
        },
        extensions: [
            ej.richtexteditorui.basicExtension,
            chartExtension,
            ej.richtexteditorui.backgroundColorExtension,
            ej.richtexteditorui.fontColorExtension,
            ej.richtexteditorui.checklistExtension,
            ej.richtexteditorui.tableExtension,
            ej.richtexteditorui.imageExtension
        ]
    });
    editor.appendTo('#editor');
};
