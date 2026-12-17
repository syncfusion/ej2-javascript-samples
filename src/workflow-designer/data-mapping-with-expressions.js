/**
 * Data Mapping with Expressions workflow designer sample
 */
this.default = function () {
    var workflow = new ej.workflowdesigner.WorkflowDesigner({
        height: '700px',
        created: function () {
            workflow.loadWorkflow(window.dataMappingWorkflow());
        }
    });
    workflow.appendTo('#workflow');
};
