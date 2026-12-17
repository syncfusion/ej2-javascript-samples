this.default = function () {

    var abortController;
    var models = [
        { id: 'gpt-4o-mini', name: 'GPT-4o mini', description: 'Fast, low-cost model for everyday questions.', contextWindow: 128000 },
        { id: 'gpt-4o', name: 'GPT-4o', description: 'Stronger model for longer, detailed answers.', contextWindow: 128000 },
        { id: 'o3-mini', name: 'o3-mini', description: 'Reasoning model for step-by-step analysis.', contextWindow: 200000, reasoning: true },
        { id: 'gemini-2.5-flash', name: 'Gemini 2.5 Flash', description: 'Fast model with a large context window.', contextWindow: 1000000 }
    ];
    var modelPicker = new ej.interactivechat.AIAssistView({
        showConversationHistory: true,
        conversationStorage: 'Memory',
        promptSuggestions: window.modelPickerSuggestions,
        models: models,
        selectedModel: 'gpt-4o-mini',
        promptRequest: onPromptRequest,
        stopRespondingClick: stopAIResponse,
        bannerTemplate: bannerContent
    });
    modelPicker.appendTo('#aiAssistView');

    async function onPromptRequest(args) {
        abortController = new AbortController();
        var result = await window.getOpenAIModelAssistview(args, abortController);
        modelPicker.addPromptResponse(result.response, true);
        modelPicker.promptSuggestions = window.modelPickerSuggestions;
    }

    function bannerContent() {
        return '<div class="banner-content">' +
            '<div class="e-icons e-ai-chat"></div>' +
            '<h3>Model Picker</h3>' +
            '<p>Choose an AI model from the picker before sending your prompt to compare responses across models.</p>' +
            '</div>';
    }

    function stopAIResponse() {
        if (abortController) {
            abortController.abort();
        }
    }
};
