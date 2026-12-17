this.default = function () {
    var propertiesRTE = new ej.richtexteditorui.RichTextEditorUI({
        value: '<p>Welcome to Rich Text Editor</p>',
        valueFormat: 'html',
        fullScreenMode: 'fullView',
        toolbarSettings: {
            items: [
                'Bold', 'Italic', 'Underline', 'Strikethrough', '|', 'FontColor', 'BackgroundColor',  '|', 'Formats', 'BulletList', 'NumberedList', 'Checklist', '|', 'Link', 'Image', 'Video', 'Audio', 'Table', '|', 'Undo', 'Redo', 'FullScreen'
            ]
        },
        enablePersistence: true,
        saveInterval: 100,
        change: function () {
            log(propertiesRTE.value);
        },
        extensions: [ej.richtexteditorui.basicExtension, ej.richtexteditorui.fullScreenExtension, ej.richtexteditorui.markdownExtension, ej.richtexteditorui.backgroundColorExtension, ej.richtexteditorui.fontColorExtension, ej.richtexteditorui.imageExtension, ej.richtexteditorui.videoExtension, ej.richtexteditorui.audioExtension, ej.richtexteditorui.tableExtension, ej.richtexteditorui.checklistExtension]
    });
    propertiesRTE.appendTo('#editor');

    var output = document.getElementById('value-format-output');

    function log(value) {
        var text;

        if (value === undefined || value === null) {
            text = String(value);
        } else if (typeof value === 'string') {
            text = value;
        } else {
            text = JSON.stringify(value, null, 2);
        }

        output.textContent = text;
    }

    var valueFormatData = [
        { text: 'HTML', value: 'html' },
        { text: 'JSON', value: 'json' },
        { text: 'MARKDOWN', value: 'markdown' }
    ];

    var valueFormatDropdown = new ej.dropdowns.DropDownList({
        dataSource: valueFormatData,
        fields: { text: 'text', value: 'value' },
        value: 'html',
        popupHeight: '150px',
        floatLabelType: 'Auto',
        change: function (args) {
            var currentValue = propertiesRTE.value;
            propertiesRTE.valueFormat = args.value;
            propertiesRTE.value = currentValue;
            propertiesRTE.dataBind();

            log(propertiesRTE.value);
        }
    });

    valueFormatDropdown.appendTo('#valueFormat');

    var fullScreenModeData = [
        { text: 'Full View', value: 'fullView' },
        { text: 'Document', value: 'document' }
    ];

    var fullScreenModeDropdown = new ej.dropdowns.DropDownList({
        dataSource: fullScreenModeData,
        fields: { text: 'text', value: 'value' },
        value: 'fullView',
        popupHeight: '150px',
        floatLabelType: 'Auto',
        change: function (args) {
            propertiesRTE.fullScreenMode = args.value;
            propertiesRTE.dataBind();
        }
    });

    fullScreenModeDropdown.appendTo('#fullScreenMode');

    var enabledCheckbox = new ej.buttons.CheckBox({
        checked: true,
        label: 'Enabled',
        change: function (args) {
            propertiesRTE.enabled = args.checked;
        }
    });

    enabledCheckbox.appendTo('#enabled');

    var readOnlyCheckbox = new ej.buttons.CheckBox({
        checked: false,
        label: 'ReadOnly',
        change: function (args) {
            propertiesRTE.readOnly = args.checked;
        }
    });

    readOnlyCheckbox.appendTo('#readOnly');

    var enableRTLCheckbox = new ej.buttons.CheckBox({
        checked: false,
        label: 'Enable RTL',
        change: function (args) {
            propertiesRTE.enableRtl = args.checked;
        }
    });

    enableRTLCheckbox.appendTo('#enableRTL');

    var enablePersistenceCheckbox = new ej.buttons.CheckBox({
        checked: true,
        label: 'Enable Persistence',
        change: function (args) {
            propertiesRTE.enablePersistence = args.checked;
            propertiesRTE.dataBind();
        }
    });

    enablePersistenceCheckbox.appendTo('#enablePersistence');
    log(propertiesRTE.value);
};