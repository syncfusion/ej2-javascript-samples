this.default = function () {
    var inlineEditor = null;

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

    loadJson('./src/rich-text-editor-ui/data/inline-editing-content.json', function (data) {
        inlineEditor = new ej.richtexteditorui.RichTextEditorUI({
            value: data,
            placeholder: 'Type something ...',
            toolbarSettings: {
                enable: false
            },
            quickToolbarSettings: {
                text: [
                    'Undo', 'Redo', '|',
                    'Bold', 'Italic', 'Underline', 'Strikethrough', '|',
                    'FontColor', 'BackgroundColor', '|',
                    'Formats', 'Alignment', '|',
                    'Table', 'Image', 'Link', '|',
                    'FontName', 'FontSize', '|',
                    'AddComment', '|', 'FindReplace', '|',
                    'NumberFormatList', 'BulletFormatList', 'Checklist', '|',
                    'Subscript', 'Superscript', '|', 'FormatPainter', 'ClearFormat'
                ]
            },
            commentSettings: {
                user: {
                    id: 'alex-morgan',
                    name: 'Alex Morgan',
                    color: '#6750A4'
                },
                documentId: 'comments-review'
            },
            extensions: [ej.richtexteditorui.basicExtension, ej.richtexteditorui.commentsExtension, ej.richtexteditorui.subscriptExtension,
                ej.richtexteditorui.superscriptExtension, ej.richtexteditorui.fontColorExtension, ej.richtexteditorui.backgroundColorExtension,
                ej.richtexteditorui.alignmentExtension,ej.richtexteditorui.imageExtension, ej.richtexteditorui.tableExtension,
                ej.richtexteditorui.fontFamilyExtension, ej.richtexteditorui.findReplaceExtension, ej.richtexteditorui.fontSizeExtension, ej.richtexteditorui.formatExtension, ej.richtexteditorui.clearFormatExtension]
        });

        inlineEditor.appendTo('#editor');
    }, function (message) {
        reportError('Failed to load inline-editing-content.json: ' + message);
    });
};