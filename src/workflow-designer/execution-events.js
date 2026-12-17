/**
 * Execution Events workflow designer sample
 */
this.default = function () {
    var entryNumber = 0;

    function truncateText(value, limit) {
        if (limit === void 0) { limit = 90; }
        var text;
        try {
            text = typeof value === 'string' ? value : JSON.stringify(value);
        }
        catch (serializationError) {
            text = String(value);
        }
        text = text === undefined ? '' : text;
        return text.length > limit ? text.slice(0, limit) + '…' : text;
    }

    /** The arguments worth showing for each event (the built-in log already has the full step output). */
    function describeEvent(name, eventArgs) {
        switch (name) {
            case 'executionStarted': return 'run started';
            case 'beforeStepExecute': return 'cancel: ' + !!eventArgs.cancel;
            case 'executionStepStarted': return 'stepType: ' + eventArgs.step.stepType;
            case 'executionStepCompleted': return 'result: ' + truncateText(eventArgs.response);
            case 'executionStepFailed': return (eventArgs.error.code ? eventArgs.error.code + ': ' : '') + eventArgs.error.message;
            case 'beforeRequestSend': return eventArgs.requestType + ' ' + String(eventArgs.request.method || '') + ' ' + String(eventArgs.request.url || '');
            case 'customStepRequested': return 'actionType: ' + eventArgs.actionType + ', input: ' + truncateText(eventArgs.input, 60);
            case 'notificationRequested': return (eventArgs.notification.channel || 'Email') + ' to ' + (eventArgs.notification.to || '') + ': ' + (eventArgs.notification.subject || '');
            case 'executionCompleted': return 'status: ' + eventArgs.result.status + (eventArgs.result.error ? ' (' + eventArgs.result.error.code + ')' : '');
            case 'workflowChanged': return 'changeType: ' + (eventArgs.changeType || 'edit');
            case 'selectionChanged': return 'selected: ' + ((eventArgs.selectedItem && eventArgs.selectedItem.id) || 'nothing');
            case 'beforeItemRemove': return 'item: ' + ((eventArgs.item && eventArgs.item.id) || '');
            default: return '';
        }
    }

    /** Turns a raised event into a log entry grouped by step. */
    function toEventEntry(name, args) {
        var step = args && args.step;
        var key = step ? 'step-' + step.id : (/^execution/.test(name) ? 'run' : 'design');
        var title = step ? (step.label || step.id) + ' · ' + step.stepType : (key === 'run' ? 'Workflow run' : 'Design time');
        return { id: entryNumber++, name: name, detail: describeEvent(name, args), groupKey: key, groupTitle: title, run: key !== 'design' };
    }

    /** Groups logged events by the step (or run) that raised them. */
    function groupEntries(entries) {
        var groups = [];
        entries.forEach(function (entry) {
            var group = groups.filter(function (existingGroup) { return existingGroup.key === entry.groupKey; })[0];
            if (!group) {
                group = { key: entry.groupKey, title: entry.groupTitle, rows: [] };
                groups.push(group);
            }
            group.rows.push(entry);
        });
        return groups;
    }

    var entries = [];

    var workflow = new ej.workflowdesigner.WorkflowDesigner({
        height: '640px',
        stepPaletteSettings: window.CUSTOM_STEP_COLLECTION,
        notificationRequested: window.simulatedNotify,
        customStepRequested: window.sampleCustomActions,
        created: function () {
            window.EVENT_REFERENCE.forEach(function (eventReference) {
                workflow.addEventListener(eventReference.name, function (args) {
                    record(eventReference.name, args);
                });
            });
            workflow.loadWorkflow(window.eventsWorkflow());
        }
    });
    workflow.appendTo('#workflow');

    new ej.buttons.Button().appendTo('#wf-clear-events');
    document.getElementById('wf-clear-events').onclick = function () {
        entries = [];
        render();
    };

    function record(name, args) {
        var entry = toEventEntry(name, args);
        // A new run replaces the entries of the previous run; design-time entries are kept.
        entries = (name === 'executionStarted' ? entries.filter(function (entry) { return !entry.run; }) : entries).concat(entry);
        render();
    }

    function render() {
        var last = entries.length ? entries[entries.length - 1] : null;
        var host = document.getElementById('wf-event-groups');
        host.innerHTML = '';
        groupEntries(entries).forEach(function (group) {
            var section = document.createElement('section');
            section.className = 'event-group' + (last && group.key === last.groupKey ? ' is-active' : '');
            var heading = document.createElement('h4');
            heading.textContent = group.title;
            section.appendChild(heading);
            group.rows.forEach(function (row) {
                var line = document.createElement('div');
                line.className = 'event-row' + (last && row.id === last.id ? ' is-current' : '');
                var name = document.createElement('code');
                name.textContent = row.name;
                var detail = document.createElement('span');
                detail.textContent = row.detail;
                line.appendChild(name);
                line.appendChild(detail);
                section.appendChild(line);
            });
            host.appendChild(section);
        });
    }
};
