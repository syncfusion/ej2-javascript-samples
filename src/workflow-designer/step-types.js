/**
 * Step Types workflow designer sample
 */
this.default = function () {
    var workflow = new ej.workflowdesigner.WorkflowDesigner({
        height: '760px',
        stepPaletteSettings: window.CUSTOM_STEP_COLLECTION,
        notificationRequested: window.simulatedNotify,
        customStepRequested: window.sampleCustomActions,
        created: function () {
            workflow.loadWorkflow(window.stepTypesWorkflow());
        }
    });
    workflow.appendTo('#workflow');
};
