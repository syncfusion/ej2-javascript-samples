this.default = function () {

    var abortController;
    var voiceAssistView = new ej.interactivechat.AIAssistView({
        showConversationHistory: true,
        conversationStorage: 'Memory',
        promptSuggestions: window.voiceModeSuggestions,
        voiceSettings: {
            enable: true
        },
        promptRequest: onPromptRequest,
        stopRespondingClick: stopAIResponse,
        bannerTemplate: bannerContent
    });
    voiceAssistView.appendTo('#aiAssistView');

    async function onPromptRequest(args) {
        abortController = new AbortController();
        var result = await window.getOpenAIModelAssistview(args, abortController);
        voiceAssistView.addPromptResponse(result.response, true);
        voiceAssistView.promptSuggestions = window.voiceModeSuggestions;
    }

    function bannerContent() {
        return '<div class="banner-content">' +
            '<div class="e-icons e-audio-lines"></div>' +
            '<h3>Voice Mode</h3>' +
            '<p>Use the voice button to talk, or pick a suggestion. The answer is spoken back and listening continues.</p>' +
            '</div>';
    }

    function stopAIResponse() {
        if (abortController) {
            abortController.abort();
        }
    }
};
