/* tslint:disable */
this.default = function() {
    var invalidMessage_aztec = document.getElementById('invalid-message-aztec'),
        symbolInfo_aztec = document.getElementById('symbol-info-aztec');

    function showInvalid_aztec(args_aztec) {
        invalidMessage_aztec.textContent = args_aztec.message;
        invalidMessage_aztec.classList.add('visible');
        symbolInfo_aztec.textContent = '';
    }
    var barcode_aztec = new ej.barcodegenerator.AztecGenerator({
        mode: 'SVG',
        value: 'TKT-7842|2026-07-18|GA-042|ADMIT-1',
        displayText: {
            text: 'Summer Fest | GA 42',
            visibility: true
        },
        width: '300px',
        height: '250px',
        margin: {
            left: 10,
            right: 10,
            top: 10,
            bottom: 10
        },
        backgroundColor: '#ffffff',
        foreColor: '#000000',
        symbolForm: 'Auto',
        layers: 0,
        errorCorrectionPercentage: 23,
        invalid: showInvalid_aztec
    });
    barcode_aztec.appendTo('#barcode_aztec');

    function syncSymbolInfo_aztec() {
        invalidMessage_aztec.textContent = '';
        invalidMessage_aztec.classList.remove('visible');
        symbolInfo_aztec.textContent = '';
    }
    var barcodeValue_aztec = new ej.inputs.TextBox({
        value: "TKT-7842|2026-07-18|GA-042|ADMIT-1",
        change: function(args_aztec) {
            syncSymbolInfo_aztec();
            barcode_aztec.value = args_aztec.value.toString();
        }
    });
    barcodeValue_aztec.appendTo('#barcodeValue_aztec');
    document.getElementById('barcodeValue_aztec').addEventListener('keydown', function(event_aztec) {
        if (event_aztec.key === 'Enter') {
            event_aztec.preventDefault();
        }
    });
    var barcodeWidth_aztec = new ej.inputs.NumericTextBox({
        format: '###',
        value: 300,
        step: 2,
        min: 120,
        max: 900,
        change: function(args_aztec) {
            syncSymbolInfo_aztec();
            if (args_aztec.value > 0) {
                barcode_aztec.width = args_aztec.value + 'px';
            }
        }
    });
    barcodeWidth_aztec.appendTo('#width_aztec');
    var barcodeHeight_aztec = new ej.inputs.NumericTextBox({
        format: '###',
        value: 250,
        step: 2,
        min: 100,
        max: 600,
        change: function(args_aztec) {
            syncSymbolInfo_aztec();
            if (args_aztec.value > 0) {
                barcode_aztec.height = args_aztec.value + 'px';
            }
        }
    });
    barcodeHeight_aztec.appendTo('#height_aztec');
    var displayText_aztec = new ej.inputs.TextBox({
        value: 'Summer Fest | GA 42',
        change: function(args_aztec) {
            syncSymbolInfo_aztec();
            barcode_aztec.displayText.text = args_aztec.value.toString();
        }
    });
    displayText_aztec.appendTo('#displayText_aztec');
    var textVisibility_aztec = new ej.buttons.CheckBox({
        checked: true,
        change: function(args_aztec) {
            syncSymbolInfo_aztec();
            barcode_aztec.displayText.visibility = args_aztec.checked;
        }
    });
    textVisibility_aztec.appendTo('#textVisibility_aztec');
    var svgMode_aztec = new ej.buttons.CheckBox({
        checked: true,
        change: function(args_aztec) {
            syncSymbolInfo_aztec();
            barcode_aztec.mode = args_aztec.checked ? 'SVG' : 'Canvas';
        }
    });
    svgMode_aztec.appendTo('#svgMode_aztec');
    var bgColor_aztec = new ej.inputs.ColorPicker({
        value: '#ffffff',
        change: function(args_aztec) {
            syncSymbolInfo_aztec();
            barcode_aztec.backgroundColor = args_aztec.currentValue.hex;
        }
    });
    bgColor_aztec.appendTo('#bgColor_aztec');
    var foreColor_aztec = new ej.inputs.ColorPicker({
        value: '#000000',
        change: function(args_aztec) {
            syncSymbolInfo_aztec();
            barcode_aztec.foreColor = args_aztec.currentValue.hex;
        }
    });
    foreColor_aztec.appendTo('#foreColor_aztec');
    var marginLeft_aztec = new ej.inputs.NumericTextBox({
        value: 10,
        step: 1,
        min: 0,
        max: 40,
        format: '###',
        change: function(args_aztec) {
            syncSymbolInfo_aztec();
            barcode_aztec.margin.left = args_aztec.value;
        }
    });
    marginLeft_aztec.appendTo('#marginLeft_aztec');
    var marginRight_aztec = new ej.inputs.NumericTextBox({
        value: 10,
        step: 1,
        min: 0,
        max: 40,
        format: '###',
        change: function(args_aztec) {
            syncSymbolInfo_aztec();
            barcode_aztec.margin.right = args_aztec.value;
        }
    });
    marginRight_aztec.appendTo('#marginRight_aztec');
    var marginTop_aztec = new ej.inputs.NumericTextBox({
        value: 10,
        step: 1,
        min: 0,
        max: 40,
        format: '###',
        change: function(args_aztec) {
            syncSymbolInfo_aztec();
            barcode_aztec.margin.top = args_aztec.value;
        }
    });
    marginTop_aztec.appendTo('#marginTop_aztec');
    var marginBottom_aztec = new ej.inputs.NumericTextBox({
        value: 10,
        step: 1,
        min: 0,
        max: 40,
        format: '###',
        change: function(args_aztec) {
            syncSymbolInfo_aztec();
            barcode_aztec.margin.bottom = args_aztec.value;
        }
    });
    marginBottom_aztec.appendTo('#marginBottom_aztec');
    var layers_aztec = new ej.inputs.NumericTextBox({
        format: '###',
        value: 0,
        step: 1,
        min: 0,
        max: 32,
        change: function(args_aztec) {
            syncSymbolInfo_aztec();
            if (args_aztec.value !== null && args_aztec.value !== undefined) {
                barcode_aztec.layers = args_aztec.value;
            }
        }
    });
    var symbolForm_aztec = new ej.dropdowns.DropDownList({
        dataSource: ['Auto', 'Compact', 'Full'].map(function(value) {
            return { value: value, text: value };
        }),
        fields: { text: 'text', value: 'value' },
        value: 'Auto',
        change: function(args_aztec) {
            syncSymbolInfo_aztec();
            if (args_aztec.value !== null) {
                barcode_aztec.symbolForm = args_aztec.value;
                layers_aztec.max = args_aztec.value === 'Compact' ? 4 : 32;
                if (layers_aztec.value > layers_aztec.max) {
                    layers_aztec.value = layers_aztec.max;
                }
            }
        }
    });
    symbolForm_aztec.appendTo('#symbolForm_aztec');
    layers_aztec.appendTo('#layers_aztec');
    var errorCorrection_aztec = new ej.inputs.NumericTextBox({
        format: '###',
        value: 23,
        step: 1,
        min: 5,
        max: 95,
        change: function(args_aztec) {
            syncSymbolInfo_aztec();
            if (args_aztec.value !== null && args_aztec.value !== undefined) {
                barcode_aztec.errorCorrectionPercentage = args_aztec.value;
            }
        }
    });
    errorCorrection_aztec.appendTo('#errorCorrection_aztec');

    var downloadButton_aztec = new ej.buttons.Button({});
    downloadButton_aztec.appendTo('#downloadBtn_aztec');
    document.getElementById('downloadBtn_aztec').onclick = function() {
        barcode_aztec.exportImage('Aztec', 'PNG');
    };
};
