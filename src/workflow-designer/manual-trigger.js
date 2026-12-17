/**
 * Manual Trigger workflow designer sample
 */
this.default = function () {
    var workflow = new ej.workflowdesigner.WorkflowDesigner({
        height: '560px',
        created: function () {
            workflow.loadWorkflow(window.manualWorkflow());
        }
    });
    workflow.appendTo('#workflow');
};
