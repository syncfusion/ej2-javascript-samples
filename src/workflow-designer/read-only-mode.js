/**
 * Read-only Mode workflow designer sample
 */
this.default = function () {
    var workflow = new ej.workflowdesigner.WorkflowDesigner({
        height: '600px',
        canvasSettings: { readOnly: true },
        notificationRequested: window.simulatedNotify,
        created: function () {
            workflow.loadWorkflow(window.readOnlyWorkflow());
        }
    });
    workflow.appendTo('#workflow');
};
