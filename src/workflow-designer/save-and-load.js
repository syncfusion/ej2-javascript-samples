/**
 * Save and Load workflow designer sample
 */
this.default = function () {
    var saved = '';
    var loading = false;

    var workflow = new ej.workflowdesigner.WorkflowDesigner({
        height: '600px',
        toolbarSettings: { items: ['Undo', 'Redo', 'Layout', 'Run', 'ReadOnly'] },
        notificationRequested: window.simulatedNotify,
        workflowChanged: function () {
            if (!loading) {
                setStatus('Unsaved changes.', 'dirty');
            }
        },
        created: function () {
            workflow.loadWorkflow(window.saveLoadWorkflow()).then(function () {
                saved = workflow.saveWorkflow();
                setJson(saved);
                setStatus('All changes are saved.', 'ok');
            });
        }
    });
    workflow.appendTo('#workflow');

    var workflowText = new ej.inputs.TextBox({ multiline: true });
    workflowText.appendTo('#wf-workflow-json');

    new ej.buttons.Button({ isPrimary: true }).appendTo('#wf-save');
    ['wf-revert', 'wf-download', 'wf-open-file', 'wf-apply-json'].forEach(function (id) {
        new ej.buttons.Button().appendTo('#' + id);
    });

    function setStatus(text, kind) {
        var status = document.getElementById('wf-save-status');
        status.className = 'wf-status is-' + kind;
        status.textContent = text;
    }

    function setJson(json) {
        workflowText.value = json;
        workflowText.dataBind();
    }

    function load(source, label) {
        loading = true;
        workflow.loadWorkflow(source).then(function () {
            setJson(workflow.saveWorkflow());
            setStatus(label + ' All changes are saved.', 'ok');
        }).catch(function (error) {
            setStatus('The workflow could not be loaded (' + error.code + '): ' + error.message, 'error');
        }).then(function () {
            loading = false;
        });
    }

    document.getElementById('wf-save').onclick = function () {
        saved = workflow.saveWorkflow();
        setJson(saved);
        setStatus('Saved at ' + new Date().toLocaleTimeString() + '.', 'ok');
    };
    document.getElementById('wf-revert').onclick = function () {
        load(saved, 'Reverted to the last saved version.');
    };
    document.getElementById('wf-apply-json').onclick = function () {
        load(String(workflowText.value || ''), 'Workflow loaded from JSON.');
    };
    document.getElementById('wf-download').onclick = function () {
        var link = document.createElement('a');
        link.href = URL.createObjectURL(new Blob([workflow.saveWorkflow()], { type: 'application/json' }));
        link.download = 'newsletter-signup.json';
        link.click();
        URL.revokeObjectURL(link.href);
    };
    var fileInput = document.getElementById('wf-file-input');
    document.getElementById('wf-open-file').onclick = function () {
        fileInput.click();
    };
    fileInput.onchange = function () {
        if (fileInput.files && fileInput.files[0]) {
            load(fileInput.files[0], 'Opened ' + fileInput.files[0].name + '.');
            fileInput.value = '';
        }
    };
};
