/**
 * Custom Event Handling workflow designer sample
 */
this.default = function () {
    /** Host event handling */
    var nextAccount = 5101;

    function onboardingActions(args) {
        var props = args.step.props || {};
        var input = props.input || {};
        var actionType = props.actionType || '';
        // A real application would call its own services here.
        window.setTimeout(function () {
            if (actionType === 'accounts.create') {
                args.complete({ accountId: 'ACC-' + (nextAccount++), company: input.company, plan: input.plan });
            }
            else if (actionType === 'workspaces.create') {
                args.complete({ url: 'https://app.contoso.example/w/' + String(input.accountId).toLowerCase() });
            }
            else {
                args.fail(new Error('No host action named "' + actionType + '".'));
            }
        }, 400);
    }

    var workflow = new ej.workflowdesigner.WorkflowDesigner({
        height: '560px',
        stepPaletteSettings: window.CUSTOM_STEP_COLLECTION,
        notificationRequested: window.simulatedNotify,
        customStepRequested: onboardingActions,
        created: function () {
            workflow.loadWorkflow(window.hostEventWorkflow());
        }
    });
    workflow.appendTo('#workflow');
};
