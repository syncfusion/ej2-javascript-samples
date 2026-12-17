this.default = function() {
    var defaultPrompts = [
        {
            prompt: 'How does the weather vary throughout the week in Germany and Japan?',
            response: '**Weekly Weather Overview**<p>The chart below shows temperature variations across the week. The column series represents daily temperature highs, while the spline series reflects a smoother trend of average temperatures.</p>',
            sources: window.overviewWeatherSources,
            usage: window.overviewWeatherUsage,
            suggestions: window.overviewSuggesstions,
            blocks: [
            {
                blockType: 'thinking',
                title: 'Thinking',
                collapsible: true,
                collapsed: true,
                isActive: false,
                stages: [
                    {
                            iconCss: 'e-icons e-search',
                            status: 'completed',
                            content: 'Searching for weather data from external sources and retrieving weekly forecasts for both Germany and Japan.',
                            editableContext: [
                                { name: 'Query Type', value: 'Weather Analysis', type: 'Variable' }
                            ]
                        },
                        {
                            iconCss: 'e-icons e-bullet-2',
                            status: 'completed',
                            content: 'Processing retrieved datasets and normalizing temperature values for accurate comparison.',
                            editableContext: [
                                { name: 'Complexity Level', value: 'Moderate', badge: 'Success', type: 'Context' }
                            ]
                        },
                        {
                            iconCss: 'e-icons e-bullet-2',
                            status: 'completed',
                            content: 'Analyzing weekly temperature trends to identify variations and patterns across both regions.',
                            editableContext: [
                                { name: 'Complexity Level', value: 'Multi-faceted', badge: 'Success', type: 'Context' }
                            ]
                        },
                        {
                            iconCss: 'e-icons e-check',
                            status: 'completed',
                            content: 'Summarizing key observations from the weekly data to provide a clear overview of temperature changes and generating insights.',
                            editableContext: [
                                { name: 'Complexity Level', value: 'Moderate', badge: 'Success', type: 'Context' }
                            ]
                        }
                ]
            },
            {
                blockType: 'tool',
                toolName: 'weather-chart',
                props: {
                    columnData: [
                        { x: 'Sun', y: 35 }, { x: 'Mon', y: 40 },
                        { x: 'Tue', y: 80 }, { x: 'Wed', y: 70 }, { x: 'Thu', y: 65 }, { x: 'Fri', y: 55 },
                        { x: 'Sat', y: 50 }
                    ],
                    splineData:  [
                        { x: 'Sun', y: 30 }, { x: 'Mon', y: 28 },
                        { x: 'Tue', y: 29 }, { x: 'Wed', y: 30 }, { x: 'Thu', y: 33 }, { x: 'Fri', y: 32 },
                        { x: 'Sat', y: 34 }
                    ]
                }
            },
            {
                blockType: 'text',
                content: '**Key Insights:** The bar values indicate a sharp temperature spike on Tuesday and Wednesday, suggesting very hot conditions mid-week. Meanwhile, the spline line shows a relatively stable average temperature trend throughout the week. This difference highlights short-term heat surges compared to overall steady climatic conditions.'
            }]
        }
    ];
    var abortController;
    var aiAssistView = new ej.interactivechat.AIAssistView({
        showConversationHistory: true,
        layout: 'Full',
        prompts: defaultPrompts,
        conversationHistory: [
            {
                id: 'weather',
                title: 'Weekly weather',
                prompts: defaultPrompts
            },
            {
                id: 'notes',
                title: 'Meeting notes',
                isPinned: true,
                prompts: [
                    {
                        prompt: 'Summarize the planning meeting.',
                        response: 'The team agreed to compare weekly forecasts and publish the chart [1].',
                        sources: window.overviewWeatherSources,
                        usage: window.overviewWeatherUsage
                    }
                ]
            }
        ],
        activeConversationId: 'weather',
        promptSuggestions: window.overviewSuggesstions,
        footerToolbarSettings: { toolbarPosition: 'Bottom' },
        agentModeSettings: { enable: true },
        showCitations: true,
        showHeader: true,
        showPlanProgress: true,
        showCheckpoints: true,
        models: [
            { id: 'gpt-4o-mini', name: 'gpt-4o-mini' },
            { id: 'gpt-5-mini', name: 'gpt-5-mini' },
            { id: 'gpt-5', name: 'gpt-5' }
        ],
        selectedModel: 'gpt-4o-mini',
        contextWindowSettings: { enable: true },
        voiceSettings: { enable: true },
        allowCustomConnectors: true,
        connectors: [
            {
                id: 'weather-mcp',
                name: 'Weather MCP',
                description: 'Remote MCP server for weekly forecasts.',
                status: 'connected',
                enabled: true,
                transport: 'mcp',
                serverUrl: 'https://example.com/mcp/weather',
                tools: [
                    { id: 'weekly-forecast', description: 'Reads the weekly forecast for a region.' }
                ]
            },
            {
                id: 'deepwiki',
                name: 'DeepWiki',
                description: 'Documentation of public GitHub repositories.',
                status: 'connected',
                enabled: true,
                transport: 'mcp',
                serverUrl: 'https://mcp.deepwiki.com/mcp',
                tools: [
                    { id: 'read-wiki', description: 'Reads documentation for a public repository.' }
                ]
            },
            {
                id: 'clock',
                name: 'World clock',
                description: 'Local time anywhere.',
                status: 'connected',
                enabled: true,
                tools: [
                    { id: 'get-local-time', description: 'Current date and time in a time zone.' }
                ]
            }
        ],
        skills: [
            {
                id: 'summarize',
                name: 'Summarize',
                description: 'Summarizes the selected weather comparison.',
                sample: 'Summarize the weekly weather comparison.',
                instructions: 'Summarize the comparison in a short paragraph and keep the cited sources.'
            },
            {
                id: 'rewrite',
                name: 'Rewrite',
                description: 'Rewrite content for clarity and professionalism.',
                sample: 'Improve clarity and professional tone',
                instructions: 'Rewrite the content for clarity and a professional tone.'
            }
        ],
        responseToolbarSettings: {
            items: [
                { iconCss: 'e-icons e-assist-copy', tooltip: 'Copy' },
                { iconCss: 'e-icons e-assist-like', tooltip: 'Like' },
                { iconCss: 'e-icons e-assist-dislike', tooltip: 'Need Improvement' },
                { iconCss: 'e-icons e-assist-audio', tooltip: 'Read Aloud' },
                { iconCss: 'e-icons e-assist-regenerate', tooltip: 'Regenerate' }
            ]
        },
        enableAttachments: true,
        attachmentSettings: {
            saveUrl: 'https://services.syncfusion.com/js/production/api/FileUploader/Save',
            removeUrl: 'https://services.syncfusion.com/js/production/api/FileUploader/Remove'
        },
        speechToTextSettings: { enable: true },
        bannerTemplate: bannerContent,
        stopRespondingClick: stopAIResponse,
        promptRequest: onPromptRequest,
        uiTemplates: {
            'weather-chart': function (ctx) {
                window.setTimeout(function () {
                    var host = document.querySelector('.overview-aiassistview .chart-container:not([data-rendered])');
                    if (host) {
                        mountWeatherChart(host.parentElement || host, (ctx && ctx.data) || {});
                    }
                }, 0);
                return '<div class="chart-container"></div>';
            }
        }
    });

    function mountWeatherChart(container, args) {
            var chart = new ej.charts.Chart({
                primaryXAxis: {
                    valueType: 'Category',
                    majorGridLines: { width: 0 },
                    minorGridLines: { width: 0 },
                    majorTickLines: { width: 0 }
                },
                primaryYAxis: {
                    minimum: 0, maximum: 100, interval: 20,
                    lineStyle: { width: 0 },
                    labelFormat: '{value}°F',  majorTickLines: { width: 0 }
                },
                chartArea: {
                    border: {
                        width: 0
                    }
                },
                axes: [
                    {
                        majorGridLines: { width: 0 },
                        rowIndex: 0, opposedPosition: true,
                        lineStyle: { width: 0 },
                        minimum: 24, maximum: 36, interval: 2,
                        name: 'yAxis',
                        labelFormat: '{value}°C',
                        majorTickLines: { width: 0 }
                    }
                ],
                series: [
                    {
                        type: 'Column',
                        dataSource: args.columnData,
                        width: 2,
                        xName: 'x', yName: 'y',
                        name: 'Germany', marker: { visible: true, height: 7, width: 7}
                    },
                    {
                        type: 'Spline',
                        dataSource: args.splineData,
                        xName: 'x', yName: 'y',
                        width: 2, yAxisName: 'yAxis',
                        name: 'Japan',
                        marker: { visible: true, width: 7, height: 7, isFilled: true }
                    }
                ],
                legendSettings: {
                    visible: false
                },
                tooltip: { enable: true, enableHighlight: true },
                width: ej.base.Browser.isDevice ? '100%' : '75%',
                title: 'Weather Data'
            });
            var chartElement = container.querySelector('.chart-container');
            chart.appendTo(chartElement);
    }

    aiAssistView.appendTo('#aiAssistView');
    showChart(aiAssistView, defaultPrompts[0]);

    function showChart(view, prompt) {
        var tool = ((prompt && prompt.blocks) || []).filter(function (block) {
            return block && block.blockType === 'tool' && block.toolName === 'weather-chart';
        })[0];
        var state = view.runtime && view.runtime.getState && view.runtime.getState();
        var thread = state && state.threads && state.threads.weather;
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
                uiId: 'weather-chart-' + id,
                status: 'submitted',
                spec: {
                    type: 'weather-chart',
                    title: 'Weather Data',
                    data: tool.props || {}
                }
            });
        });
        if (view.threadView && view.threadView.refresh) {
            view.threadView.refresh();
        }
    }

    function getRandomResponse(regeneratedResponses) {
        if (Array.isArray(regeneratedResponses)) {
            return regeneratedResponses[Math.floor(Math.random() * regeneratedResponses.length)];
        }
        return regeneratedResponses;
    }

    async function onPromptRequest(args) {
        abortController = new AbortController();
        var foundPrompt = (window.defaultPromptResponseData || []).find(p => p.prompt === args.prompt);
        var result = await window.getOpenAIModelAssistview(args, abortController);
        if (!result) {
            return;
        }
        var responseHtml = result.response;
        var planId = aiAssistView.updatePlan({
            title: 'Response plan',
            items: [
                { id: 'gather', text: 'Gather the answer', status: 'complete' },
                { id: 'cite', text: 'Attach sources', status: 'complete' }
            ]
        });
        if (planId) {
            aiAssistView.updatePlanItem(planId, 'cite', 'complete', 'Sources ready');
        }
        aiAssistView.addCheckpoint('Response ready');
        aiAssistView.addPromptResponse(responseHtml, true, {
            sources: window.overviewWeatherSources,
            usage: result.usage || window.overviewWeatherUsage,
            suggestions: foundPrompt && foundPrompt.suggestions ? foundPrompt.suggestions : window.overviewSuggesstions
        });
        aiAssistView.promptSuggestions = foundPrompt?.suggestions || window.overviewSuggesstions || [];
    }

    function bannerContent() {
        return `<div class="banner-content">
                    <div class="e-icons e-assistview-icon">
                    </div><h3>AI Assistance</h3>
                    <p>Ask anything. Create faster. Work smarter with AI.</p>
                </div>`;
    }

    function stopAIResponse() {
        if (abortController) {
            abortController.abort();
        }
    }
};
