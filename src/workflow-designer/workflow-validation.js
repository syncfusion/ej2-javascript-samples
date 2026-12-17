/**
 * Workflow Validation workflow designer sample
 */
this.default = function () {
    /** Validation */
    function cloneWorkflow(definition) {
        // Positions are authored in the JSON, so the layout helper is not applied.
        return JSON.parse(JSON.stringify(definition));
    }

    function validationView(designer) {
        var result = designer.validateWorkflow();
        var steps = JSON.parse(designer.saveWorkflow()).workflowSteps;
        var stepNameOf = function (stepId) { var matchedStep = steps.filter(function (candidate) { return candidate.id === stepId; })[0]; return matchedStep ? (matchedStep.label || matchedStep.id) : ''; };
        var errors = result.messages.filter(function (validationMessage) { return validationMessage.severity === 'Error'; }).length;
        var warnings = result.messages.filter(function (validationMessage) { return validationMessage.severity === 'Warning'; }).length;
        var summary;
        if (result.isValid) {
            summary = warnings ? 'Ready to run, with ' + warnings + ' warning' + (warnings > 1 ? 's' : '') + '.' : 'No problems found. The workflow is ready to run.';
        } else {
            summary = errors + ' error' + (errors > 1 ? 's' : '') + (warnings ? ' and ' + warnings + ' warning' + (warnings > 1 ? 's' : '') : '') + ' to fix before the workflow can run.';
        }
        return {
            summary: summary,
            isValid: result.isValid,
            items: result.messages.map(function (validationMessage) { return ({
                type: validationMessage.severity,
                step: validationMessage.stepId ? stepNameOf(validationMessage.stepId) : 'Workflow',
                message: validationMessage.message,
                code: validationMessage.code + (validationMessage.propertyPath ? ' · ' + validationMessage.propertyPath : '')
            }); })
        };
    }

    var workflow = new ej.workflowdesigner.WorkflowDesigner({
        height: '600px',
        notificationRequested: window.simulatedNotify,
        workflowChanged: function () {
            show();
        },
        created: function () {
            workflow.loadWorkflow(cloneWorkflow(window.brokenOrderAlert())).then(show);
        }
    });
    workflow.appendTo('#workflow');

    new ej.buttons.Button().appendTo('#wf-load-broken');
    new ej.buttons.Button().appendTo('#wf-load-fixed');

    document.getElementById('wf-load-broken').onclick = function () {
        workflow.loadWorkflow(cloneWorkflow(window.brokenOrderAlert())).then(show);
    };
    document.getElementById('wf-load-fixed').onclick = function () {
        workflow.loadWorkflow(cloneWorkflow(window.orderAlert)).then(show);
    };

    function textElement(tagName, className, text) {
        var element = document.createElement(tagName);
        if (className) {
            element.className = className;
        }
        element.textContent = text;
        return element;
    }

    function show() {
        var view = validationView(workflow);
        var status = document.getElementById('wf-validation-status');
        status.className = 'wf-status ' + (view.isValid ? 'is-ok' : 'is-error');
        status.textContent = view.summary;
        var list = document.getElementById('wf-validation-list');
        list.innerHTML = '';
        view.items.forEach(function (item) {
            var row = document.createElement('li');
            row.className = 'validation-item validation-' + item.type.toLowerCase();
            var head = document.createElement('div');
            head.className = 'validation-head';
            head.appendChild(textElement('span', 'validation-type', item.type));
            head.appendChild(textElement('span', 'validation-step', item.step));
            row.appendChild(head);
            row.appendChild(textElement('div', '', item.message));
            row.appendChild(textElement('code', '', item.code));
            list.appendChild(row);
        });
    }
};
