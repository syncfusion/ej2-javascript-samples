/**
 * API Request and Branching workflow designer sample
 */
this.default = function () {
    var workflow = new ej.workflowdesigner.WorkflowDesigner({
        height: '640px',
        notificationRequested: window.simulatedNotify,
        created: function () {
            workflow.loadWorkflow(window.apiBranchingWorkflow());
        }
    });
    workflow.appendTo('#workflow');
};
