this.default = function () {
    var editor = null;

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

    function readInput(id) {
        return document.getElementById(id).value.trim();
    }

    function parseList(value) {
        return value.split(',').map(function (item) {
            return item.trim();
        }).filter(function (item) {
            return item.length > 0;
        });
    }

    function parseAttributes(value) {
        var attributes = {};
        parseList(value).forEach(function (entry) {
            var separator = entry.indexOf(':');
            if (separator > 0) {
                var name = entry.substring(0, separator).trim();
                attributes[name] = (attributes[name] || []).concat(entry.substring(separator + 1).trim());
            }
        });
        return attributes;
    }

    function readFilter(prefix) {
        var filter = {};
        var marks = parseList(readInput(prefix + 'Marks'));
        var blocks = parseList(readInput(prefix + 'Blocks'));
        var attributes = parseAttributes(readInput(prefix + 'Attributes'));
        if (marks.length > 0) {
            filter.marks = marks;
        }
        if (blocks.length > 0) {
            filter.blocks = blocks;
        }
        if (Object.keys(attributes).length > 0) {
            filter.attributes = attributes;
        }
        return filter;
    }

    function createEditor(value) {
        var formatPainterEditor = new ej.richtexteditorui.RichTextEditorUI({
            value: value,
            toolbarSettings: {
                items: [
                    'FormatPainter', '|', 'Undo', 'Redo', '|',
                    'Bold', 'Italic', 'Underline', 'Strikethrough', '|',
                    'Formats', 'Alignment', '|', 'Quote', 'BulletList', 'NumberedList', 'Checklist', '|',
                    'Indent', 'Outdent', '|', 'Link', 'Image', 'Table', '|', 'InlineCode', 'SourceCode', '|',
                    'FontName', 'FontSize', 'FontColor', 'BackgroundColor'
                ]
            },
            formatPainterSettings: {
                include: readFilter('include'),
                exclude: readFilter('exclude')
            },
            extensions: [
                ej.richtexteditorui.basicExtension, ej.richtexteditorui.formatPainterExtension,
                ej.richtexteditorui.alignmentExtension, ej.richtexteditorui.indentOutdentExtension,
                ej.richtexteditorui.checklistExtension, ej.richtexteditorui.imageExtension,
                ej.richtexteditorui.tableExtension, ej.richtexteditorui.sourceCodeExtension,
                ej.richtexteditorui.fontFamilyExtension, ej.richtexteditorui.fontSizeExtension,
                ej.richtexteditorui.fontColorExtension, ej.richtexteditorui.backgroundColorExtension
            ]
        });
        formatPainterEditor.appendTo('#defaultRTE');
        return formatPainterEditor;
    }

    loadJson('./src/rich-text-editor-ui/data/format-painter-content.json', function (data) {
        editor = createEditor(data);

        document.getElementById('applySettings').addEventListener('click', function () {
            var content = editor.getDocument();
            editor.destroy();
            editor = createEditor(content);
        });
    }, function (message) {
        console.error(message);
    });
};
