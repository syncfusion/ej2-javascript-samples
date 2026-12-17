this.default = function() {

    var abortController;
    var streamingAIAssistView = new ej.interactivechat.AIAssistView({
        showConversationHistory: true,
        conversationStorage: 'Memory',
        promptSuggestions: window.streamingSuggestions,
        promptRequest: onPromptRequest,
        bannerTemplate: bannerContent,
        stopRespondingClick: stopAIResponse
    });
    streamingAIAssistView.appendTo('#streamAssistView');

    async function onPromptRequest(args) {
        abortController = new AbortController();
        let streamingResponse = window.streamingData.find(data => data.prompt === args.prompt);
        var result = await window.getOpenAIModelAssistview(args, abortController);
        if (!result) {
            return;
        }
        streamingAIAssistView.addPromptResponse(result.response);
        streamingAIAssistView.promptSuggestions = streamingResponse ? streamingResponse.suggestions : window.streamingSuggestions;
    }

    function bannerContent() {
        return `<div class="banner-content">
                    <div class="e-icons e-assistview-icon">
                    </div><h3>AI Assistance</h3>
                    <p>Update real-time responses with chunked streaming updates.</p>
                </div>`;
    }

    function stopAIResponse() {
        if (abortController) {
            abortController.abort();
        }
    }
};