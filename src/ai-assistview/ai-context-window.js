this.default = function () {

    var abortController;
    var defaultAIAssistView = new ej.interactivechat.AIAssistView({
        showConversationHistory: true,
        conversationStorage: 'Memory',
        promptSuggestions: window.contextWindowSuggestions,
        promptRequest: onPromptRequest,
        stopRespondingClick: stopAIResponse,
        bannerTemplate: bannerContent
    });
    defaultAIAssistView.appendTo('#aiAssistView');

    async function onPromptRequest(args) {
        abortController = new AbortController();
        var result = await window.getOpenAIModelAssistview(args, abortController);
        defaultAIAssistView.addPromptResponse(result.response, true);
        defaultAIAssistView.promptSuggestions = window.contextWindowSuggestions;
    }

    function bannerContent() {
        return '<div class="banner-content">' +
            '<div class="e-icons e-display"></div>' +
            '<h3>Context Window</h3>' +
            '<p>Send a few prompts and watch the context window indicator as the conversation grows.</p>' +
            '</div>';
    }

    function stopAIResponse() {
        if (abortController) {
            abortController.abort();
        }
    }
};
