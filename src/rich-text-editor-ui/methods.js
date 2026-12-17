this.default = function () {
    var editor = new ej.richtexteditorui.RichTextEditorUI({
        placeholder: 'Type or paste content here to try the API methods...',
        toolbarSettings: {
            items: [
                'Bold', 'Italic', 'Underline', '|',
                'FontColor', 'BackgroundColor', '|',
                'Formats', '|',
                'Link', 'Image', 'Video', 'Audio', 'Table' , '|',
                'NumberFormatList', 'BulletFormatList', 'Checklist', '|',
                'Undo', 'Redo'
            ]
        },
        extensions: [ej.richtexteditorui.basicExtension, ej.richtexteditorui.backgroundColorExtension, ej.richtexteditorui.fontColorExtension, ej.richtexteditorui.tableExtension, ej.richtexteditorui.checklistExtension, ej.richtexteditorui.imageExtension, ej.richtexteditorui.videoExtension, ej.richtexteditorui.audioExtension, ej.richtexteditorui.markdownExtension]
    });

    editor.appendTo('#editor');

    var output = document.getElementById('methods-output');

    var log = function (value) {
        var text;
        if (value === undefined || value === null) {
            text = String(value);
        } else if (typeof value === 'string') {
            text = value;
        } else {
            text = JSON.stringify(value);
        }
        output.textContent = '' + text;
    };

    document.getElementById('btn-getHtml').onclick = function () {
        log(editor.getHtml());
    };

    document.getElementById('btn-getText').onclick = function () {
        log(editor.getText());
    };

    document.getElementById('btn-getMarkdown').onclick = function () {
        log(editor.getMarkdown());
    };

    document.getElementById('btn-getDocument').onclick = function () {
        log(editor.getDocument());
    };

    document.getElementById('btn-focus').onclick = function () {
        editor.focusIn();
        log('editor focused');
    };

    document.getElementById('btn-blur').onclick = function () {
        editor.focusOut();
        log('editor blurred');
    };
};