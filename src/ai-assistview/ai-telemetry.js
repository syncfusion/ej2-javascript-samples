this.default = function() {

    var abortController;
    var telemetryAIAssistView = new ej.interactivechat.AIAssistView({
        showConversationHistory: true,
        conversationStorage: 'Memory',
        promptSuggestions: window.telemetrySuggestions,
        promptRequest: onPromptRequest,
        bannerTemplate: bannerContent,
        showResponseMetrics: true
    });
    telemetryAIAssistView.appendTo('#aiAssistView');

    async function onPromptRequest(args) {
        abortController = new AbortController();
        var result = await window.getOpenAIModelAssistview(args, abortController);
        telemetryAIAssistView.addPromptResponse(result.response, true);
        telemetryAIAssistView.promptSuggestions = window.telemetrySuggestions;
    }

    function bannerContent() {
        return `<div class="banner-content">
                    <div class="e-icons e-assistview-icon">
                    </div><h3>AI Telemetry</h3>
                    <p>Send a prompt or pick a suggestion to see telemetry metrics for the turn.</p>
                </div>`;
    }
};