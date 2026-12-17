this.default = function () {
    var codeMirrorObj;
    // Initialize Splitter
    var splitObj = new ej.layouts.Splitter({
        height: '450px',
        width: '100%',
        paneSettings: [
            { resizable: true, size: '50%', min: '40%' },
            { min: '40%' }
        ],
        created: handleSplitterCreated
    });
    splitObj.appendTo('#markdown-editor-splitter');

    // Initialize RichTextEditorUI
    var editor = new ej.richtexteditorui.RichTextEditorUI({
        height: '100%',
        valueFormat: 'markdown',
        value:
            '### Markdown Editor\n\n' +
            'Create and format content using the Rich Text Editor and view the corresponding Markdown source in real time.\n\n' +
            '#### Editing features\n\n' +
            '- Format text using **bold**, *italic*, and ~~strikethrough~~.\n' +
            '- Insert lists, links, images, and tables.\n\n' +
            'Use **Import Markdown** to load a Markdown file and **Export Markdown** to download the editor content.',
        toolbarSettings: {
            enableFloating: false,
            items: [
                'Undo', 'Redo',
                '|', 'Bold', 'Italic', 'Strikethrough',
                '|', 'Formats',
                'NumberedList', 'BulletList', 'Checklist',
                '|', 'Link', 'Image', 'Table', 'CodeBlock', '|',
                'ImportMarkdown', 'ExportMarkdown'
            ]
        },
        importExportSettings: {
            exportMarkdown: {
                fileName: 'markdown-editor.md'
            }
        },
        saveInterval: 1,
        commandExecuted: syncEditorToCodeMirror,
        change: syncEditorToCodeMirror,
        created: initializeCodeMirror,
        extensions: [
            ej.richtexteditorui.basicExtension,
            ej.richtexteditorui.markdownExtension,
            ej.richtexteditorui.importExportExtension,
            ej.richtexteditorui.codeBlockExtension,
            ej.richtexteditorui.imageExtension,
            ej.richtexteditorui.tableExtension,
            ej.richtexteditorui.checklistExtension
        ]
    });
    editor.appendTo('#editor');

    function initializeCodeMirror() {
        syncEditorToCodeMirror();
    }

    function syncEditorToCodeMirror() {
        var sourceCodeContainer = document.querySelector('.markdown-editor-source-pane');
        if (!sourceCodeContainer) {
            return;
        }
        var rteMarkdown = editor.getMarkdown();
        if (!codeMirrorObj) {
            codeMirrorObj = CodeMirror(sourceCodeContainer, {
                value: rteMarkdown,
                lineNumbers: true,
                mode: 'markdown',
                lineWrapping: true,
                readOnly: true
            });
        } else if (codeMirrorObj.getValue() !== rteMarkdown) {
            var cursor = codeMirrorObj.getCursor();
            codeMirrorObj.setValue(rteMarkdown);
            codeMirrorObj.setCursor(cursor);
        }
    }

    function handleSplitterCreated() {
        if (ej.base.Browser.isDevice) {
            splitObj.orientation = 'Vertical';
            var headerElement = document.querySelector('.markdown-editor-header');
            if (headerElement) {
                headerElement.style.width = 'auto';
            }
        }
    }

    function copyMarkdownToClipboard() {
        var markdown = codeMirrorObj ? codeMirrorObj.getValue() : editor.getMarkdown();
        navigator.clipboard.writeText(markdown).then(function () {
            ej.notifications.ToastUtility.show({
                title: 'Success',
                icon: 'e-icons e-check',
                content: 'Content copied successfully.',
                position: { X: 'Right' },
                cssClass: 'e-toast-info'
            });
        }).catch(function () {
            ej.notifications.ToastUtility.show({
                title: 'Error',
                content: 'Failed to copy content.',
                position: { X: 'Right' }
            });
        });
    }
    var copyBtn = document.getElementById('copyMarkdownBtn');
    if (copyBtn) {
        copyBtn.addEventListener('click', copyMarkdownToClipboard);
    }
};
