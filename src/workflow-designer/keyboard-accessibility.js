/**
 * Keyboard Accessibility workflow designer sample
 */
this.default = function () {
    /** Returns the id of the shortcut a key press triggers, or an empty string. */
    function matchShortcut(event) {
        var ctrl = event.ctrlKey || event.metaKey;
        var key = event.key.length === 1 ? event.key.toLowerCase() : event.key;
        if (ctrl && !event.altKey) {
            if (key === 'Enter') {
                return 'execute';
            }
            if (key === 'z') {
                return event.shiftKey ? 'redo' : 'undo';
            }
            if (key === 'y') {
                return 'redo';
            }
            if (key === 'l') {
                return 'lock';
            }
            if (key === 'Backspace' || key === 'Delete') {
                return 'clear';
            }
            if (key === '+' || key === '=') {
                return 'zoomin';
            }
            if (key === '-' || key === '_') {
                return 'zoomout';
            }
            if (key === '0') {
                return 'reset';
            }
            if (key === '1') {
                return 'fit';
            }
            if (key === 's') {
                return 'export';
            }
            if (key === 'o') {
                return 'import';
            }
            return '';
        }
        if (event.altKey && !ctrl) {
            if (key === 'n') {
                return 'next';
            }
            if (/^Arrow(Left|Right|Up|Down)$/.test(key)) {
                return 'move';
            }
            return '';
        }
        if (event.shiftKey) {
            if (key === 's') {
                return 'note';
            }
            if (key === 'a') {
                return 'arrange';
            }
            return '';
        }
        switch (key) {
            case 'Delete': return 'delete';
            case 'Enter': return 'open';
            case 's': return 'select';
            case 'p': return 'pan';
            default: return '';
        }
    }

    var timer = 0;
    var rows = {};

    var workflow = new ej.workflowdesigner.WorkflowDesigner({
        height: '620px',
        notificationRequested: window.simulatedNotify,
        created: function () {
            workflow.loadWorkflow(window.accessibilityWorkflow());
        }
    });
    workflow.appendTo('#workflow');

    function textElement(tagName, className, text) {
        var element = document.createElement(tagName);
        element.className = className;
        element.textContent = text;
        return element;
    }

    // Shortcut reference: one table per group.
    var panel = document.getElementById('wf-shortcuts');
    ['Execution', 'Editing', 'Navigation', 'View', 'File'].forEach(function (group) {
        var table = document.createElement('table');
        table.className = 'kbd-table';
        table.appendChild(document.createElement('caption')).textContent = group;
        var body = table.appendChild(document.createElement('tbody'));
        window.KEYBOARD_SHORTCUTS.filter(function (item) { return item.group === group; }).forEach(function (item) {
            var row = body.appendChild(document.createElement('tr'));
            var keys = row.appendChild(document.createElement('td'));
            item.keys.forEach(function (combo, comboIndex) {
                if (comboIndex > 0) {
                    keys.appendChild(textElement('span', 'kbd-plus', 'or'));
                }
                combo.forEach(function (key, index) {
                    if (index > 0) {
                        keys.appendChild(textElement('span', 'kbd-plus', '+'));
                    }
                    keys.appendChild(textElement('kbd', 'kbd-key', key));
                });
            });
            row.appendChild(document.createElement('td')).textContent = item.action;
            rows[item.id] = row;
        });
        panel.appendChild(table);
    });

    function highlight(activeShortcutId) {
        Object.keys(rows).forEach(function (key) {
            rows[key].className = key === activeShortcutId ? 'is-active' : '';
        });
    }

    // Listen in the capture phase so the shortcut is seen before the designer handles the key.
    document.getElementById('wf-designer-host').addEventListener('keydown', function (keyboardEvent) {
        var target = keyboardEvent.target;
        if (/^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName) || target.closest('.e-dialog')) {
            return;
        }
        var shortcutId = matchShortcut(keyboardEvent);
        if (!shortcutId) {
            return;
        }
        var shortcut = window.KEYBOARD_SHORTCUTS.filter(function (item) { return item.id === shortcutId; })[0];
        highlight(shortcutId);
        document.getElementById('wf-shortcut-status').textContent = shortcut.keys[0].join(' + ') + ': ' + shortcut.action;
        window.clearTimeout(timer);
        timer = window.setTimeout(function () {
            highlight('');
        }, 1500);
    }, true);
};
