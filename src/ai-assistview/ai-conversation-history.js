this.default = function () {

    var abortController;
    var defaultAIAssistView = new ej.interactivechat.AIAssistView({
        showConversationHistory: true,
        conversationStorage: 'Memory',
        promptSuggestions: window.conversationHistorySuggestions,
        promptRequest: onPromptRequest,
        stopRespondingClick: stopAIResponse,
        bannerTemplate: bannerContent
    });
    defaultAIAssistView.appendTo('#aiAssistView');

    async function onPromptRequest(args) {
        abortController = new AbortController();
        var result = await window.getOpenAIModelAssistview(args, abortController);
        defaultAIAssistView.addPromptResponse(result.response, true);
        defaultAIAssistView.promptSuggestions = window.conversationHistorySuggestions;
    }

    function bannerContent() {
        return '<div class="banner-content">' +
            '<div class="e-icons e-history"></div>' +
            '<h3>Conversation History</h3>' +
            '<p>Start a conversation, then open the history panel to return to an earlier one.</p>' +
            '</div>';
    }

    function stopAIResponse() {
        if (abortController) {
            abortController.abort();
        }
    }
};
