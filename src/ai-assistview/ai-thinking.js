this.default = function() {
    var abortController;
    var thinkingAIAssistView = new ej.interactivechat.AIAssistView({
        showConversationHistory: true,
        conversationStorage: 'Memory',
        bannerTemplate: bannerContent,
        promptSuggestions: [
            'Should I refactor this module now or ship the bug fix first?',
            'Walk through how to choose between two implementation options'
        ],
        showToolCalls: true,
        showReasoning: true,
        promptRequest: onPromptRequest,
        stopRespondingClick: stopAIResponse
    });
    thinkingAIAssistView.appendTo('#aiAssistView');
    thinkingAIAssistView.prompts = [{
        prompt: 'Should I refactor this module now or ship the bug fix first?',
        response: 'Ship the bug fix first. Confirm the corrected behavior, then refactor behind tests so the cleanup does not reopen the issue.'
    }];

    async function onPromptRequest(args) {
        abortController = new AbortController();
        var result = await window.getOpenAIModelAssistview(args, abortController);
        if (!result) {
            return;
        }
        thinkingAIAssistView.addPromptResponse(result.response, true);
    }

    function stopAIResponse() {
        if (abortController) {
            abortController.abort();
        }
    }

    function bannerContent() {
        return '<div class="banner-content">' +
            '<div class="e-icons e-brain"></div>' +
            '<h3>Chain of Thoughts</h3>' +
            '<p>Ask a decision question to see the assistant reason through each step before answering.</p>' +
            '</div>';
    }
};
