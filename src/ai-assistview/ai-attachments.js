this.default = function() {

    var abortController;
    var attachmentAIAssistView = new ej.interactivechat.AIAssistView({
        showConversationHistory: true,
        conversationStorage: 'Memory',
        promptSuggestions: window.defaultSuggestions,
        promptRequest: onPromptRequest,
        stopRespondingClick: stopAIResponse,
        bannerTemplate: bannerContent,
        enableAttachments: true,
        attachmentSettings: {
            saveUrl: 'https://services.syncfusion.com/js/production/api/FileUploader/Save',
            removeUrl: 'https://services.syncfusion.com/js/production/api/FileUploader/Remove'
        }
    });
    attachmentAIAssistView.appendTo('#aiAssistView');

    async function onPromptRequest(args) {
        abortController = new AbortController();
        var foundPrompt = window.defaultPromptResponseData.find((promptObj) => promptObj.prompt === args.prompt);
        var result = await window.getOpenAIModelAssistview(args, abortController);
        if (!result) {
            return;
        }
        attachmentAIAssistView.addPromptResponse(result.response);
        attachmentAIAssistView.promptSuggestions = foundPrompt?.suggestions || window.defaultSuggestions;
    }

    function bannerContent() {
        return `<div class="banner-content">
                    <div class="e-icons e-assistview-icon">
                    </div><h3>AI Assistance</h3>
                    <p>Type your message or attach files to get started.</p>
                </div>`;
    }

    function stopAIResponse() {
        if (abortController) {
            abortController.abort();
        }
    }
};