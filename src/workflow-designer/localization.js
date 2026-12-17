/**
 * Localization workflow designer sample
 */
this.default = function () {
    ej.base.L10n.load(window.localizationData);

    var workflow = new ej.workflowdesigner.WorkflowDesigner({
        height: '620px',
        locale: 'fr',
        notificationRequested: window.simulatedNotify,
        created: function () {
            workflow.loadWorkflow(window.localizationWorkflow());
        }
    });
    workflow.appendTo('#workflow');
};
