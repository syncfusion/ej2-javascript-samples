this.default = function () {
    function loadJson(url, onSuccess, onError) {
        var xhr = new XMLHttpRequest();
        xhr.open('GET', url, true);
        xhr.onreadystatechange = function () {
            if (xhr.readyState === 4) {
                if (xhr.status >= 200 && xhr.status < 300) {
                    try {
                        onSuccess(JSON.parse(xhr.responseText));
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

    loadJson('./src/rich-text-editor-ui/data/paste-cleanup-content.json', function (data) {
        var defaultRTE = new ej.richtexteditorui.RichTextEditorUI({
            value: data,
            pasteCleanupSettings: {
                prompt: true,
                plainText: false,
                keepFormat: false
            },
            toolbarSettings: {
                items: [
                    'Undo', 'Redo', '|', 'Bold', 'Italic', 'Underline', 'Strikethrough', 'Subscript', 'Superscript', '|', 'FontColor', 'BackgroundColor',  '|', 'Formats', 'Alignment', '|', 'Link', 'Image', 'Table' , '|', 'NumberedList', 'BulletList', 'Checklist', '|', 'Quote', 'SourceCode'
                ]
            },
            extensions: [ej.richtexteditorui.standardExtension]
        });
        defaultRTE.appendTo('#defaultRTE');

        var formatOption = new ej.dropdowns.DropDownList({
            dataSource: [
                { text: 'Prompt', value: 'prompt' },
                { text: 'Plain Text', value: 'plainText' },
                { text: 'Keep Format', value: 'keepFormat' },
                { text: 'Clean Format', value: 'cleanFormat' }
            ],
            fields: { text: 'text', value: 'value' },
            value: 'prompt',
            popupHeight: '200px',
            change: function (args) {
                valueChange(args.value);
            }
        });
        formatOption.appendTo('#formattingOption');

        function valueChange(selected) {
            if (selected === 'prompt') {
                defaultRTE.pasteCleanupSettings.prompt = true;
                defaultRTE.pasteCleanupSettings.plainText = false;
            } else if (selected === 'plainText') {
                defaultRTE.pasteCleanupSettings.prompt = false;
                defaultRTE.pasteCleanupSettings.plainText = true;
            } else if (selected === 'keepFormat') {
                defaultRTE.pasteCleanupSettings.prompt = false;
                defaultRTE.pasteCleanupSettings.plainText = false;
                defaultRTE.pasteCleanupSettings.keepFormat = true;
            } else if (selected === 'cleanFormat') {
                defaultRTE.pasteCleanupSettings.prompt = false;
                defaultRTE.pasteCleanupSettings.plainText = false;
                defaultRTE.pasteCleanupSettings.keepFormat = false;
            }
        }

        bindSettingInput('deniedTags', 'deniedTags');
        bindSettingInput('deniedAttributes', 'deniedAttrs');


        function bindSettingInput(elementId, settingsProperty) {
            document.getElementById(elementId).addEventListener('blur', function (e) {
                var value = e.target.value.trim();
                if (value !== '') {
                    var items = value.split(',').map(function (item) {
                        return item.trim().replace(/^['"]|['"]$/g, '');
                    }).filter(function (item) {
                        return item !== '';
                    });
                    if (settingsProperty === 'deniedTags') {
                        defaultRTE.pasteCleanupSettings.deniedTags = items;
                    } else if (settingsProperty === 'deniedAttrs') {
                        defaultRTE.pasteCleanupSettings.deniedAttrs = items;
                    }
                }
            });
        }

    }, function (message) {
        reportError('Failed to load paste-cleanup-content.json: ' + message);
    });
};
