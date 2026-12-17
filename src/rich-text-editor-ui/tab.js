this.default = function () {
    var tabObj = new ej.navigations.Tab({
        items: [
            {
                header: {
                    text: 'Summary',
                    iconCss: 'e-icons e-description'
                },
                content: '<div id="rte-container"></div>'
            },
            {
                header: {
                    text: 'Remedies',
                    iconCss: 'e-icons e-description'
                },
                content: '<div style="padding:16px">Remedies Content</div>'
            },
            {
                header: {
                    text: 'Notes',
                    iconCss: 'e-icons e-description'
                },
                content: '<div style="padding:16px">Notes Content</div>'
            }
        ],
        created: function () {
            initializeRTE();
        }
    });

    tabObj.appendTo('#tab-default');

    function initializeRTE() {

        var rteElement = document.getElementById('rte-container');

        if (!rteElement || rteElement.classList.contains('e-richtexteditor')) {
            return;
        }

        var editor = new ej.richtexteditorui.RichTextEditorUI({
            placeholder: 'Type something',
            toolbarSettings: {
                items: [
                    'Undo', 'Redo', '|', 'Bold', 'Italic', 'Underline', 'Strikethrough', 'Subscript', 'Superscript', '|', 'FontColor', 'BackgroundColor',  '|', 'Formats', 'Alignment', '|', 'Link', 'Image', 'Table' , '|', 'NumberedList', 'BulletList', 'Checklist', '|', 'Quote', 'SourceCode'
                ]
            },
            extensions: [ej.richtexteditorui.basicExtension, ej.richtexteditorui.alignmentExtension, ej.richtexteditorui.backgroundColorExtension, ej.richtexteditorui.fontColorExtension, ej.richtexteditorui.imageExtension, ej.richtexteditorui.subscriptExtension, ej.richtexteditorui.superscriptExtension, ej.richtexteditorui.tableExtension, ej.richtexteditorui.sourceCodeExtension, ej.richtexteditorui.checklistExtension]
        });

        editor.appendTo('#rte-container');
    }
};