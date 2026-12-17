this.default = function () {
    var abortController;
    var mathAIAssistView = new ej.interactivechat.AIAssistView({
        showConversationHistory: true,
        conversationStorage: 'Memory',
        bannerTemplate: bannerContent,
        promptSuggestions: [
            'Derive the quadratic formula',
            'Compound interest: 10,000 at 7% a year plus 500 a month for 10 years',
            'Explain the Fourier transform with its formula'
        ],
        promptRequest: onPromptRequest,
        stopRespondingClick: stopAIResponse
    });
    mathAIAssistView.appendTo('#aiAssistView');

    async function onPromptRequest(args) {
        abortController = new AbortController();
        var result = await window.getOpenAIModelAssistview(args, abortController);
        if (!result) {
            return;
        }
        mathAIAssistView.addPromptResponse(result.response, true);
    }

    function bannerContent() {
        return '<div class="banner-content">' +
            '<div class="e-icons e-calculation"></div>' +
            '<h3>Math Equations</h3>' +
            '<p>LaTeX formulas in answers render with KaTeX.</p>' +
            '</div>';
    }

    function stopAIResponse() {
        if (abortController) {
            abortController.abort();
        }
    }
};
