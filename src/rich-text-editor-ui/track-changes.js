this.default = function () {
    var editor = null;
    // Re-creating the editor on an author switch closes its sidebar, so the open state is kept here.
    var isChangesPanelOpen = false;
    // Re-creating the editor on an author switch resets tracking, so the on/off state is kept here.
    // It is updated only from the commandExecuted event, so it always matches the editor.
    var isTrackingOn = false;

    var agents = [
        { agentId: 'selma-rose', displayName: 'Selma Rose', initials: 'SR', theme: '#2563eb', avatarUrl: 'src/rich-text-editor-ui/images/3.png' },
        { agentId: 'maria', displayName: 'Maria', initials: 'M', theme: '#16a34a', avatarUrl: 'src/rich-text-editor-ui/images/1.png' },
        { agentId: 'camden-kate', displayName: 'Camden Kate', initials: 'CK', theme: '#c026d3', avatarUrl: 'src/rich-text-editor-ui/images/9.png' }
    ];

    // Author template for the dropdown. The initials show behind the image, and the image is removed if it fails to load.
    var userTemplate = '<div class="tc-user"><span class="tc-avatar" style="background: ${theme}">' +
        '<span class="tc-initials">${initials}</span><img src="${avatarUrl}" alt="" onerror="this.remove()" /></span>' +
        '<span>${displayName}</span></div>';

    function loadJson(url, onSuccess, onError) {
        var xhr = new XMLHttpRequest();
        xhr.open('GET', url, true);
        xhr.onreadystatechange = function () {
            if (xhr.readyState === 4) {
                if (xhr.status >= 200 && xhr.status < 300) {
                    try {
                        onSuccess(JSON.parse(xhr.responseText));
                    } catch (e) {
                        onError('Invalid JSON in ' + url + ': ' + e.message);
                    }
                } else {
                    onError('HTTP ' + xhr.status + ' while loading ' + url);
                }
            }
        };
        xhr.onerror = function () {
            onError('Network error while loading ' + url);
        };
        xhr.send(null);
    }

    // Returns the sample author with the given id.
    function agentOf(id) {
        return agents.filter(function (item) {
            return item.agentId === id;
        })[0];
    }

    // Allows accepting any change, and discarding only when the reviewer option is ticked.
    function canResolve(change, action) {
        return action === 'accept' || reviewerBox.checked;
    }

    // Renders the editor for the selected author. The author is read when the extension is bound,
    // so switching the author re-creates the editor from the current document.
    function render(value) {
        var agent = agentOf(String(userList.value));
        if (editor) {
            editor.destroy();
        }
        editor = new ej.richtexteditorui.RichTextEditorUI({
            extensions: [
                ej.richtexteditorui.basicExtension, ej.richtexteditorui.alignmentExtension, ej.richtexteditorui.mentionExtension,
                ej.richtexteditorui.trackChangesExtension, ej.richtexteditorui.tableExtension, ej.richtexteditorui.imageExtension,
                ej.richtexteditorui.fontColorExtension, ej.richtexteditorui.backgroundColorExtension,
                ej.richtexteditorui.checklistExtension, ej.richtexteditorui.calloutExtension, ej.richtexteditorui.codeBlockExtension,
                ej.richtexteditorui.fontSizeExtension, ej.richtexteditorui.fontFamilyExtension
            ],
            toolbarSettings: {
                items: ['TrackChanges', '|', 'Undo', 'Redo', '|', 'Bold', 'Italic', 'Underline', 'Strikethrough', '|',
                    'Formats', 'Alignment', '|', 'BulletList', 'NumberedList', 'Checklist', '|', 'Table', 'Image', '|',
                    'FontColor', 'BackgroundColor', 'FontName', 'FontSize', '|', 'Callout', 'Quote', 'CodeBlock']
            },
            value: value,
            height: 560,
            beforeSidebarOpen: function (args) {
                if (args.panelId === 'trackChanges') {
                    isChangesPanelOpen = true;
                }
            },
            beforeSidebarClose: function (args) {
                if (args.panelId === 'trackChanges') {
                    isChangesPanelOpen = false;
                }
            },
            commandExecuted: function (args) {
                if (args.command === 'enableTrackChanges' || args.command === 'disableTrackChanges') {
                    isTrackingOn = args.command === 'enableTrackChanges';
                }
            },
            mentionSettings: {
                dataSource: agents,
                fields: { text: 'displayName', value: 'agentId', color: 'theme', avatarUrl: 'avatarUrl' }
            },
            trackChangesSettings: {
                user: { id: agent.agentId, name: agent.displayName, color: agent.theme, avatarUrl: agent.avatarUrl },
                canResolve: canResolve
            }
        });
        editor.appendTo('#editor');
        if (isTrackingOn) {
            editor.ui.trackChanges.enableTrackChanges();
        }
        // Read-only is applied after tracking is restored, because the editor ignores enable while read-only.
        editor.readOnly = readOnlyBox.checked;
        if (isChangesPanelOpen) {
            editor.ui.trackChanges.showChangesPanel();
        }
    }

    var userList = new ej.dropdowns.DropDownList({
        dataSource: agents,
        fields: { text: 'displayName', value: 'agentId' },
        value: 'selma-rose',
        valueTemplate: userTemplate,
        itemTemplate: userTemplate,
        width: 240,
        change: function () {
            render(editor.getDocument());
        }
    });
    userList.appendTo('#user');

    var readOnlyBox = new ej.buttons.CheckBox({
        label: 'Read-only',
        checked: false,
        change: function (args) {
            editor.readOnly = args.checked;
        }
    });
    readOnlyBox.appendTo('#readonly');

    var reviewerBox = new ej.buttons.CheckBox({
        label: 'Can discard changes',
        checked: true,
        change: function () {
            // A new canResolve function refreshes the Discard buttons on the cards.
            editor.trackChangesSettings.canResolve = canResolve;
            editor.dataBind();
        }
    });
    reviewerBox.appendTo('#reviewer');

    loadJson('./src/rich-text-editor-ui/data/track-changes-content.json', function (data) {
        render(data);
    }, function (message) {
        console.error(message);
    });
};
