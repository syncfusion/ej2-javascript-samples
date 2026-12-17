this.default = function () {
    var abortController;
    var quoteAIAssistView = new ej.interactivechat.AIAssistView({
        showConversationHistory: true,
        conversationStorage: 'Memory',
        bannerTemplate: bannerContent,
        promptSuggestions: [
            'Summarize the key points of quote reply',
            'How do I quote part of an answer?'
        ],
        promptRequest: onPromptRequest,
        stopRespondingClick: stopAIResponse
    });
    quoteAIAssistView.appendTo('#aiAssistView');

    async function onPromptRequest(args) {
        abortController = new AbortController();
        var response = await window.getAIResponse(args, abortController);
        quoteAIAssistView.addPromptResponse(response);
        quoteAIAssistView.promptSuggestions = window.defaultSuggestions;
    }

    function bannerContent() {
        return '<div class="banner-content">' +
            '<div class="e-icons e-blockquote"></div>' +
            '<h3>Quote Reply</h3>' +
            '<p>Select text in an answer, then choose Quote in reply or press Alt+Q.</p>' +
            '</div>';
    }

    function stopAIResponse() {
        if (abortController) {
            abortController.abort();
        }
    }
};
