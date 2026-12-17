/**
 * Scheduled Trigger workflow designer sample
 */
this.default = function () {
    var workflow = new ej.workflowdesigner.WorkflowDesigner({
        height: '520px',
        notificationRequested: window.simulatedNotify,
        created: function () {
            workflow.loadWorkflow(window.scheduleWorkflow());
        }
    });
    workflow.appendTo('#workflow');
};
