this.default = function() {
loadExternalFile();
const promptsData = [
    {
        prompt: "What is AI?",
        response: `AI stands for Artificial Intelligence, enabling machines to mimic human intelligence for tasks such as learning, problem-solving, and decision-making.`
    }
];
var aiAssistView = new ej.interactivechat.AIAssistView({
    showConversationHistory: true,
    conversationStorage: 'Memory',
    responseToolbarSettings: {
        items: [
            { iconCss: 'e-icons e-assist-copy', tooltip: 'Copy' },
            { iconCss: 'e-icons e-assist-audio', tooltip: 'Read Aloud' },
            { iconCss: 'e-icons e-assist-like', tooltip: 'Like' },
            { iconCss: 'e-icons e-assist-dislike', tooltip: 'Need Improvement' },
        ],
    },
    prompts: promptsData,
    stopRespondingClick: stopAIResponse,
    promptRequest: onPromptRequest,
});

// Handles prompt requests by sending them to the Azure OpenAI API and streaming the response
async function onPromptRequest(args) {
    abortController = new AbortController();
    var result = await window.getOpenAIModelAssistview(args, abortController);
    if (!result) {
        return;
    }
    aiAssistView.addPromptResponse(result.response);
}

function stopAIResponse() {
    if (abortController) {
        abortController.abort();
    }
}

// Loads the external marked.js library for markdown parsing
function loadExternalFile() {
    var script = document.createElement('script');
    script.src = 'https://cdnjs.cloudflare.com/ajax/libs/marked/0.3.19/marked.js';
    document.getElementsByTagName('head')[0].appendChild(script);
}
aiAssistView.appendTo('#aiAssistView');
};