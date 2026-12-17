this.default = function () {
    var abortController;
    var diagramsAIAssistView = new ej.interactivechat.AIAssistView({
        showConversationHistory: true,
        conversationStorage: 'Memory',
        bannerTemplate: bannerContent,
        promptSuggestions: [
            'Draw the OAuth authorization code flow as a sequence diagram',
            'Draw a CI/CD pipeline as a flowchart',
            'Draw the states of an online order'
        ],
        promptRequest: onPromptRequest,
        stopRespondingClick: stopAIResponse
    });
    diagramsAIAssistView.appendTo('#aiAssistView');

    async function onPromptRequest(args) {
        abortController = new AbortController();
        var result = await window.getOpenAIModelAssistview(args, abortController);
        if (!result) {
            return;
        }
        diagramsAIAssistView.addPromptResponse(result.response, true);
    }

    function bannerContent() {
        return '<div class="banner-content">' +
            '<div class="e-icons e-chart-2d-line"></div>' +
            '<h3>Mermaid Diagrams</h3>' +
            '<p>A mermaid block in an answer renders as a diagram card.</p>' +
            '</div>';
    }

    function stopAIResponse() {
        if (abortController) {
            abortController.abort();
        }
    }
};
