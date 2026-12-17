this.default = function () {
    var assistView = new ej.interactivechat.AIAssistView({
        showConversationHistory: true,
        conversationStorage: 'Memory',
        promptPlaceholder: 'Type @ for connectors or / for skills',
        promptSuggestions: [
            '@World clock what time is it in Tokyo and Lima?',
            '/Explain simply what is an MCP connector?',
            '@DeepWiki how does routing work in the vercel/next.js repository?'
        ],
        bannerTemplate: bannerContent,
        stopRespondingClick: stopAIResponse,
        allowCustomConnectors: true,
        connectors: [
            {
                id: 'clock',
                name: 'World clock',
                glyph: 'WC',
                color: '#0369a1',
                description: 'Local time in any IANA time zone',
                status: 'connected',
                enabled: true,
                transport: 'In browser',
                tools: [
                    {
                        id: 'get_local_time',
                        description: 'Current date and time in an IANA time zone, for example Asia/Tokyo.',
                        permission: 'allow'
                    }
                ]
            }
        ],
        skills: [
            {
                id: 'explain',
                name: 'Explain simply',
                description: 'Explains a topic for a newcomer.',
                instructions: 'Explain for a beginner: short sentences, no jargon, one everyday analogy and one concrete example.',
                sample: 'Explain what an MCP connector is'
            },
            {
                id: 'code-review',
                name: 'Code reviewer',
                description: 'Reviews code for bugs, security and readability.',
                instructions: 'Review the code: list issues by severity (bug, security, readability) with a fixed snippet for each.',
                sample: 'Review this function for bugs'
            },
            {
                id: 'diagram',
                name: 'Diagrammer',
                description: 'Turns processes into Mermaid diagrams.',
                instructions: 'Answer with a Mermaid diagram in a mermaid code block and a two-sentence explanation.',
                sample: 'Diagram how a prompt reaches an MCP server'
            }
        ],
        mcpServers: [
            {
                id: 'deepwiki',
                name: 'DeepWiki',
                url: 'https://mcp.deepwiki.com/mcp',
                glyph: 'DW',
                color: '#2563eb',
                description: 'Documentation of public GitHub repositories'
            }
        ],
        tools: [
            {
                name: 'get_local_time',
                connector: 'clock',
                description: 'Current date and time in an IANA time zone, for example Asia/Tokyo.',
                parameters: {
                    type: 'object',
                    properties: { timeZone: { type: 'string' } },
                    required: ['timeZone']
                },
                permission: 'allow',
                execute: function (args) {
                    var zone = (args && args.timeZone) ? String(args.timeZone) : 'UTC';
                    var text;
                    try {
                        text = new Date().toLocaleString('en-US', {
                            timeZone: zone,
                            weekday: 'long',
                            year: 'numeric',
                            month: 'long',
                            day: 'numeric',
                            hour: '2-digit',
                            minute: '2-digit'
                        }) + ' (' + zone + ')';
                    } catch (e) {
                        text = 'Unknown time zone "' + zone + '". Use an IANA name such as Asia/Tokyo.';
                    }
                    return { kind: 'text', text: text };
                }
            }
        ],
        promptRequest: onPromptRequest,
        customConnectorAdd: onCustomConnectorAdd
    });
    assistView.appendTo('#aiAssistView');

    function onCustomConnectorAdd(args) {
        args.status = 'connected';
    }

    var abortController;

    async function onPromptRequest(args) {
        abortController = new AbortController();
        var aiArgs = {
            prompt: args.prompt,
            systemPrompt: buildSystemPrompt(args)
        };
        var result = await window.getOpenAIModelAssistview(aiArgs, abortController);
        assistView.addPromptResponse(result && result.response ? result.response : result, true);
        assistView.promptSuggestions = [
            '@World clock what time is it in London?',
            '/Diagrammer show how a connector is used',
            '@DeepWiki which transports does modelcontextprotocol/typescript-sdk support?'
        ];
    }

    function buildSystemPrompt(args) {
        var mentions = mentionedNames(args);
        var parts = [
            'You are an AI assistant that uses skills and connectors.',
            'World clock is a local connector. Its get_local_time tool returns the current time in an IANA time zone.',
            'DeepWiki is a remote MCP connector at https://mcp.deepwiki.com/mcp for public GitHub documentation.',
            'When a skill is mentioned, follow its instructions. When a connector is mentioned, answer using that connector context and name it in the response.'
        ];
        var skills = [
            { name: 'Explain simply', instructions: 'Explain for a beginner: short sentences, no jargon, one everyday analogy and one concrete example.' },
            { name: 'Code reviewer', instructions: 'Review the code: list issues by severity (bug, security, readability) with a fixed snippet for each.' },
            { name: 'Diagrammer', instructions: 'Answer with a Mermaid diagram in a mermaid code block and a two-sentence explanation.' }
        ];
        skills.forEach(function (skill) {
            if (mentions.indexOf(skill.name) > -1) {
                parts.push('Skill ' + skill.name + ': ' + skill.instructions);
            }
        });
        if (mentions.length) {
            parts.push('Selected in this prompt: ' + mentions.join(', ') + '.');
        }
        return parts.join('\n');
    }

    function bannerContent() {
        return `<div class="banner-content">
                    <div class="e-icons e-assistview-icon">
                    </div><h3>AI Assistance</h3>
                    <p>Type @ for connectors or / for skills to get started.</p>
                </div>`;
    }

    function stopAIResponse() {
        if (abortController) {
            abortController.abort();
        }
    }

    function mentionedNames(args) {
        var names = [];
        var list = (args && (args.mentions || args.mentionedItems)) || [];
        list.forEach(function (item) {
            var name = item && (item.name || item.text || item.id || item.connectorName);
            if (typeof item === 'string') {
                name = item;
            }
            if (name && names.indexOf(name) < 0) {
                names.push(name);
            }
        });
        ['World clock', 'DeepWiki', 'Explain simply', 'Code reviewer', 'Diagrammer'].forEach(function (name) {
            if (args && args.prompt && args.prompt.indexOf(name) > -1 && names.indexOf(name) < 0) {
                names.push(name);
            }
        });
        return names;
    }

};
