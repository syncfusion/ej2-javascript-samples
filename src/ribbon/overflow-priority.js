this.default = function () {
    var fontStyle = ['Algerian', 'Arial', 'Calibri', 'Cambria', 'Cambria Math', 'Candara', 'Courier New', 'Georgia', 'Impact', 'Segoe Print', 'Segoe Script', 'Segoe UI', 'Symbol', 'Times New Roman', 'Verdana', 'Windings'];
    var fontSize = ['8', '9', '10', '11', '12', '14', '16', '18', '20', '22', '24', '26', '28', '36', '48', '72', '96'];

    function priorityTooltip(title, priority) {
        return {
            title: title,
            content: 'overflowPriority: ' + priority
        };
    }

    var tabs = [{
            header: "Home",
            groups: [{
                    id: 'history',
                    header: 'Undo',
                    groupIconCss: 'e-icons e-undo',
                    isCollapsible: false,
                    enableGroupOverflow: false,
                    overflowHeader: 'Undo',
                    collections: [{
                            items: [{
                                    type: 'Button',
                                    id: 'undo-classic',
                                    allowedSizes: ej.ribbon.RibbonItemSize.Small,
                                    displayOptions: ej.ribbon.DisplayMode.Classic,
                                    overflowPriority: ej.ribbon.RibbonOverflowPriority.Critical,
                                    ribbonTooltipSettings: priorityTooltip('Undo', 'Critical'),
                                    buttonSettings: {
                                        content: 'Undo',
                                        iconCss: 'e-icons e-undo',
                                        clicked: function () { updateContent('Undo'); }
                                    }
                                }, {
                                    type: 'SplitButton',
                                    id: 'undo-simplified',
                                    displayOptions: ej.ribbon.DisplayMode.Simplified | ej.ribbon.DisplayMode.Overflow,
                                    overflowPriority: ej.ribbon.RibbonOverflowPriority.Critical,
                                    ribbonTooltipSettings: priorityTooltip('Undo', 'Critical'),
                                    splitButtonSettings: {
                                        content: 'Undo',
                                        iconCss: 'e-icons e-undo',
                                        items: [
                                            { text: 'Undo', iconCss: 'e-icons e-undo' },
                                            { text: 'Redo', iconCss: 'e-icons e-redo' }
                                        ],
                                        select: function (args) { updateContent(args.item.text); },
                                        click: function () { updateContent('Undo'); }
                                    }
                                }, {
                                    type: 'Button',
                                    id: 'redo-classic',
                                    allowedSizes: ej.ribbon.RibbonItemSize.Small,
                                    displayOptions: ej.ribbon.DisplayMode.Classic,
                                    overflowPriority: ej.ribbon.RibbonOverflowPriority.Critical,
                                    ribbonTooltipSettings: priorityTooltip('Redo', 'Critical'),
                                    buttonSettings: {
                                        content: 'Redo',
                                        iconCss: 'e-icons e-redo',
                                        clicked: function () { updateContent('Redo'); }
                                    }
                                }]
                        }]
                }, {
                    id: 'clipboard',
                    header: "Clipboard",
                    groupIconCss: 'e-icons e-paste',
                    isCollapsible: false,
                    enableGroupOverflow: true,
                    overflowHeader: 'Clipboard',
                    collections: [{
                            items: [{
                                    type: 'SplitButton',
                                    allowedSizes: ej.ribbon.RibbonItemSize.Large,
                                    disabled: true,
                                    id: 'pastebtn',
                                    overflowPriority: ej.ribbon.RibbonOverflowPriority.Low,
                                    ribbonTooltipSettings: { title: 'Paste', content: 'overflowPriority: Low' },
                                    splitButtonSettings: {
                                        content: 'Paste',
                                        iconCss: 'e-icons e-paste',
                                        items: [{ text: 'Keep Source Format' }, { text: 'Merge Format' }, { text: 'Keep Text Only' }],
                                        select: function (args) { updateContent("Paste -> " + args.item.text); },
                                        click: function () { updateContent("Paste"); }
                                    }
                                }]
                        }, {
                            items: [{
                                    type: 'Button',
                                    allowedSizes: ej.ribbon.RibbonItemSize.Small | ej.ribbon.RibbonItemSize.Medium,
                                    overflowPriority: ej.ribbon.RibbonOverflowPriority.Critical,
                                    ribbonTooltipSettings: { title: 'Cut', content: 'overflowPriority: Critical' },
                                    buttonSettings: {
                                        content: 'Cut',
                                        iconCss: 'e-icons e-cut',
                                        clicked: function () { updateContent("Cut"); enablePaste(); }
                                    }
                                }, {
                                    type: 'Button',
                                    allowedSizes: ej.ribbon.RibbonItemSize.Small | ej.ribbon.RibbonItemSize.Medium,
                                    overflowPriority: ej.ribbon.RibbonOverflowPriority.Medium,
                                    ribbonTooltipSettings: { title: 'Copy', content: 'overflowPriority: Medium' },
                                    buttonSettings: {
                                        content: 'Copy',
                                        iconCss: 'e-icons e-copy',
                                        clicked: function () { updateContent("Copy"); enablePaste(); }
                                    }
                                }, {
                                    type: 'Button',
                                    allowedSizes: ej.ribbon.RibbonItemSize.Small | ej.ribbon.RibbonItemSize.Medium,
                                    overflowPriority: ej.ribbon.RibbonOverflowPriority.OverflowFirst,
                                    ribbonTooltipSettings: { title: 'Format Painter', content: 'overflowPriority: OverflowFirst' },
                                    buttonSettings: {
                                        content: 'Format Painter',
                                        iconCss: 'e-icons e-format-painter',
                                        clicked: function () { updateContent("Format Painter"); }
                                    }
                                }]
                        }]
                }, {
                    id: 'font',
                    header: "Font",
                    orientation: 'Row',
                    groupIconCss: 'e-icons e-bold',
                    isCollapsible: true,
                    enableGroupOverflow: true,
                    overflowHeader: 'More Font Options',
                    cssClass: 'font-group',
                    collections: [{
                            items: [{
                                    type: 'ComboBox',
                                    overflowPriority: ej.ribbon.RibbonOverflowPriority.Low,
                                    ribbonTooltipSettings: { title: 'Font Style', content: 'overflowPriority: Low' },
                                    comboBoxSettings: {
                                        dataSource: fontStyle,
                                        label: 'Font Style',
                                        index: 2,
                                        allowFiltering: true,
                                        width: '115px',
                                        popupWidth: '150px',
                                        change: function (args) {
                                            if (args.itemData) {
                                                updateContent("Font Style -> " + args.itemData.text);
                                            }
                                        }
                                    }
                                }, {
                                    type: 'ComboBox',
                                    overflowPriority: ej.ribbon.RibbonOverflowPriority.Medium,
                                    ribbonTooltipSettings: { title: 'Font Size', content: 'overflowPriority: Medium' },
                                    comboBoxSettings: {
                                        dataSource: fontSize,
                                        label: 'Font Size',
                                        index: 4,
                                        width: '65px',
                                        popupWidth: '85px',
                                        allowFiltering: true,
                                        change: function (args) {
                                            if (args.itemData) {
                                                updateContent("Font Size -> " + args.itemData.text);
                                            }
                                        }
                                    }
                                }, {
                                    type: 'Button',
                                    allowedSizes: ej.ribbon.RibbonItemSize.Small,
                                    displayOptions: ej.ribbon.DisplayMode.Classic | ej.ribbon.DisplayMode.Overflow,
                                    overflowPriority: ej.ribbon.RibbonOverflowPriority.Medium,
                                    ribbonTooltipSettings: priorityTooltip('Grow Font', 'Medium'),
                                    buttonSettings: {
                                        content: 'Grow Font',
                                        iconCss: 'e-icons e-arrow-up',
                                        clicked: function () { updateContent('Grow Font'); }
                                    }
                                }, {
                                    type: 'Button',
                                    allowedSizes: ej.ribbon.RibbonItemSize.Small,
                                    displayOptions: ej.ribbon.DisplayMode.Classic | ej.ribbon.DisplayMode.Overflow,
                                    overflowPriority: ej.ribbon.RibbonOverflowPriority.Medium,
                                    ribbonTooltipSettings: priorityTooltip('Shrink Font', 'Medium'),
                                    buttonSettings: {
                                        content: 'Shrink Font',
                                        iconCss: 'e-icons e-arrow-down',
                                        clicked: function () { updateContent('Shrink Font'); }
                                    }
                                }, {
                                    type: 'Button',
                                    allowedSizes: ej.ribbon.RibbonItemSize.Small,
                                    displayOptions: ej.ribbon.DisplayMode.Classic | ej.ribbon.DisplayMode.Overflow,
                                    overflowPriority: ej.ribbon.RibbonOverflowPriority.Low,
                                    ribbonTooltipSettings: priorityTooltip('Clear All Formatting', 'Low'),
                                    buttonSettings: {
                                        content: 'Clear All Formatting',
                                        iconCss: 'e-icons e-clear-format',
                                        clicked: function () { updateContent('Clear All Formatting'); }
                                    }
                                }]
                        }, {
                            items: [{
                                    type: 'Button',
                                    allowedSizes: ej.ribbon.RibbonItemSize.Small,
                                    overflowPriority: ej.ribbon.RibbonOverflowPriority.Critical,
                                    ribbonTooltipSettings: priorityTooltip('Bold', 'Critical'),
                                    buttonSettings: {
                                        content: 'Bold',
                                        iconCss: 'e-icons e-bold',
                                        isToggle: true,
                                        clicked: function () { updateContent('Bold'); }
                                    }
                                }, {
                                    type: 'Button',
                                    allowedSizes: ej.ribbon.RibbonItemSize.Small,
                                    overflowPriority: ej.ribbon.RibbonOverflowPriority.Critical,
                                    ribbonTooltipSettings: priorityTooltip('Italic', 'Critical'),
                                    buttonSettings: {
                                        content: 'Italic',
                                        iconCss: 'e-icons e-italic',
                                        isToggle: true,
                                        clicked: function () { updateContent('Italic'); }
                                    }
                                }, {
                                    type: 'Button',
                                    allowedSizes: ej.ribbon.RibbonItemSize.Small,
                                    overflowPriority: ej.ribbon.RibbonOverflowPriority.Critical,
                                    ribbonTooltipSettings: priorityTooltip('Underline', 'Critical'),
                                    buttonSettings: {
                                        content: 'Underline',
                                        iconCss: 'e-icons e-underline',
                                        isToggle: true,
                                        clicked: function () { updateContent('Underline'); }
                                    }
                                }, {
                                    type: 'Button',
                                    allowedSizes: ej.ribbon.RibbonItemSize.Small,
                                    displayOptions: ej.ribbon.DisplayMode.Classic | ej.ribbon.DisplayMode.Overflow,
                                    overflowPriority: ej.ribbon.RibbonOverflowPriority.OverflowFirst,
                                    ribbonTooltipSettings: priorityTooltip('Strikethrough', 'OverflowFirst'),
                                    buttonSettings: {
                                        content: 'Strikethrough',
                                        iconCss: 'e-icons e-strikethrough',
                                        isToggle: true,
                                        clicked: function () { updateContent('Strikethrough'); }
                                    }
                                }, {
                                    type: 'Button',
                                    allowedSizes: ej.ribbon.RibbonItemSize.Small,
                                    displayOptions: ej.ribbon.DisplayMode.Classic | ej.ribbon.DisplayMode.Overflow,
                                    overflowPriority: ej.ribbon.RibbonOverflowPriority.OverflowFirst,
                                    ribbonTooltipSettings: priorityTooltip('Subscript', 'OverflowFirst'),
                                    buttonSettings: {
                                        content: 'Subscript',
                                        iconCss: 'e-icons e-subscript',
                                        isToggle: true,
                                        clicked: function () { updateContent('Subscript'); }
                                    }
                                }, {
                                    type: 'Button',
                                    allowedSizes: ej.ribbon.RibbonItemSize.Small,
                                    displayOptions: ej.ribbon.DisplayMode.Classic | ej.ribbon.DisplayMode.Overflow,
                                    overflowPriority: ej.ribbon.RibbonOverflowPriority.OverflowFirst,
                                    ribbonTooltipSettings: priorityTooltip('Superscript', 'OverflowFirst'),
                                    buttonSettings: {
                                        content: 'Superscript',
                                        iconCss: 'e-icons e-superscript',
                                        isToggle: true,
                                        clicked: function () { updateContent('Superscript'); }
                                    }
                                }, {
                                    type: 'DropDown',
                                    allowedSizes: ej.ribbon.RibbonItemSize.Small,
                                    displayOptions: ej.ribbon.DisplayMode.Classic | ej.ribbon.DisplayMode.Overflow,
                                    overflowPriority: ej.ribbon.RibbonOverflowPriority.OverflowFirst,
                                    ribbonTooltipSettings: priorityTooltip('Change Case', 'OverflowFirst'),
                                    dropDownSettings: {
                                        content: 'Change Case',
                                        iconCss: 'e-icons e-change-case',
                                        items: [
                                            { text: 'Sentence case' },
                                            { text: 'lowercase' },
                                            { text: 'UPPERCASE' },
                                            { text: 'Capitalize Each Word' },
                                            { text: 'tOGGLE cASE' }
                                        ],
                                        select: function (args) { updateContent('Change Case -> ' + args.item.text); }
                                    }
                                }, {
                                    type: 'ColorPicker',
                                    allowedSizes: ej.ribbon.RibbonItemSize.Small,
                                    overflowPriority: ej.ribbon.RibbonOverflowPriority.Medium,
                                    ribbonTooltipSettings: priorityTooltip('Text Highlight Color', 'Medium'),
                                    colorPickerSettings: {
                                        label: 'Text Highlight Color',
                                        value: '#ffff00',
                                        change: function (args) { updateContent(args.currentValue.hex + ' highlight color'); }
                                    }
                                }]
                        }]
                }, {
                    id: 'paragraph',
                    header: "Paragraph",
                    orientation: 'Row',
                    enableGroupOverflow: true,
                    isCollapsible: true,
                    overflowHeader: 'More Paragraph Options',
                    groupIconCss: 'e-icons e-align-center',
                    collections: [{
                            items: [{
                                    type: 'SplitButton',
                                    allowedSizes: ej.ribbon.RibbonItemSize.Small,
                                    overflowPriority: ej.ribbon.RibbonOverflowPriority.High,
                                    ribbonTooltipSettings: priorityTooltip('Bullets', 'High'),
                                    splitButtonSettings: {
                                        content: 'Bullets',
                                        iconCss: 'e-icons e-list-unordered',
                                        items: [{ text: 'Bullets' }, { text: 'Change List Level' }, { text: 'None' }],
                                        select: function (args) { updateContent('Bullets -> ' + args.item.text); },
                                        click: function () { updateContent('Bullets'); }
                                    }
                                }, {
                                    type: 'SplitButton',
                                    allowedSizes: ej.ribbon.RibbonItemSize.Small,
                                    overflowPriority: ej.ribbon.RibbonOverflowPriority.High,
                                    ribbonTooltipSettings: priorityTooltip('Numbering', 'High'),
                                    splitButtonSettings: {
                                        content: 'Numbering',
                                        iconCss: 'e-icons e-list-ordered',
                                        items: [{ text: 'Numbering' }, { text: 'Change List Level' }, { text: 'None' }],
                                        select: function (args) { updateContent('Numbering -> ' + args.item.text); },
                                        click: function () { updateContent('Numbering'); }
                                    }
                                }, {
                                    type: 'Button',
                                    allowedSizes: ej.ribbon.RibbonItemSize.Small,
                                    displayOptions: ej.ribbon.DisplayMode.Classic | ej.ribbon.DisplayMode.Overflow,
                                    overflowPriority: ej.ribbon.RibbonOverflowPriority.Medium,
                                    ribbonTooltipSettings: priorityTooltip('Multilevel List', 'Medium'),
                                    buttonSettings: {
                                        content: 'Multilevel List',
                                        iconCss: 'e-icons e-number-formatting',
                                        clicked: function () { updateContent('Multilevel List'); }
                                    }
                                }, {
                                    type: 'Button',
                                    allowedSizes: ej.ribbon.RibbonItemSize.Small,
                                    displayOptions: ej.ribbon.DisplayMode.Classic | ej.ribbon.DisplayMode.Overflow,
                                    overflowPriority: ej.ribbon.RibbonOverflowPriority.Medium,
                                    ribbonTooltipSettings: priorityTooltip('Checklist', 'Medium'),
                                    buttonSettings: {
                                        content: 'Checklist',
                                        iconCss: 'e-icons e-checklist',
                                        clicked: function () { updateContent('Checklist'); }
                                    }
                                }, {
                                    type: 'Button',
                                    allowedSizes: ej.ribbon.RibbonItemSize.Small,
                                    overflowPriority: ej.ribbon.RibbonOverflowPriority.Medium,
                                    ribbonTooltipSettings: { title: 'Decrease Indent', content: 'overflowPriority: Medium' },
                                    buttonSettings: {
                                        iconCss: 'e-icons e-decrease-indent',
                                        content: 'Decrease Indent',
                                        clicked: function () { updateContent("Decrease Indent"); }
                                    }
                                }, {
                                    type: 'Button',
                                    allowedSizes: ej.ribbon.RibbonItemSize.Small,
                                    overflowPriority: ej.ribbon.RibbonOverflowPriority.High,
                                    ribbonTooltipSettings: { title: 'Increase Indent', content: 'overflowPriority: High' },
                                    buttonSettings: {
                                        iconCss: 'e-icons e-increase-indent',
                                        content: 'Increase Indent',
                                        clicked: function () { updateContent("Increase Indent"); }
                                    }
                                }, {
                                    type: 'Button',
                                    allowedSizes: ej.ribbon.RibbonItemSize.Small,
                                    overflowPriority: ej.ribbon.RibbonOverflowPriority.OverflowFirst,
                                    ribbonTooltipSettings: { title: 'Paragraph Mark', content: 'overflowPriority: OverflowFirst' },
                                    buttonSettings: {
                                        iconCss: 'e-icons e-paragraph',
                                        content: 'Show/Hide ¶',
                                        clicked: function () { updateContent("Paragraph Mark"); }
                                    }
                                }, {
                                    type: 'ColorPicker',
                                    allowedSizes: ej.ribbon.RibbonItemSize.Small,
                                    overflowPriority: ej.ribbon.RibbonOverflowPriority.High,
                                    ribbonTooltipSettings: priorityTooltip('Paragraph Shading', 'High'),
                                    colorPickerSettings: {
                                        label: 'Paragraph Shading',
                                        value: '#00b0f0',
                                        change: function (args) { updateContent(args.currentValue.hex + ' paragraph shading'); }
                                    }
                                }, {
                                    type: 'Button',
                                    allowedSizes: ej.ribbon.RibbonItemSize.Small,
                                    displayOptions: ej.ribbon.DisplayMode.Overflow,
                                    overflowPriority: ej.ribbon.RibbonOverflowPriority.OverflowFirst,
                                    ribbonTooltipSettings: priorityTooltip('Paragraph Options', 'OverflowFirst'),
                                    buttonSettings: {
                                        content: 'Paragraph Options',
                                        iconCss: 'e-icons e-paragraph',
                                        clicked: function () { updateContent('Paragraph Options'); }
                                    }
                                }]
                        }, {
                            items: [{
                                    type: 'GroupButton',
                                    allowedSizes: ej.ribbon.RibbonItemSize.Small,
                                    overflowPriority: ej.ribbon.RibbonOverflowPriority.Critical,
                                    ribbonTooltipSettings: { title: 'Alignment', content: 'overflowPriority: Critical' },
                                    groupButtonSettings: {
                                        selection: ej.ribbon.RibbonGroupButtonSelection.Single,
                                        header: 'Alignment',
                                        items: [{
                                                iconCss: 'e-icons e-align-left',
                                                content: 'Align Left',
                                                ribbonTooltipSettings: priorityTooltip('Align Left', 'Critical'),
                                                selected: true,
                                                click: function () { updateContent("Align Left"); }
                                            },
                                            {
                                                iconCss: 'e-icons e-align-center',
                                                content: 'Align Center',
                                                ribbonTooltipSettings: priorityTooltip('Align Center', 'Critical'),
                                                click: function () { updateContent("Align Center"); }
                                            },
                                            {
                                                iconCss: 'e-icons e-align-right',
                                                content: 'Align Right',
                                                ribbonTooltipSettings: priorityTooltip('Align Right', 'Critical'),
                                                click: function () { updateContent("Align Right"); }
                                            },
                                            {
                                                iconCss: 'e-icons e-justify',
                                                content: 'Justify',
                                                ribbonTooltipSettings: priorityTooltip('Justify', 'Critical'),
                                                click: function () { updateContent("Justify"); }
                                            }]
                                    }
                                }, {
                                    type: 'DropDown',
                                    allowedSizes: ej.ribbon.RibbonItemSize.Small,
                                    displayOptions: ej.ribbon.DisplayMode.Classic | ej.ribbon.DisplayMode.Overflow,
                                    overflowPriority: ej.ribbon.RibbonOverflowPriority.Medium,
                                    ribbonTooltipSettings: priorityTooltip('Line Spacing', 'Medium'),
                                    dropDownSettings: {
                                        content: 'Line Spacing',
                                        iconCss: 'e-icons e-line-spacing',
                                        items: [{ text: '1.0' }, { text: '1.15' }, { text: '1.5' }, { text: '2.0' }, { text: '2.5' }, { text: '3.0' }],
                                        select: function (args) { updateContent('Line Spacing -> ' + args.item.text); }
                                    }
                                }, {
                                    type: 'Button',
                                    allowedSizes: ej.ribbon.RibbonItemSize.Small,
                                    displayOptions: ej.ribbon.DisplayMode.Classic | ej.ribbon.DisplayMode.Overflow,
                                    overflowPriority: ej.ribbon.RibbonOverflowPriority.Low,
                                    ribbonTooltipSettings: priorityTooltip('Left-to-Right Text Direction', 'Low'),
                                    buttonSettings: {
                                        content: 'Left-to-Right Text Direction',
                                        iconCss: 'e-icons e-increase-indent',
                                        clicked: function () { updateContent('Left-to-Right Text Direction'); }
                                    }
                                }, {
                                    type: 'Button',
                                    allowedSizes: ej.ribbon.RibbonItemSize.Small,
                                    displayOptions: ej.ribbon.DisplayMode.Classic | ej.ribbon.DisplayMode.Overflow,
                                    overflowPriority: ej.ribbon.RibbonOverflowPriority.Low,
                                    ribbonTooltipSettings: priorityTooltip('Right-to-Left Text Direction', 'Low'),
                                    buttonSettings: {
                                        content: 'Right-to-Left Text Direction',
                                        iconCss: 'e-icons e-increase-indent-rtl',
                                        clicked: function () { updateContent('Right-to-Left Text Direction'); }
                                    }
                                }, {
                                    type: 'DropDown',
                                    allowedSizes: ej.ribbon.RibbonItemSize.Small,
                                    displayOptions: ej.ribbon.DisplayMode.Classic | ej.ribbon.DisplayMode.Overflow,
                                    overflowPriority: ej.ribbon.RibbonOverflowPriority.Medium,
                                    ribbonTooltipSettings: priorityTooltip('Special Indent', 'Medium'),
                                    dropDownSettings: {
                                        content: 'Special Indent',
                                        iconCss: 'e-icons e-increase-indent',
                                        items: [{ text: 'None' }, { text: 'First Line' }, { text: 'Hanging' }],
                                        select: function (args) { updateContent('Special Indent -> ' + args.item.text); }
                                    }
                                }, {
                                    type: 'SplitButton',
                                    allowedSizes: ej.ribbon.RibbonItemSize.Small,
                                    displayOptions: ej.ribbon.DisplayMode.Classic | ej.ribbon.DisplayMode.Overflow,
                                    overflowPriority: ej.ribbon.RibbonOverflowPriority.High,
                                    ribbonTooltipSettings: priorityTooltip('Borders', 'High'),
                                    splitButtonSettings: {
                                        content: 'Borders',
                                        iconCss: 'e-icons e-border-all',
                                        items: [{ text: 'Bottom Border' }, { text: 'Top Border' }, { text: 'Left Border' }, { text: 'Right Border' }, { text: 'No Border' }, { text: 'All Borders' }],
                                        select: function (args) { updateContent('Borders -> ' + args.item.text); },
                                        click: function () { updateContent('Borders'); }
                                    }
                                }]
                        }]
                }, {
                    id: 'styles',
                    header: 'Styles',
                    keyTip: 'L',
                    groupIconCss: 'e-icons e-style',
                    enableGroupOverflow: false,
                    overflowHeader: 'Styles',
                    orientation: 'Row',
                    collections: [{
                            items: [{
                                    type: 'Gallery',
                                    id: 'style-gallery',
                                    overflowPriority: ej.ribbon.RibbonOverflowPriority.High,
                                    ribbonTooltipSettings: priorityTooltip('Styles', 'High'),
                                    gallerySettings: {
                                        groups: [{
                                                header: 'Styles',
                                                items: [
                                                    { content: 'Normal' },
                                                    { content: 'No Spacing' },
                                                    { content: 'Heading 1' },
                                                    { content: 'Heading 2' },
                                                    { content: 'Heading 3' },
                                                    { content: 'Title' },
                                                    { content: 'Subtitle' },
                                                    { content: 'Quote' }
                                                ]
                                            }],
                                        itemCount: 3,
                                        popupWidth: '260px',
                                        popupHeight: '224px',
                                        select: function (args) { updateContent('Style -> ' + args.currentItem.content); }
                                    }
                                }]
                        }]
                }, {
                    id: 'editing',
                    header: "Editing",
                    groupIconCss: 'e-icons e-edit',
                    orientation: 'Column',
                    collections: [{
                            items: [{
                                    type: 'DropDown',
                                    allowedSizes: ej.ribbon.RibbonItemSize.Medium,
                                    displayOptions: ej.ribbon.DisplayMode.Simplified | ej.ribbon.DisplayMode.Overflow,
                                    overflowPriority: ej.ribbon.RibbonOverflowPriority.Critical,
                                    ribbonTooltipSettings: { title: 'Find', content: 'overflowPriority: Critical' },
                                    dropDownSettings: {
                                        content: 'Find',
                                        iconCss: 'e-icons e-search',
                                        items: [
                                            { text: 'Find', iconCss: 'e-icons e-search' },
                                            { text: 'Replace', iconCss: 'e-icons e-replace' },
                                            { text: 'Select', iconCss: 'e-icons e-mouse-pointer' }
                                        ],
                                        select: function (args) { updateContent(args.item.text); }
                                    }
                                }]
                        }, {
                            items: [{
                                    type: 'SplitButton',
                                    allowedSizes: ej.ribbon.RibbonItemSize.Medium,
                                    displayOptions: ej.ribbon.DisplayMode.Classic,
                                    overflowPriority: ej.ribbon.RibbonOverflowPriority.Critical,
                                    ribbonTooltipSettings: { title: 'Find', content: 'overflowPriority: Critical' },
                                    splitButtonSettings: {
                                        iconCss: 'e-icons e-search',
                                        content: 'Find',
                                        items: [
                                            { text: 'Find', iconCss: 'e-icons e-search' },
                                            { text: 'Advanced Find', iconCss: 'e-icons e-search' },
                                            { text: 'Go to', iconCss: 'e-icons e-arrow-right' }
                                        ],
                                        select: function (args) { updateContent("Find -> " + args.item.text); },
                                        click: function () { updateContent("Find"); }
                                    }
                                }, {
                                    type: 'Button',
                                    allowedSizes: ej.ribbon.RibbonItemSize.Medium,
                                    displayOptions: ej.ribbon.DisplayMode.Classic,
                                    overflowPriority: ej.ribbon.RibbonOverflowPriority.Medium,
                                    ribbonTooltipSettings: { title: 'Replace', content: 'overflowPriority: Medium' },
                                    buttonSettings: {
                                        content: 'Replace',
                                        iconCss: 'e-icons e-replace',
                                        clicked: function () { updateContent("Replace"); }
                                    }
                                }, {
                                    type: 'SplitButton',
                                    allowedSizes: ej.ribbon.RibbonItemSize.Medium,
                                    displayOptions: ej.ribbon.DisplayMode.Classic,
                                    overflowPriority: ej.ribbon.RibbonOverflowPriority.Low,
                                    ribbonTooltipSettings: { title: 'Select', content: 'overflowPriority: Low' },
                                    splitButtonSettings: {
                                        iconCss: 'e-icons e-mouse-pointer',
                                        content: 'Select',
                                        items: [{ text: 'Select All' }, { text: 'Select Objects' }],
                                        select: function (args) { updateContent("Select -> " + args.item.text); },
                                        click: function () { updateContent("Select"); }
                                    }
                                }]
                        }]
                }, {
                    header: "Voice",
                    isCollapsible: false,
                    groupIconCss: 'e-icons e-microphone',
                    collections: [{
                            items: [{
                                    type: 'SplitButton',
                                    allowedSizes: ej.ribbon.RibbonItemSize.Large,
                                    overflowPriority: ej.ribbon.RibbonOverflowPriority.Medium,
                                    ribbonTooltipSettings: priorityTooltip('Dictate', 'Medium'),
                                    splitButtonSettings: {
                                        content: 'Dictate',
                                        iconCss: 'e-icons e-microphone',
                                        items: [{ text: 'Chinese' }, { text: 'English' }, { text: 'German' }, { text: 'French' }],
                                        select: function (args) { updateContent("Dictate -> " + args.item.text); },
                                        click: function () { updateContent("Dictate"); }
                                    }

                                }]
                        }]
                }, {
                    header: 'Proofing',
                    isCollapsible: false,
                    groupIconCss: 'e-icons e-edit',
                    enableGroupOverflow: false,
                    overflowHeader: 'Proofing',
                    collections: [{
                            items: [{
                                    type: 'Button',
                                    allowedSizes: ej.ribbon.RibbonItemSize.Large,
                                    overflowPriority: ej.ribbon.RibbonOverflowPriority.OverflowFirst,
                                    ribbonTooltipSettings: priorityTooltip('Editor', 'OverflowFirst'),
                                    buttonSettings: {
                                        content: 'Editor',
                                        iconCss: 'e-icons e-edit',
                                        clicked: function () { updateContent('Editor'); }
                                    }
                                }]
                        }]
                }, {
                    header: 'Add-ins',
                    isCollapsible: false,
                    groupIconCss: 'e-icons e-grid-view',
                    enableGroupOverflow: false,
                    overflowHeader: 'Add-ins',
                    collections: [{
                            items: [{
                                    type: 'DropDown',
                                    allowedSizes: ej.ribbon.RibbonItemSize.Large,
                                    overflowPriority: ej.ribbon.RibbonOverflowPriority.OverflowFirst,
                                    ribbonTooltipSettings: priorityTooltip('Add-ins', 'OverflowFirst'),
                                    dropDownSettings: {
                                        content: 'Add-ins',
                                        iconCss: 'e-icons e-grid-view',
                                        items: [{ text: 'Get Add-ins' }, { text: 'My Add-ins' }],
                                        select: function (args) { updateContent('Add-ins -> ' + args.item.text); }
                                    }
                                }]
                        }]
                }]
        }, {
            header: 'Insert',
            groups: [{
                    header: 'Tables',
                    isCollapsible: false,
                    collections: [{
                            items: [{
                                    type: 'DropDown',
                                    allowedSizes: ej.ribbon.RibbonItemSize.Large,
                                    overflowPriority: ej.ribbon.RibbonOverflowPriority.Critical,
                                    ribbonTooltipSettings: priorityTooltip('Table', 'Critical'),
                                    dropDownSettings: {
                                        content: 'Table',
                                        iconCss: 'e-icons e-table',
                                        items: [
                                            { text: 'Insert Table' }, { text: 'Draw Table' },
                                            { text: 'Convert Table' }, { text: 'Excel SpreadSheet' }
                                        ],
                                        select: function (args) { updateContent("Table -> " + args.item.text); }
                                    }
                                }]
                        }]
                }, {
                    id: 'illustration',
                    header: 'Illustrations',
                    showLauncherIcon: true,
                    orientation: 'Row',
                    enableGroupOverflow: true,
                    overflowHeader: 'Illustrations',
                    groupIconCss: 'e-icons e-image',
                    collections: [{
                            items: [{
                                    type: 'DropDown',
                                    id: 'pictureddl',
                                    overflowPriority: ej.ribbon.RibbonOverflowPriority.Critical,
                                    ribbonTooltipSettings: priorityTooltip('Pictures', 'Critical'),
                                    dropDownSettings: {
                                        content: 'Pictures',
                                        iconCss: 'e-icons e-image',
                                        target: '#pictureList'
                                    }
                                }, {
                                    type: 'DropDown',
                                    overflowPriority: ej.ribbon.RibbonOverflowPriority.High,
                                    ribbonTooltipSettings: priorityTooltip('Shapes', 'High'),
                                    dropDownSettings: {
                                        iconCss: 'e-icons e-shapes',
                                        content: 'Shapes',
                                        items: [{ text: 'Lines' }, { text: 'Rectangles' }, { text: 'Basic Arrows' }, { text: 'Basic Shapes' }, { text: 'FlowChart' }],
                                        select: function (args) { updateContent("Shapes -> " + args.item.text); }
                                    }
                                }, {
                                    type: 'Button',
                                    overflowPriority: ej.ribbon.RibbonOverflowPriority.High,
                                    ribbonTooltipSettings: priorityTooltip('3D Models', 'High'),
                                    buttonSettings: {
                                        content: '3D Models',
                                        iconCss: 'e-icons e-image',
                                        clicked: function () { updateContent("3D Models"); }
                                    }
                                }, {
                                    type: 'Button',
                                    overflowPriority: ej.ribbon.RibbonOverflowPriority.Medium,
                                    ribbonTooltipSettings: priorityTooltip('SmartArt', 'Medium'),
                                    buttonSettings: {
                                        content: 'SmartArt',
                                        iconCss: 'e-icons e-insert-hierarchy-charts',
                                        clicked: function () { updateContent("SmartArt"); }
                                    }
                                }, {
                                    type: 'Button',
                                    overflowPriority: ej.ribbon.RibbonOverflowPriority.Low,
                                    ribbonTooltipSettings: priorityTooltip('Chart', 'Low'),
                                    buttonSettings: {
                                        content: 'Chart',
                                        iconCss: 'e-icons e-chart',
                                        clicked: function () { updateContent("Chart"); }
                                    }
                                }, {
                                    type: 'Button',
                                    overflowPriority: ej.ribbon.RibbonOverflowPriority.OverflowFirst,
                                    ribbonTooltipSettings: priorityTooltip('Screenshot', 'OverflowFirst'),
                                    buttonSettings: {
                                        content: 'Screenshot',
                                        iconCss: 'e-icons e-full-screen',
                                        clicked: function () { updateContent("Screenshot"); }
                                    }
                                }]
                        }]
                }, {
                    id: 'header_footer',
                    header: 'Header & Footer',
                    showLauncherIcon: true,
                    orientation: 'Column',
                    groupIconCss: 'e-icons e-table',
                    collections: [{
                            items: [{
                                    type: 'DropDown',
                                    overflowPriority: ej.ribbon.RibbonOverflowPriority.High,
                                    ribbonTooltipSettings: priorityTooltip('Header', 'High'),
                                    dropDownSettings: {
                                        content: 'Header',
                                        iconCss: 'e-icons e-header',
                                        items: [{ text: 'Insert Header' }, { text: 'Edit Header' }, { text: 'Remove Header' }],
                                        select: function (args) { updateContent("Header -> " + args.item.text); }
                                    }
                                }, {
                                    type: 'DropDown',
                                    overflowPriority: ej.ribbon.RibbonOverflowPriority.Medium,
                                    ribbonTooltipSettings: priorityTooltip('Footer', 'Medium'),
                                    dropDownSettings: {
                                        content: 'Footer',
                                        iconCss: 'e-icons e-footer',
                                        items: [{ text: 'Insert Footer' }, { text: 'Edit Footer' }, { text: 'Remove Footer' }],
                                        select: function (args) { updateContent("Footer -> " + args.item.text); }
                                    }
                                }, {
                                    type: 'DropDown',
                                    overflowPriority: ej.ribbon.RibbonOverflowPriority.Critical,
                                    ribbonTooltipSettings: priorityTooltip('Page Number', 'Critical'),
                                    dropDownSettings: {
                                        content: 'Page Number',
                                        iconCss: 'e-icons e-page-numbering',
                                        items: [{ text: 'Insert Top of page' }, { text: 'Insert Bottom of page' }, { text: 'Format Page Number' }, { text: 'Remove Page Number' }],
                                        select: function (args) { updateContent("Page Number -> " + args.item.text); }
                                    }
                                }]
                        }]
                }, {
                    header: 'Comments',
                    isCollapsible: false,
                    collections: [{
                            items: [{
                                    type: 'Button',
                                    allowedSizes: ej.ribbon.RibbonItemSize.Large,
                                    overflowPriority: ej.ribbon.RibbonOverflowPriority.High,
                                    ribbonTooltipSettings: priorityTooltip('New Comment', 'High'),
                                    buttonSettings: {
                                        iconCss: 'e-icons e-comment-add',
                                        content: 'New Comment',
                                        clicked: function () { updateContent("New Comment"); }
                                    }
                                }]
                        }]
                }, {
                    header: 'Links',
                    groupIconCss: 'e-icons e-link',
                    isCollapsible: false,
                    collections: [{
                            items: [{
                                    type: 'DropDown',
                                    allowedSizes: ej.ribbon.RibbonItemSize.Large,
                                    overflowPriority: ej.ribbon.RibbonOverflowPriority.Low,
                                    ribbonTooltipSettings: priorityTooltip('Link', 'Low'),
                                    dropDownSettings: {
                                        content: 'Link',
                                        iconCss: 'e-icons e-link',
                                        items: [{ text: 'Insert Link', iconCss: 'e-icons e-link' },
                                            { text: 'Recent Links', iconCss: 'e-icons e-clock' },
                                            { text: 'Bookmarks', iconCss: 'e-icons e-bookmark' }],
                                        select: function (args) { updateContent("Link -> " + args.item.text); }
                                    }
                                }]
                        }]
                }]
        }, {
            header: 'View',
            groups: [{
                    header: 'Views',
                    orientation: 'Row',
                    groupIconCss: 'e-icons e-print',
                    collections: [{
                            items: [{
                                    type: 'Button',
                                    overflowPriority: ej.ribbon.RibbonOverflowPriority.Critical,
                                    ribbonTooltipSettings: priorityTooltip('Read Mode', 'Critical'),
                                    buttonSettings: {
                                        iconCss: 'e-icons e-reading-view',
                                        content: 'Read Mode',
                                        clicked: function () { updateContent("Read Mode"); }
                                    }
                                }, {
                                    type: 'Button',
                                    displayOptions: ej.ribbon.DisplayMode.Auto,
                                    overflowPriority: ej.ribbon.RibbonOverflowPriority.Critical,
                                    ribbonTooltipSettings: priorityTooltip('Print Layout', 'Critical'),
                                    buttonSettings: {
                                        iconCss: 'e-print e-icons',
                                        content: 'Print Layout',
                                        clicked: function () { updateContent("Print Layout"); }
                                    }
                                }, {
                                    type: 'Button',
                                    displayOptions: ej.ribbon.DisplayMode.Overflow,
                                    overflowPriority: ej.ribbon.RibbonOverflowPriority.OverflowFirst,
                                    ribbonTooltipSettings: priorityTooltip('Web Layout', 'OverflowFirst'),
                                    buttonSettings: {
                                        iconCss: 'e-icons e-web-layout',
                                        content: 'Web Layout',
                                        clicked: function () { updateContent("Web Layout"); }
                                    }
                                }]
                        }]
                }, {
                    header: 'Zoom',
                    orientation: 'Row',
                    groupIconCss: 'e-icons e-zoom-to-fit',
                    collections: [{
                            items: [{
                                    type: 'Button',
                                    overflowPriority: ej.ribbon.RibbonOverflowPriority.High,
                                    ribbonTooltipSettings: priorityTooltip('Zoom In', 'High'),
                                    buttonSettings: {
                                        iconCss: 'e-icons e-zoom-in',
                                        content: 'Zoom In',
                                        clicked: function () { updateContent("Zoom In"); }
                                    }
                                }, {
                                    type: 'Button',
                                    overflowPriority: ej.ribbon.RibbonOverflowPriority.High,
                                    ribbonTooltipSettings: priorityTooltip('Zoom Out', 'High'),
                                    buttonSettings: {
                                        iconCss: 'e-icons e-zoom-out',
                                        content: 'Zoom Out',
                                        clicked: function () { updateContent("Zoom Out"); }
                                    }
                                }]
                        }]
                }, {
                    header: 'Show',
                    isCollapsible: false,
                    collections: [{
                            items: [{
                                    type: 'CheckBox',
                                    overflowPriority: ej.ribbon.RibbonOverflowPriority.High,
                                    ribbonTooltipSettings: priorityTooltip('Ruler', 'High'),
                                    checkBoxSettings: {
                                        label: 'Ruler',
                                        checked: false,
                                        change: function () { updateContent("Ruler"); }
                                    }
                                }, {
                                    type: 'CheckBox',
                                    overflowPriority: ej.ribbon.RibbonOverflowPriority.Medium,
                                    ribbonTooltipSettings: priorityTooltip('Gridlines', 'Medium'),
                                    checkBoxSettings: {
                                        label: 'Gridlines',
                                        checked: false,
                                        change: function () { updateContent("Gridlines"); }
                                    }
                                }, {
                                    type: 'CheckBox',
                                    overflowPriority: ej.ribbon.RibbonOverflowPriority.Low,
                                    ribbonTooltipSettings: priorityTooltip('Navigation Pane', 'Low'),
                                    checkBoxSettings: {
                                        label: 'Navigation Pane',
                                        checked: true,
                                        change: function () { updateContent("Navigation Pane"); }
                                    }
                                }]
                        }]
                }, {
                    header: 'Dark Mode',
                    isCollapsible: false,
                    collections: [{
                            items: [{
                                    type: 'Button',
                                    allowedSizes: ej.ribbon.RibbonItemSize.Large,
                                    overflowPriority: ej.ribbon.RibbonOverflowPriority.OverflowFirst,
                                    ribbonTooltipSettings: priorityTooltip('Dark Mode', 'OverflowFirst'),
                                    buttonSettings: {
                                        iconCss: 'e-icons e-contrast',
                                        content: 'Dark Mode',
                                        clicked: function () { updateContent("Dark Mode"); }
                                    }
                                }]
                        }]
                }]
        }];

    var list = new ej.lists.ListView({
        showHeader: true,
        headerTitle: 'Insert Picture From',
        dataSource: ['This Device', 'Stock Images', 'Online Images'],
        select: function (args) { updateContent("Pictures -> " + args.text); }
    });
    list.appendTo('#pictureList');

    var menuItems = [
        { id: 'new', text: 'New', iconCss: 'e-icons e-file-new' },
        { id: 'open', text: 'Open', iconCss: 'e-icons e-folder-open' },
        { id: 'rename', text: 'Rename', iconCss: 'e-icons e-rename' },
        {
            id: 'save', 
            text: 'Save as',
            iconCss: 'e-icons e-save',
            items: [
                { text: 'Microsoft Word (.docx)', iconCss: 'e-icons e-export-word-1', id: 'word' },
                { text: 'Microsoft Word 97-2003(.doc)', iconCss: 'e-icons e-export-word-1', id: 'word97' },
                { text: 'Download as PDF', iconCss: 'e-icons e-export-pdf', id: 'pdf' }
            ]
        }
    ];

    var files = ({
        menuItems: menuItems,
        visible: true,
        select: function (args) {
            if (args.item.id === "word" || args.item.id === "word97" || args.item.id === "pdf") {
                updateContent("File -> Save as -> " + args.item.text);
            } else {
                updateContent("File -> " + args.item.text);
            }
        }
    });

    var container = document.getElementById('ribbonContainer');
    var slider = new ej.inputs.Slider({
        min: 350,
        max: container.offsetWidth,
        value: container.offsetWidth,
        change: onChange
    });
    slider.appendTo('#ribbonSlider');

    var ribbon = new ej.ribbon.Ribbon({
        activeLayout: 'Simplified',
        tabs: tabs,
        cssClass: 'ribbon-overflow-priority',
        fileMenu: files,
        launcherIconClick: function (args) {
            if (args.groupId == "clipboard") {
                updateContent("Clipboard Launcher Icon");
            }
            else if (args.groupId == "header_footer") {
                updateContent("Header & Footer Launcher Icon");
            }
            else if (args.groupId == "illustration") {
                updateContent("Illustration Launcher Icon");
            }
        }
    });
    ribbon.appendTo("#ribbon");

    var toast = new ej.notifications.Toast({
        target: '#ribbonPlaceHolder',
        cssClass: 'e-toast-info',
        height: 25,
        width: 'auto',
        timeOut: 2000,
        newestOnTop: true,
        animation: { show: { effect: 'FadeIn' }, hide: { effect: 'FadeOut' } },
        position: { X: "Right" },
        showCloseButton: true
    });
    toast.appendTo('#toast');

    function onChange(args) {
        container.style.width = args.value + 'px';
        ribbon.refreshLayout();
    }

    window.addEventListener("resize", function () {
        container.style.width = '100%';
        slider.max = container.offsetWidth;
        slider.value = container.offsetWidth;
        ribbon.refreshLayout();
    });

    function updateContent(args) {
        toast.show({ content: "Last clicked item is " + args });
    }

    var commentsButton = document.querySelector('.header-icon-button');
    var shareButton = document.querySelector('.share-button');
    var profileButton = document.querySelector('.profile-button');

    if (commentsButton) { commentsButton.addEventListener('click', function () { updateContent('Comments'); }); }
    if (shareButton) { shareButton.addEventListener('click', function () { updateContent('Share'); }); }
    if (profileButton) { profileButton.addEventListener('click', function () { updateContent('Account'); }); }

    var isPasteDisabled = true;
    function enablePaste() {
        if (!isPasteDisabled) { return; }
        ribbon.enableItem('pastebtn');
        isPasteDisabled = false;
    }
};
