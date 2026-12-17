this.default = function () {
    var storage = new ej.richtexteditorui.IndexedDbVersionHistoryStorage('rte-version-history-sample');

    // Team members who can save and restore versions.
    var users = [
        { userId: 'selma-rose', displayName: 'Selma Rose', initials: 'SR', theme: '#2563eb', avatarUrl: 'src/rich-text-editor-ui/images/3.png' },
        { userId: 'maria', displayName: 'Maria', initials: 'M', theme: '#16a34a', avatarUrl: 'src/rich-text-editor-ui/images/1.png' },
        { userId: 'camden-kate', displayName: 'Camden Kate', initials: 'CK', theme: '#c026d3', avatarUrl: 'src/rich-text-editor-ui/images/9.png' }
    ];

    // User template for the dropdown. The initials show behind the image, and the image is removed if it fails to load.
    var userTemplate = '<div class="vh-user"><span class="vh-avatar" style="background: ${theme}">' +
        '<span class="vh-initials">${initials}</span><img src="${avatarUrl}" alt="" onerror="this.remove()" /></span>' +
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

    loadJson('./src/rich-text-editor-ui/data/version-history-content.json', function (data) {
        var editor = new ej.richtexteditorui.RichTextEditorUI({
            value: data,
            toolbarSettings: {
                items: [
                'VersionHistory', '|', 'Bold', 'Italic', 'Underline', '|',
                'FontColor', 'BackgroundColor', '|',
                'Formats', 'Alignment', 'BulletFormatList', 'NumberFormatList', 'Checklist', '|',
                'Link', 'Image', 'Table', '|',
                'ClearFormat', '|',
                'Undo', 'Redo'
                ]
            },
            height: 560,
            extensions: [ej.richtexteditorui.basicExtension, ej.richtexteditorui.alignmentExtension, ej.richtexteditorui.backgroundColorExtension,
            ej.richtexteditorui.clearFormatExtension, ej.richtexteditorui.fontColorExtension, ej.richtexteditorui.imageExtension, ej.richtexteditorui.tableExtension, ej.richtexteditorui.checklistExtension, ej.richtexteditorui.versionHistoryExtension],
            versionHistorySettings: {
                storage: storage,
                documentId: 'release-notes',
                user: { id: users[0].userId, name: users[0].displayName }
            }
        });
        editor.appendTo('#editor');

        var userList = new ej.dropdowns.DropDownList({
            dataSource: users,
            fields: { text: 'displayName', value: 'userId' },
            value: users[0].userId,
            valueTemplate: userTemplate,
            itemTemplate: userTemplate,
            width: 240,
            change: function (args) {
                // The user is read for every new version, so the editor does not need to be re-created.
                var selected = users.filter(function (item) {
                    return item.userId === String(args.value);
                })[0];
                editor.versionHistorySettings.user = { id: selected.userId, name: selected.displayName };
                editor.dataBind();
            }
        });
        userList.appendTo('#user');
    }, function (message) {
        console.error(message);
    });
};
