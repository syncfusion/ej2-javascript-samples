/**
 * Step and Connection Defaults workflow designer sample
 */
this.default = function () {
    /** Step defaults: a vibrant palette with dark text on light fills. */
    var DEFAULT_KINDS = [
        { match: function (t) { return /Trigger$/.test(t); }, fill: '#e8f0ff', stroke: '#3d5afe' },
        { match: function (t) { return t === 'ApiRequest'; }, fill: '#e0f7fa', stroke: '#00acc1' },
        { match: function (t) { return t === 'Condition' || t === 'Switch'; }, fill: '#fff3e0', stroke: '#fb8c00' },
        { match: function (t) { return t === 'Notify'; }, fill: '#fce4f3', stroke: '#d81b9a' },
        { match: function (t) { return t === 'End'; }, fill: '#ede7f6', stroke: '#5e35b1' }
    ];

    var NEUTRAL_DEFAULT = { fill: '#f3e8ff', strokeColor: '#5e35b1', strokeWidth: 2, textColor: '#1f1147' };

    var CONNECTOR_COLOR = '#7e57c2';

    function stepDefaultsFor(colorByKind) {
        return function (step) {
            step.size = { width: 180, height: 76 };
            var kind = DEFAULT_KINDS.filter(function (defaultKind) { return defaultKind.match(step.stepType); })[0];
            step.appearance = colorByKind && kind ? { fill: kind.fill, strokeColor: kind.stroke, strokeWidth: 2, textColor: '#1f1147' } : NEUTRAL_DEFAULT;
            // Run states: running is magenta, completed is indigo, failed is amber.
            step.stateAppearance = {
                running: { fill: '#ffeffb', strokeColor: '#eb25d1', strokeWidth: 2, textColor: '#4a0b40' },
                completed: { fill: '#e8eaff', strokeColor: '#2a2fc7', strokeWidth: 2, textColor: '#10125c' },
                failed: { fill: '#fff1c2', strokeColor: '#b36b00', strokeWidth: 3, textColor: '#3d2400' }
            };
            return step;
        };
    }

    function connectionDefaultsFor(connectionType) {
        return function (connection) {
            var port = String(connection.sourcePort || '');
            connection.type = connectionType;
            connection.targetDecorator = 'Arrow';
            connection.targetDecoratorStyle = { fill: CONNECTOR_COLOR, strokeColor: CONNECTOR_COLOR, strokeWidth: 1 };
            connection.style = port === 'false' ? { strokeColor: CONNECTOR_COLOR, strokeWidth: 2, strokeDashArray: '6 4' }
                : { strokeColor: CONNECTOR_COLOR, strokeWidth: 2 };
            // A completed connection turns indigo and thicker while the run moves through it.
            connection.successStyle = { strokeColor: '#2a2fc7', strokeWidth: 4 };
            return connection;
        };
    }

    var connectionType = 'Orthogonal';
    var colorByKind = true;

    var workflow = new ej.workflowdesigner.WorkflowDesigner({
        height: '620px',
        getStepDefaults: stepDefaultsFor(true),
        getConnectionDefaults: connectionDefaultsFor('Orthogonal'),
        notificationRequested: window.simulatedNotify,
        created: function () {
            workflow.loadWorkflow(window.stepDefaultsWorkflow());
        }
    });
    workflow.appendTo('#workflow');

    function reapply() {
        // Changing a callback re-applies it: values from the previous callback are replaced, values set on items are kept.
        workflow.getStepDefaults = stepDefaultsFor(colorByKind);
        workflow.getConnectionDefaults = connectionDefaultsFor(connectionType);
        workflow.dataBind();
    }

    new ej.dropdowns.DropDownList({
        dataSource: ['Orthogonal', 'Straight', 'Bezier'], value: 'Orthogonal', width: '180px',
        change: function (changeArgs) {
            connectionType = String(changeArgs.value);
            reapply();
        }
    }).appendTo('#wf-connection-type');

    new ej.buttons.CheckBox({
        label: 'Color Steps by Kind', checked: true,
        change: function (changeArgs) {
            colorByKind = changeArgs.checked;
            reapply();
        }
    }).appendTo('#wf-color-by-kind');
};
