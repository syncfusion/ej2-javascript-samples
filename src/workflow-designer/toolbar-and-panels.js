/**
 * Toolbar and Panels workflow designer sample
 */
this.default = function () {
    /** Returns `selectedItems` with `item` added (kept in the order of `allItems`) or removed. */
    function toggleItem(selectedItems, allItems, item, checked) {
        return checked ? allItems.filter(function (candidate) { return selectedItems.indexOf(candidate) !== -1 || candidate === item; }) : selectedItems.filter(function (selectedItem) { return selectedItem !== item; });
    }

    /** Toolbar item names as readable labels, for example "ResetZoom" becomes "Reset Zoom". */
    function itemLabel(item) {
        return item.replace(/([a-z])([A-Z])/g, '$1 $2');
    }

    var noteNumber = 0;
    var toolbarSelected = window.TOOLBAR_ITEMS.slice();
    var canvasSelected = window.CANVAS_ITEMS.slice();

    var workflow = new ej.workflowdesigner.WorkflowDesigner({
        height: '600px',
        notificationRequested: window.simulatedNotify,
        created: function () {
            workflow.loadWorkflow(window.toolbarWorkflow());
        }
    });
    workflow.appendTo('#workflow');

    new ej.buttons.CheckBox({
        label: 'Show Toolbar', checked: true,
        change: function (changeArgs) {
            workflow.toolbarSettings.visible = changeArgs.checked;
            workflow.dataBind();
        }
    }).appendTo('#wf-show-toolbar');

    // One check box for each command, in the order the toolbar shows them.
    function addItemCheckBoxes(containerId, items, onChange) {
        var container = document.getElementById(containerId);
        items.forEach(function (item) {
            var input = document.createElement('input');
            input.type = 'checkbox';
            container.appendChild(input);
            new ej.buttons.CheckBox({
                label: itemLabel(item), checked: true,
                change: function (changeArgs) {
                    onChange(item, changeArgs);
                }
            }).appendTo(input);
        });
    }
    addItemCheckBoxes('wf-toolbar-items', window.TOOLBAR_ITEMS, function (item, changeArgs) {
        toolbarSelected = toggleItem(toolbarSelected, window.TOOLBAR_ITEMS, item, changeArgs.checked);
        workflow.toolbarSettings.items = toolbarSelected;
        workflow.dataBind();
    });
    addItemCheckBoxes('wf-canvas-items', window.CANVAS_ITEMS, function (item, changeArgs) {
        canvasSelected = toggleItem(canvasSelected, window.CANVAS_ITEMS, item, changeArgs.checked);
        workflow.canvasToolbarSettings.items = canvasSelected;
        workflow.dataBind();
    });

    new ej.buttons.CheckBox({
        label: 'Show Step Collection', checked: true,
        change: function (changeArgs) {
            workflow.stepPaletteSettings.visible = changeArgs.checked;
            workflow.dataBind();
        }
    }).appendTo('#wf-show-collection');

    ['wf-add-note', 'wf-remove-end'].forEach(function (id) {
        new ej.buttons.Button().appendTo('#' + id);
    });
    document.getElementById('wf-add-note').onclick = function () {
        var index = noteNumber++;
        workflow.addWorkflowItem({
            id: 'CodeNote' + index, content: '## Added from code\nCreated with `addWorkflowItem`.',
            position: { x: 140 + (index % 3) * 20, y: 140 + (index % 3) * 20 }, size: { width: 360, height: 160 },
            style: { fill: window.NOTE_COLORS.amber }
        });
    };
    document.getElementById('wf-remove-end').onclick = function () {
        // Look the End step up in the live workflow instead of assuming an id.
        var steps = JSON.parse(workflow.saveWorkflow()).workflowSteps || [];
        var end = steps.filter(function (step) { return step.stepType === 'End'; })[0];
        if (end) {
            workflow.removeWorkflowItem(end.id);
        }
    };
};
