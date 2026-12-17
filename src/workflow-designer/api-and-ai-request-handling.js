/**
 * API and AI Request Handling workflow designer sample
 */
this.default = function () {
    /** Parses the AI result for the Formatter. The AI step's output arrives as the string '{"response":"<JSON text>"}', so it is parsed twice (the wrapper, then the JSON text inside) to give the Formatter an object instead of a string with escaped line breaks. */
    function parseAiResponse(args) {
        var previous = args.previousStepResult;
        if (!args.step || args.step.stepType !== 'Formatter' || !previous || previous.stepType !== 'AI') {
            return;
        }
        try {
            previous.response = JSON.parse(JSON.parse(previous.response).response);
        } catch (e) {
            // The AI did not return JSON; the Formatter shows the original text.
        }
    }

    /** Adds the Wikipedia query parameters to the request just before it is sent (beforeRequestSend). */
    function addWikipediaQuery(args) {
        if (args.requestType !== 'ApiRequest' || !args.step || args.step.id !== 'ApiRequest') {
            return;
        }
        // Inside a Loop, the previous step's response is the current topic.
        var topic = String(args.previousStepResult && args.previousStepResult.response !== undefined ? args.previousStepResult.response : '');
        args.request.queryParams = [
            { key: 'action', value: 'query' },
            { key: 'list', value: 'search' },
            { key: 'srsearch', value: topic },
            { key: 'srlimit', value: '1' },
            { key: 'format', value: 'json' },
            { key: 'origin', value: '*' }
        ];
    }

    var workflow = new ej.workflowdesigner.WorkflowDesigner({
        height: '600px',
        beforeRequestSend: addWikipediaQuery,
        executionStepStarted: parseAiResponse,
        created: function () {
            workflow.loadWorkflow(window.requestShapingWorkflow());
        }
    });
    workflow.appendTo('#workflow');
};
