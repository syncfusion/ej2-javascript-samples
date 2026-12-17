this.default = function () {
    var meetingNotes =
        '<h3>Meeting Notes</h3>' +
        '<table style="width:100%; border-collapse: collapse;" border="1">' +
        '<tbody>' +
        '<tr><td><strong>Attendees</strong></td><td></td></tr>' +
        '<tr><td><strong>Date & Time</strong></td><td></td></tr>' +
        '<tr><td><strong>Agenda</strong></td><td></td></tr>' +
        '<tr><td><strong>Discussed Items</strong></td><td></td></tr>' +
        '<tr><td><strong>Action Items</strong></td><td></td></tr>' +
        '</tbody>' +
        '</table>';

    var signature =
        '<p></p>' +
        '<p>Warm regards,</p>' +
        '<p>John Doe<br>Event Coordinator<br>ABC Company</p>';

    var formatRTE;

    function slashCommandItemSelect(args) {
        switch (args.itemData.command) {
        case 'MeetingNotes':
            formatRTE.commands().insertContent().content(meetingNotes).apply();
            break;
        case 'Signature':
            formatRTE.commands().insertContent().content(signature).apply();
            break;
        }
    }

    formatRTE = new ej.richtexteditorui.RichTextEditorUI({
        placeholder: 'Type "/" and choose format.',
        extensions: [ej.richtexteditorui.basicExtension, ej.richtexteditorui.slashCommandExtension, ej.richtexteditorui.checklistExtension, ej.richtexteditorui.collapsibleExtension, ej.richtexteditorui.calloutExtension, ej.richtexteditorui.imageExtension, ej.richtexteditorui.tableExtension, ej.richtexteditorui.alignmentExtension, ej.richtexteditorui.backgroundColorExtension, ej.richtexteditorui.fontColorExtension, ej.richtexteditorui.subscriptExtension, ej.richtexteditorui.superscriptExtension, ej.richtexteditorui.sourceCodeExtension],
        slashCommandSettings: {
            items: [
                'Paragraph', 'Heading 1', 'Heading 2', 'Heading 3', 'Heading 4',
                'NumberedList', 'BulletList', 'Checklist', 'Blockquote', 'Table',
                'Link', 'Image', 'Collapsible Paragraph', 'Collapsible Heading 1',
                'Collapsible Heading 2', 'Collapsible Heading 3', 'Collapsible Heading 4',
                'Info', 'Warning', 'Error', 'Success', 'Note',
                {
                    text: 'Meeting Notes',
                    description: 'Insert a meeting note template',
                    type: 'Custom',
                    command: 'MeetingNotes',
                    iconCss: 'e-icons e-description'
                }, {
                    text: 'Signature',
                    description: 'Insert a signature template',
                    type: 'Custom',
                    command: 'Signature',
                    iconCss: 'e-icons e-user'
                }
            ],
            toolbarSettings: {
                items: [
                    'Undo', 'Redo', '|', 'Bold', 'Italic', 'Underline', 'Strikethrough', 'Subscript', 'Superscript', '|', 'FontColor', 'BackgroundColor',  '|', 'Formats', 'Alignment', 'Collapsible', '|', 'Link', 'Image', 'Table' , '|', 'NumberedList', 'BulletList', 'Checklist', '|', 'Quote', 'SourceCode'
                ]
            },
            itemSelect: slashCommandItemSelect
        }
    });

    formatRTE.appendTo('#editor');
};
