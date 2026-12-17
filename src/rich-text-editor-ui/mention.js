this.default = function () {
    var mentionUsers = [
        { userId: 'maria', displayName: 'Maria Garcia', avatarUrl: 'src/rich-text-editor-ui/images/1.png' },
        { userId: 'liam', displayName: 'Liam Carter', avatarUrl: 'src/rich-text-editor-ui/images/2.png' },
        { userId: 'sophia', displayName: 'Sophia Turner', avatarUrl: 'src/rich-text-editor-ui/images/3.png' },
        { userId: 'ethan', displayName: 'Ethan Brooks', avatarUrl: 'src/rich-text-editor-ui/images/4.png' },
        { userId: 'olivia', displayName: 'Olivia Reed', avatarUrl: 'src/rich-text-editor-ui/images/5.png' },
        { userId: 'noah', displayName: 'Noah Patel', avatarUrl: 'src/rich-text-editor-ui/images/6.png' }
    ];

    var userTemplate = '<div style="display:flex;align-items:center;gap:8px;"><span style="display:inline-flex;width:28px;height:28px;min-width:28px;border-radius:50%;overflow:hidden;">' +
        '<img src="${avatarUrl}" alt="${displayName}" style="width:100%;height:100%;object-fit:cover;" /></span><span>${displayName}</span></div>';

    var editor = new ej.richtexteditorui.RichTextEditorUI({
        value:
            '<h3>Mention in Modern Rich Text Editor</h3>' +
            '<p>Hello <span data-mention-id="maria">@Maria Garcia</span>, welcome to the mention demo of the Modern Rich Text Editor.</p>' +
            '<p>Type @ and select a user from the suggestion list to mention them.</p>',
        valueFormat: 'html',
        toolbarSettings: {
            items: [
                'Undo', 'Redo', '|',
                'Bold', 'Italic', 'Underline', 'Strikethrough', '|',
                'Formats', 'Quote', '|', 'BulletList', 'NumberedList', 'Checklist', '|', 'Link', 'Image', 'Table', '|',
                'InlineCode', 'SourceCode'
            ]
        },
        mentionSettings: {
            dataSource: mentionUsers,
            fields: { text: 'displayName', value: 'userId', avatarUrl: 'avatarUrl' },
            itemTemplate: userTemplate,
            popupWidth: '200px'
        },
        extensions: [
            ej.richtexteditorui.basicExtension, ej.richtexteditorui.mentionExtension, ej.richtexteditorui.checklistExtension,
            ej.richtexteditorui.imageExtension, ej.richtexteditorui.tableExtension, ej.richtexteditorui.sourceCodeExtension
        ]
    });
    editor.appendTo('#editor');
};
