this.default = function() {

    var abortController;
    var defaultAIAssistView = new ej.interactivechat.AIAssistView({
        showConversationHistory: true,
        promptSuggestions: window.defaultSuggestions,
        conversationStorage: 'Memory',
        promptRequest: onPromptRequest,
        stopRespondingClick: stopAIResponse,
        bannerTemplate: bannerContent
    });
    defaultAIAssistView.appendTo('#aiAssistView');

    async function onPromptRequest(args) {
        abortController = new AbortController();
        var foundPrompt = window.defaultPromptResponseData.find((promptObj) => promptObj.prompt === args.prompt);
        var result = await window.getOpenAIModelAssistview(args, abortController);
        if (!result) {
            return;
        }
        defaultAIAssistView.addPromptResponse(result.response);
        defaultAIAssistView.promptSuggestions = foundPrompt?.suggestions || window.defaultSuggestions;
    }

    function bannerContent() {
        return `<div class="banner-content">
                    <div class="e-icons e-assistview-icon">
                    </div><h3>AI Assistance</h3>
                    <p>To get started, provide input or choose a suggestion.</p>
                </div>`;
    }

    function stopAIResponse() {
        if (abortController) {
            abortController.abort();
        }
    }
};