/**
 * Form Input Trigger workflow designer sample
 */
this.default = function () {
    var workflow = new ej.workflowdesigner.WorkflowDesigner({
        height: '640px',
        notificationRequested: window.simulatedNotify,
        created: function () {
            workflow.loadWorkflow(window.formsWorkflow());
        }
    });
    workflow.appendTo('#workflow');
};
