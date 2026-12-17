this.default = function () {

    var abortController;
    var agentModes = new ej.interactivechat.AIAssistView({
        showConversationHistory: true,
        conversationStorage: 'Memory',
        promptSuggestions: window.agentModeSuggestions,
        agentModeSettings: { enable: true, customAgents: window.customAgents },
        promptRequest: onPromptRequest,
        stopRespondingClick: stopAIResponse,
        bannerTemplate: bannerContent
    });
    agentModes.appendTo('#aiAssistView');

    async function onPromptRequest(args) {
        abortController = new AbortController();
        var result = await window.getOpenAIModelAssistview(args, abortController);
        agentModes.addPromptResponse(result.response, true);
        agentModes.promptSuggestions = window.agentModeSuggestions;
    }

    function bannerContent() {
        return '<div class="banner-content">' +
            '<div class="e-icons e-agent"></div>' +
            '<h3>Agent Modes</h3>' +
            '<p>Choose Ask, Plan, Agent, Researcher, or Writer, then send a prompt in that mode.</p>' +
            '</div>';
    }

    function stopAIResponse() {
        if (abortController) {
            abortController.abort();
        }
    }
};
