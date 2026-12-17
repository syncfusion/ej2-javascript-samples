this.default = function () {
    var abortController;
    var splitViewAIAssistView = new ej.interactivechat.AIAssistView({
        showConversationHistory: true,
        conversationStorage: 'Memory',
        bannerTemplate: bannerContent,
        promptSuggestions: [
            'Fix the month bug in utils.ts',
            'Add JSDoc comments to utils.ts'
        ],
        promptRequest: onPromptRequest,
        stopRespondingClick: stopAIResponse
    });
    splitViewAIAssistView.appendTo('#aiAssistView');

    function bannerContent() {
        return '<div class="banner-content">' +
            '<div class="e-icons e-split-vertical"></div>' +
            '<h3>Split View</h3>' +
            '<p>Open up to 6 conversations at once, arranged in 3 rows and 3 columns.</p>' +
            '</div>';
    }

    async function onPromptRequest(args) {
        abortController = new AbortController();
        var result = await window.getOpenAIModelAssistview(args, abortController);
        if (!result) {
            return;
        }
        splitViewAIAssistView.addPromptResponse(result.response, true);
    }

    function stopAIResponse() {
        if (abortController) {
            abortController.abort();
        }
    }
};
