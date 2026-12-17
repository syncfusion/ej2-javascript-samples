
ej.formbuilder.FormBuilder.Inject(ej.formbuilder.AIAssistance);

var defaultSuggestions = [
    'Create an Employee Registration form',
    'Create an Event Registration form for a technical conference'
];

window.default = function () {
    
    if (typeof loadCultureFiles === 'function') loadCultureFiles();

    var abortController = null;
    var builder;

    builder = new ej.formbuilder.FormBuilder({
        schema: {
            properties: {},
            layout: [],
            settings: {
                name: 'Untitled Form',
                width: '100%'
            }
        },
        locale: 'en-US',
        aiAssistantSettings: {
            enable: true,
            promptSuggestions: defaultSuggestions,
            stopRespondingClick: stopRespond
        },
        aiAssistantPromptRequest: onPromptRequest
    });

    builder.appendTo('#form-builder-control');

    async function onPromptRequest(args) {
        abortController = new AbortController();
        
        var prompt = args.source === 'build' ? window.generatePrompt : window.fillPrompt;

        args.prompt += '\n\n${prompt}\n\nCurrent form schema: ${builder.getSchema()}';

        var response = await window.getAIResponse(args, abortController);

        if (response === null) {
            return;
        }

        try {
            if (typeof response === 'string') {
                response = JSON.parse(response);
            }
        } catch (error) {
            console.error('The AI response was not valid JSON.', error);
            builder.addAIPromptResponse(
                'The AI response was not valid JSON. Please try again.'
            );
            return;
        }

        if (!response || typeof response !== 'object') {
            console.error(
                'The AI response did not contain valid form data.',
                response
            );
            builder.addAIPromptResponse(
                'The AI response could not be processed. Please try again.'
            );
            return;
        }

        if (args.source === 'build') {
            builder.schema = response;
            builder.addAIPromptResponse('The form is updated.');
        } else {
            builder.setPreviewFormData(response);
            builder.addAIPromptResponse('The form is filled.');
        }
    }

    function stopRespond() {
        if (abortController) {
            abortController.abort();
        }
    }
};