this.default = function () {
    var editor = new ej.richtexteditorui.RichTextEditorUI({
        placeholder: 'Describe your issue or feedback in detail...',
        extensions: [ej.richtexteditorui.basicExtension, ej.richtexteditorui.counterExtension, ej.richtexteditorui.alignmentExtension, ej.richtexteditorui.backgroundColorExtension, ej.richtexteditorui.fontColorExtension, ej.richtexteditorui.imageExtension, ej.richtexteditorui.subscriptExtension, ej.richtexteditorui.superscriptExtension, ej.richtexteditorui.tableExtension, ej.richtexteditorui.sourceCodeExtension, ej.richtexteditorui.checklistExtension],
        height: 200,
        valueFormat: 'html',
        enableFormSupport: true,
        counterSettings: {
            characters: {
                limit: 100
            },
            words: {
                limit: 50
            }
        },
        toolbarSettings: {
            items: [
                'Undo', 'Redo', '|', 'Bold', 'Italic', 'Underline', 'Strikethrough', 'Subscript', 'Superscript', '|', 'FontColor', 'BackgroundColor',  '|', 'Formats', 'Alignment', '|', 'Link', 'Image', 'Table' , '|', 'NumberedList', 'BulletList', 'Checklist', '|', 'Quote', 'SourceCode'
            ]
        },
    });
    editor.appendTo('#editor');

    var formOptions = {
        rules: {
            name: { required: [true, 'Please enter your name'] },
            email: {
                required: [true, 'Please enter your email'],
                email: [true, 'Please enter a valid email address']
            },
            subject: { required: [true, 'Please enter your subject'] },
            editor: {
                required: [true, 'Please enter a description'],
                minLength: [function () { return editor.ui.counter.getCharacterCount() >= 10; }, 'Description must be at least 10 characters'],
                maxLength: [function () { return editor.ui.counter.getCharacterCount() <= 100; }, 'Description cannot exceed 100 characters']
            }
        }
    };

    var formElement = document.getElementById('feedbackForm');
    var formValidator = new ej.inputs.FormValidator(formElement, formOptions);

    formElement.addEventListener('submit', function (e) {
        e.preventDefault();
        if (formValidator.validate()) {
            alert('Feedback submitted successfully!');
            formElement.submit();
        }
    });
};
