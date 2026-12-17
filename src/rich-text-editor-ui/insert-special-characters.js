this.default = function () {
    var range;
    var dialog;
    var customBtn;
    var dialogCtn;
    var saveSelection;

    var defaultRTE = new ej.richtexteditorui.RichTextEditorUI({
        value: '<p style="margin-right:10px">The "Insert Special Characters" command is configured as the last item of the toolbar. Click on the command to show the special characters list, and then choose the character to be inserted in the editor through the public insertContent command.</p>',
        valueFormat: 'html',
        toolbarSettings: {
            items: [
                'Bold', 'Italic', 'Underline', '|',
                'Formats', 'Alignment', '|',
                'FontColor', 'BackgroundColor', '|',
                'NumberFormatList', 'BulletFormatList', 'Checklist', '|',
                'Link', 'Image', 'Table', '|',
                {
                    id: 'custom_tbar',
                    tooltipText: 'Insert Special Characters',
                    actionId: 'insertSpecialCharacters',
                    template:
                        '<button class="e-tbar-btn e-btn" tabindex="-1" id="custom_tbar" style="width:100%">' +
                        '<div class="e-tbar-btn-text" style="font-weight:400;">&#937;</div>' +
                        '</button>'
                },
                '|',
                'Undo',
                'Redo'
            ]
        },
        created: onCreate,
        extensions: [ej.richtexteditorui.basicExtension, ej.richtexteditorui.alignmentExtension, ej.richtexteditorui.imageExtension, ej.richtexteditorui.checklistExtension, ej.richtexteditorui.tableExtension, ej.richtexteditorui.backgroundColorExtension, ej.richtexteditorui.fontColorExtension]
    });

    defaultRTE.appendTo('#defaultRTE');

    function onCreate() {

        customBtn = defaultRTE.element.querySelector('#custom_tbar');
        dialogCtn = document.getElementById('rteSpecial_char');

        dialog = new ej.popups.Dialog({
            header: 'Special Characters',
            content: dialogCtn,
            target: document.getElementById('rteSection'),
            showCloseIcon: false,
            isModal: true,
            width: '45%',
            height: 'auto',
            visible: false,
            overlayClick: dialogOverlay,
            buttons: [
                {
                    buttonModel: {
                        content: 'Insert',
                        isPrimary: true
                    },
                    click: onInsert
                },
                {
                    buttonModel: {
                        content: 'Cancel'
                    },
                    click: dialogOverlay
                }
            ],
            created: onDialogCreate
        });

        dialog.appendTo('#customTbarDialog');
        dialog.hide();

        customBtn.onclick = function () {

            defaultRTE.focusIn();

            // The dialog element is hidden through its inline display. Restore it
            // before showing the dialog, otherwise the content stays collapsed.
            dialog.element.style.display = '';

            var sel = window.getSelection();

            if (sel && sel.rangeCount > 0) {
                range = sel.getRangeAt(0);
            }

            saveSelection = range ? range.cloneRange() : null;

            dialog.show();
        };
    }

    function onDialogCreate() {

        var dialogCtn = document.getElementById('rteSpecial_char');

        dialogCtn.onclick = function (e) {

            var target = e.target;
            var activeEle = dialog.element.querySelector('.char_block.e-active');

            if (target.classList.contains('char_block')) {

                target.classList.add('e-active');

                if (activeEle) {
                    activeEle.classList.remove('e-active');
                }
            }
        };
    }

    function onInsert() {

        var activeEle = dialog.element.querySelector('.char_block.e-active');

        if (activeEle && saveSelection && defaultRTE.inputElement) {

            defaultRTE.focusIn();

            var select = window.getSelection();

            select.removeAllRanges();
            select.addRange(saveSelection);

            defaultRTE.commands().insertContent()
                .content(activeEle.textContent || '')
                .apply();
        }

        dialogOverlay();
    }

    function dialogOverlay() {

        var activeEle = dialog.element.querySelector('.char_block.e-active');

        if (activeEle) {
            activeEle.classList.remove('e-active');
        }

        dialog.hide();
    }
};
