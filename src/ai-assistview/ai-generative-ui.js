this.default = function() {
    var aiAssistViewInst = new ej.interactivechat.AIAssistView({
        showConversationHistory: true,
        conversationStorage: 'Memory',
        bannerTemplate: bannerContent,
        // promptSuggestionsHeader: "Suggested Prompts",
        promptSuggestions: window.generativeSuggestions,
        toolbarSettings: {
            items: [ { iconCss: 'e-icons e-refresh', align: 'Right' } ],
            itemClicked: toolbarItemClicked
        },
        showClearButton: true,
        prompts: window.promptsData,
        stopRespondingClick: stopAIResponse,
        promptRequest: onPromptRequest,
        uiTemplates: {
            'weather-card': function (ctx) {
                return weatherCardMarkup((ctx && ctx.data) || {});
            },
            'chart-tool': function (ctx) {
                window.setTimeout(function () {
                    var host = document.querySelector('.generative-aiassistview .chartContainer:not([data-rendered])');
                    if (host) {
                        mountChart(host, (ctx && ctx.data) || {});
                    }
                }, 0);
                return '<div class="chartContainer"></div>';
            },
            'grid-tool': function (ctx) {
                window.setTimeout(function () {
                    var host = document.querySelector('.generative-aiassistview .gridContainer:not([data-rendered])');
                    if (host) {
                        mountGrid(host, (ctx && ctx.data) || {});
                    }
                }, 0);
                return '<div class="gridContainer"></div>';
            }
        }
    });

    function weatherCardMarkup(data) {
            var defaults = {
                location: 'Unknown Location',
                temperature: '--',
                condition: '--',
                humidity: '--',
                windSpeed: '--'
            };
            var card = Object.assign({}, defaults, data || {});
            return `<div tabindex="0" class="e-card" id="weather_card" role="button">
                <div class="e-card-header">
                    <div class="e-card-header-caption">
                        <div class="e-card-header-title">${card.location}</div>
                        <div class="e-card-sub-title">${card.condition}</div>
                    </div>
                </div>
                <div class="e-card-header weather_report">
                    <div class="e-card-header-image"></div>
                    <div class="e-card-header-caption">
                        <div class="e-card-header-title">${card.temperature}</div>
                        <div class="e-card-sub-title">Humidity: ${card.humidity}</div>
                        <div class="e-card-sub-title">Wind: ${card.windSpeed}</div>
                    </div>
                </div>
            </div>`;
    }

    function mountChart(chartElement, args) {
            if (!chartElement || chartElement.getAttribute('data-rendered')) { return; }
            chartElement.setAttribute('data-rendered', 'true');
            var chartArgs = args || {};
            var chartConfig = {
                dataSource: chartArgs.dataSource || chartArgs.data || [],
                xField: chartArgs.xField || chartArgs.xName,
                yField: chartArgs.yField || chartArgs.yName,
                chartType: chartArgs.chartType || chartArgs.type || 'Line'
            };
            if (chartConfig.chartType === 'Pie' || chartConfig.chartType === 'Doughnut') {
                chartConfig.chartType = 'Line';
            }
            var chart = new ej.charts.Chart({
                title: chartArgs.title || '',
                primaryXAxis: { valueType: 'Category', title: chartArgs.xAxisTitle || chartConfig.xField, labelIntersectAction: 'Rotate45' },
                primaryYAxis: { title: chartArgs.yAxisTitle || chartConfig.yField },
                tooltip: { enable: chartArgs.enableTooltip !== false },
                legendSettings: { visible: chartArgs.enableLegend !== false },
                series: [{
                    type: chartConfig.chartType,
                    dataSource: chartConfig.dataSource,
                    xName: chartConfig.xField,
                    yName: chartConfig.yField,
                    marker: { visible: true }
                }]
            });
            chart.appendTo(chartElement);
    }

    function mountGrid(gridElement, args) {
            if (!gridElement || gridElement.getAttribute('data-rendered')) { return; }
            gridElement.setAttribute('data-rendered', 'true');
            var gridArgs = args || {};
            var rows = gridArgs.data || gridArgs.dataSource || gridArgs.gridData || [];
            var columns = gridArgs.columns || (rows.length ? Object.keys(rows[0]).map(function (field) {
                return {
                    field: field,
                    headerText: field,
                    width: 150
                };
            }) : []);
            var grid = new ej.grids.Grid({
                dataSource: rows,
                columns: columns,
                allowPaging: false,
                pageSettings: { pageSize: 8 },
                width: 'fit-content'
            });
            grid.appendTo(gridElement);
    }

    aiAssistViewInst.appendTo('#aiAssistView');
    if (window.promptsData && window.promptsData.length) {
        showTools(aiAssistViewInst, window.promptsData[0].blocks || []);
    }

    function showTools(view, blocks) {
        var tool = (blocks || []).filter(function (block) {
            return block && block.blockType === 'tool';
        })[0];
        var state = view.runtime && view.runtime.getState && view.runtime.getState();
        var threads = state && state.threads;
        var thread = threads && (threads[state.activeThreadId] || threads[Object.keys(threads)[0]]);
        if (!tool || !thread) {
            return;
        }
        Object.keys(thread.messages || {}).forEach(function (id) {
            var node = thread.messages[id];
            if (!node || node.role !== 'assistant') {
                return;
            }
            node.parts = node.parts || [];
            if (node.parts.some(function (part) { return part.type === 'ui'; })) {
                return;
            }
            var textIndex = node.parts.findIndex(function (part) { return part.type === 'text'; });
            node.parts.splice(textIndex < 0 ? node.parts.length : textIndex + 1, 0, {
                type: 'ui',
                uiId: tool.toolName + '-' + id,
                status: 'submitted',
                spec: {
                    type: tool.toolName,
                    title: (tool.props && tool.props.title) || tool.toolName,
                    data: tool.props || {}
                }
            });
        });
        if (view.threadView && view.threadView.refresh) {
            view.threadView.refresh();
        }
    }

    async function onPromptRequest(args) {
        try {
            var aiArgs = {
                prompt: args.prompt,
                systemPrompt: window.toolSystemPrompt
            };
            var reply = await window.getOpenAIModelAssistview(aiArgs);
            if (!reply) {
                return;
            }
            var jsonText = reply.response || '{}';
            var aiData = JSON.parse(jsonText);
            var blocks = aiData.blocks || [{ blockType: 'text', content: 'We could not reach the AI service; please try again later.' }];
            aiAssistViewInst.addPromptResponse({ blocks: blocks });
            showTools(aiAssistViewInst, blocks);
        } catch (error) {
            aiAssistViewInst.addPromptResponse("We could not reach the AI service; please try again later.");
        }
    }

    function bannerContent() {
        return `<div class="banner-content">
                    <div class="e-icons e-assistview-icon">
                    </div><h3>AI Assistance</h3>
                    <p>Render interactive tools such as weather cards, charts, data grids etc directly inside AI responses.</p>
                </div>`;
    }

    function toolbarItemClicked(args) {
        if (args.item.iconCss === 'e-icons e-refresh') {
            aiAssistViewInst.prompts = [];
            aiAssistViewInst.promptSuggestions = window.generativeSuggestions;
            stopAIResponse();
        }
    }

    function stopAIResponse() {
        if (abortController) {
            abortController.abort();
        }
    }
};