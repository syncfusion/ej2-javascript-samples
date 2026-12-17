/**
 * Step Template workflow designer sample
 */
this.default = function () {
    var KINDS = {
        FormInputTrigger: { label: 'Form trigger', tint: '#6d28d9', icon: 'M5 3h14v18H5V3Zm3 4v2h8V7H8Zm0 4v2h8v-2H8Zm0 4v2h5v-2H8Z' },
        ApiRequest: { label: 'API request', tint: '#1d4ed8', icon: 'M4 5c0-1.66 3.58-3 8-3s8 1.34 8 3-3.58 3-8 3-8-1.34-8-3Zm0 5v4c0 1.66 3.58 3 8 3s8-1.34 8-3v-4c-1.74 1.22-4.67 2-8 2s-6.26-.78-8-2Zm0 9v-3c1.74 1.22 4.67 2 8 2s6.26-.78 8-2v3c0 1.66-3.58 3-8 3s-8-1.34-8-3Z' },
        Condition: { label: 'Condition', tint: '#b45309', icon: 'M7 3a3 3 0 1 1 0 6 3 3 0 0 1 0-6Zm10 12a3 3 0 1 1 0 6 3 3 0 0 1 0-6ZM7 9v2c0 3.31 2.69 6 6 6h1v2h-1c-4.42 0-8-3.58-8-8V9h2Zm10-6a3 3 0 1 1 0 6 3 3 0 0 1 0-6Z' },
        Notify: { label: 'Notification', tint: '#0f766e', icon: 'M3 5h18v14H3V5Zm2 2v.35l7 4.38 7-4.38V7l-7 4.38L5 7Z' },
        End: { label: 'End', tint: '#475569', icon: 'M6 6h12v12H6V6Z' }
    };

    var STATE_TEXT = { Completed: 'Completed', Running: 'Running', Failed: 'Failed' };

    var CHECK_PATH = 'M9.2 16.4 4.8 12l1.8-1.8 2.6 2.6 8.2-8.2 1.8 1.8-10 10Z';

    function detailOf(step) {
        var props = step.props || {};
        switch (step.stepType) {
            case 'FormInputTrigger': return (props.fields || []).map(function (field) { return field.label; }).join(', ');
            case 'ApiRequest': return String(props.method || '') + ' ' + String(props.url || '').replace(/^https?:\/\//, '');
            case 'Condition': return (props.conditions || []).length + ' rule(s)';
            case 'Notify': return String(props.channel || '') + (props.to ? ' · ' + String(props.to) : '');
            default: return '';
        }
    }

    function svgIcon(path) {
        return '<svg class="tpl-svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="' + path + '" fill="currentColor"></path></svg>';
    }

    function textPart(className, text) {
        var element = document.createElement('div');
        element.className = className;
        element.textContent = text; // step names come from user data
        return element;
    }

    function cardTemplate(step, state, kind, selected) {
        var card = document.createElement('div');
        card.className = 'tpl-card tpl-card--' + state.toLowerCase() + (selected ? ' tpl-card--selected' : '');
        card.style.setProperty('--tpl-tint', kind.tint);
        card.appendChild(textPart('tpl-card-kind', kind.label));
        card.appendChild(textPart('tpl-card-name', step.label || step.id));
        card.appendChild(textPart('tpl-card-detail', detailOf(step)));
        card.appendChild(textPart('tpl-card-state', STATE_TEXT[state] || 'Not run yet'));
        return card;
    }

    function badgeTemplate(step, state, kind, selected) {
        var host = document.createElement('div');
        host.className = 'tpl-badge tpl-badge--' + state.toLowerCase() + (selected ? ' tpl-badge--selected' : '');
        host.style.setProperty('--tpl-tint', kind.tint);
        host.setAttribute('aria-label', (step.label || step.id) + ', ' + kind.label + ', ' + (STATE_TEXT[state] || 'not run'));
        var shape = document.createElement('div');
        shape.className = 'tpl-badge-shape';
        shape.innerHTML = '<span class="tpl-badge-icon">' + svgIcon(kind.icon) + '</span>' +
            (state === 'Running' ? '<span class="tpl-badge-orbit"><i></i></span>' : '') +
            (state === 'Completed' ? '<span class="tpl-badge-result">' + svgIcon(CHECK_PATH) + '</span>' : '');
        host.appendChild(shape);
        var badgeCopy = document.createElement('div');
        badgeCopy.className = 'tpl-badge-copy';
        badgeCopy.appendChild(textPart('tpl-badge-kind', kind.label));
        badgeCopy.appendChild(textPart('tpl-badge-name', step.label || step.id));
        host.appendChild(badgeCopy);
        return host;
    }

    var templateState = { style: 'Card', selectedId: '' };

    // Palette steps match the card size in Detail Card style; Icon Badge keeps the designer's default step style.
    function stepDefaultsFor(style) {
        return style === 'Card' ? function (step) { step.size = { width: 200, height: 100 }; return step; } : undefined;
    }

    // The designer calls this with { step, state } and expects the step markup back.
    // The template state is read on every draw, so a style switch only needs a refresh.
    function stepTemplate(args) {
        var step = args.step;
        var kind = KINDS[step.stepType] || { label: step.stepType, tint: '#475569', icon: KINDS.End.icon };
        var runState = args.state || 'Idle';
        var selected = step.id === templateState.selectedId;
        return templateState.style === 'Badge' ? badgeTemplate(step, runState, kind, selected) : cardTemplate(step, runState, kind, selected);
    }

    var workflow = new ej.workflowdesigner.WorkflowDesigner({
        height: '680px',
        stepTemplate: stepTemplate,
        getStepDefaults: stepDefaultsFor('Card'),
        selectionChanged: function (args) {
            // Redraw only the steps that lost and gained the selection.
            var previous = templateState.selectedId;
            templateState.selectedId = args.selectedItem && args.selectedItem.stepType ? String(args.selectedItem.id) : '';
            [previous, templateState.selectedId].filter(function (stepId, position, stepIds) { return stepId && stepIds.indexOf(stepId) === position; })
                .forEach(function (id) { workflow.refreshStepTemplate(id); });
        },
        notificationRequested: window.simulatedNotify,
        created: function () {
            workflow.loadWorkflow(window.stepTemplateWorkflow());
        }
    });
    workflow.appendTo('#workflow');

    new ej.dropdowns.DropDownList({
        dataSource: [{ text: 'Detail Card', value: 'Card' }, { text: 'Icon Badge', value: 'Badge' }],
        fields: { text: 'text', value: 'value' }, value: 'Card', width: '200px',
        change: function (changeArgs) {
            if (!changeArgs.value) {
                return;
            }
            // Switches the template style on the existing steps, without reloading the workflow.
            templateState.style = changeArgs.value;
            workflow.getStepDefaults = stepDefaultsFor(changeArgs.value);
            workflow.dataBind();
            // The badge is compact, so connectors meet it when the node shrinks to fit. Positions, data and connections are untouched.
            var size = changeArgs.value === 'Badge' ? { width: 120, height: 104 } : { width: 200, height: 100 };
            JSON.parse(workflow.saveWorkflow()).workflowSteps.forEach(function (step) { workflow.updateWorkflowItem(step.id, { size: size }, true); });
            workflow.refreshStepTemplate();
        }
    }).appendTo('#wf-template-style');
};
