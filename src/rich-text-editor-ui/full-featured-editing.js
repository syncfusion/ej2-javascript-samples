this.default = function () {
     var mentionUsers = [
        { userId: 'maria', displayName: 'Maria Garcia', avatarUrl: 'src/rich-text-editor-ui/images/1.png' },
        { userId: 'liam', displayName: 'Liam Carter', avatarUrl: 'src/rich-text-editor-ui/images/2.png' },
        { userId: 'sophia', displayName: 'Sophia Turner', avatarUrl: 'src/rich-text-editor-ui/images/3.png' },
        { userId: 'ethan', displayName: 'Ethan Brooks', avatarUrl: 'src/rich-text-editor-ui/images/4.png' },
        { userId: 'olivia', displayName: 'Olivia Reed', avatarUrl: 'src/rich-text-editor-ui/images/5.png' },
        { userId: 'noah', displayName: 'Noah Patel', avatarUrl: 'src/rich-text-editor-ui/images/6.png' }
    ];

    var userTemplate = '<div style="display:flex;align-items:center;gap:8px;"><span style="display:inline-flex;width:24px;height:24px;min-width:24px;border-radius:50%;overflow:hidden;">' +
        '<img src="${avatarUrl}" alt="${displayName}" style="width:100%;height:100%;object-fit:cover;" /></span><span>${displayName}</span></div>';
    var fullFeaturedEditor = null;

    // XHR JSON loader (ES5)
    function loadJson(url, onSuccess, onError) {
        var xhr = new XMLHttpRequest();
        xhr.open('GET', url, true);
        xhr.onreadystatechange = function () {
            if (xhr.readyState === 4) {
                if (xhr.status >= 200 && xhr.status < 300) {
                    try {
                        var data = JSON.parse(xhr.responseText);
                        onSuccess(data);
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

    // Load JSON and initialize editor
    var hostUrl = 'https://services.syncfusion.com/js/production/';

    loadJson('./src/rich-text-editor-ui/data/full-featured-content.json', function (data) {
        fullFeaturedEditor = new ej.richtexteditorui.RichTextEditorUI({
            value: data,
            clearFormatSettings: {
                clearInlineFormat: true,
                clearBlockFormat: true,
                clearProtectedFormat: true
            },
            toolbarSettings: {
                type: 'MultiRow',
                items: [ 'Undo', 'Redo', '|', 'AddComment', 'ViewComments', '|', 'VersionHistory', 'TrackChanges', '|', 'FindReplace', '|', 'Import', 'Export', '|',
                    'Bold', 'Italic', 'Underline', 'Strikethrough', 'InlineCode', '|', 'Link', 'Image', 'Video', 'Audio', 'Table',
                    'CodeBlock', 'HorizontalLine', 'Quote', 'Collapsible', '|', 'Formats', 'Alignment', 'LineHeight', 'Callout', '|',
                    'BulletFormatList', 'NumberFormatList', 'Checklist', '|', 'Outdent', 'Indent', '|', 'FontColor', 'BackgroundColor',
                    'FontName', 'FontSize', '|', 'LowerCase', 'UpperCase', '|', 'Superscript', 'Subscript', '|', 'FormatPainter', 'ClearFormat', '|',
                    'EmojiPicker', 'SourceCode', 'FullScreen', 'Print' ]
            },
            quickToolbarSettings: {
                table: [ 'Row', 'Column', 'MergeCells', '|', 'TableProperties', 'CellProperties', 'Styles', 'CellBackgroundColor', 'Align', 'VerticalAlign', '|', 'Remove' ],
                text: [ 'AddComment', 'Bold', 'Italic', 'Underline', 'Strikethrough', 'BackgroundColor', 'FontColor', '|', 'Formats', '|', 'Link', 'Table', 'Image', '|', 'FormatPainter', 'ClearFormat' ]
            },
            imageSettings: {
                uploadUrl: hostUrl + 'api/RichTextEditor/SaveFile',
                removeUrl: hostUrl + 'api/RichTextEditor/DeleteFile',
                imageUrl: hostUrl + 'RichTextEditor/'
            },
            importExportSettings: {
                importWord: {
                    serviceUrl: hostUrl + 'api/RichTextEditor/ImportFromWord'
                },
                exportWord: {
                    serviceUrl: hostUrl + 'api/RichTextEditor/ExportToDocx',
                    fileName: 'rich-text-editor-ui.docx'
                }
            },
            commentSettings: {
                user: {
                    id: 'alex-morgan',
                    name: 'Alex Morgan',
                    color: '#6750A4'
                },
                documentId: 'comments-review'
            },
            trackChangesSettings: {
                user: {
                    id: 'maria',
                    name: 'Maria',
                    color: '#6750A4',
                    avatarUrl: 'src/rich-text-editor-ui/images/1.png'
                }
            },
            placeholder: 'Type something...',
            versionHistorySettings: {
                storage: new ej.richtexteditorui.IndexedDbVersionHistoryStorage('rte-full-featured-sample'),
                documentId: 'full-featured-editing'
            },
            mentionSettings: {
            dataSource: mentionUsers,
            fields: { text: 'displayName', value: 'userId', avatarUrl: 'avatarUrl' },
            itemTemplate: userTemplate
            },
            extensions: [ej.richtexteditorui.standardExtension, ej.richtexteditorui.versionHistoryExtension, ej.richtexteditorui.trackChangesExtension, ej.richtexteditorui.commentsExtension]
        });

        fullFeaturedEditor.appendTo('#editor');
    },function (message) {
        reportError('Failed to load basic-editing-content.json: ' + message);
    });
};