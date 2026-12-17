this.default = function () {

    var abortController;
    var citationView = new ej.interactivechat.AIAssistView({
        showConversationHistory: true,
        prompts: [window.citationSuggestions[0]],
        promptSuggestions: window.citationSuggestions.map(function (item) { return item.prompt; }),
        showCitations: true,
        promptRequest: onPromptRequest,
        stopRespondingClick: stopAIResponse,
        bannerTemplate: bannerContent
    });
    citationView.appendTo('#aiAssistView');

    async function onPromptRequest(args) {
        abortController = new AbortController();
        var cited = window.citationSuggestions.find(function (item) { return item.prompt === args.prompt; });
        var result = await window.getOpenAIModelAssistview(Object.assign({}, args, {
            systemPrompt: 'Answer the question and cite sources with bracketed numbers such as [1] and [2]. Keep the answer short and specific.'
        }), abortController);
        if (!result) {
            return;
        }
        citationView.addPromptResponse(result.response, true, cited ? { sources: cited.sources } : null);
        citationView.promptSuggestions = window.citationSuggestions.map(function (item) { return item.prompt; });
    }

    function bannerContent() {
        return '<div class="banner-content">' +
            '<div class="e-icons e-bookmark"></div>' +
            '<h3>Citations</h3>' +
            '<p>Pick a suggestion to see numbered citation chips in the answer and the sources they refer to.</p>' +
            '</div>';
    }

    function stopAIResponse() {
        if (abortController) {
            abortController.abort();
        }
    }
};
