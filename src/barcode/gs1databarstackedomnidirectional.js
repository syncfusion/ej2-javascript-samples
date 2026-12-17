/* tslint:disable */
this.default = function() {
    var invalidMessage_gs1databarstackedomnidirectional = document.getElementById('invalid-message-gs1databarstackedomnidirectional'),
        symbolInfo_gs1databarstackedomnidirectional = document.getElementById('symbol-info-gs1databarstackedomnidirectional'),
        center_gs1databarstackedomnidirectional = document.querySelector('#barcode_gs1databarstackedomnidirectional').parentElement;

    function showInvalid_gs1databarstackedomnidirectional(args_gs1databarstackedomnidirectional) {
        invalidMessage_gs1databarstackedomnidirectional.textContent = args_gs1databarstackedomnidirectional.message;
        invalidMessage_gs1databarstackedomnidirectional.classList.add('visible');
        symbolInfo_gs1databarstackedomnidirectional.textContent = '';
    }
    var barcode_gs1databarstackedomnidirectional = new ej.barcodegenerator.BarcodeGenerator({
        mode: 'SVG',
        value: '12345678901231',
        displayText: {
            text: 'Compact Retail Scanning',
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
        type: 'GS1DataBarStackedOmnidirectional',
        invalid: showInvalid_gs1databarstackedomnidirectional
    });
    barcode_gs1databarstackedomnidirectional.appendTo('#barcode_gs1databarstackedomnidirectional');

    function syncSymbolInfo_gs1databarstackedomnidirectional() {
        invalidMessage_gs1databarstackedomnidirectional.textContent = '';
        invalidMessage_gs1databarstackedomnidirectional.classList.remove('visible');
        symbolInfo_gs1databarstackedomnidirectional.textContent = '';
    }
    var barcodeValue_gs1databarstackedomnidirectional = new ej.inputs.TextBox({
        value: "12345678901231",
        change: function(args_gs1databarstackedomnidirectional) {
            barcode_gs1databarstackedomnidirectional.value = args_gs1databarstackedomnidirectional.value.toString();
            syncSymbolInfo_gs1databarstackedomnidirectional();
        }
    });
    barcodeValue_gs1databarstackedomnidirectional.appendTo('#barcodeValue_gs1databarstackedomnidirectional');
    document.getElementById('barcodeValue_gs1databarstackedomnidirectional').addEventListener('keydown', function(event_gs1databarstackedomnidirectional) {
        if (event_gs1databarstackedomnidirectional.key === 'Enter') {
            event_gs1databarstackedomnidirectional.preventDefault();
        }
    });
    var barcodeWidth_gs1databarstackedomnidirectional = new ej.inputs.NumericTextBox({
        format: '###',
        value: 300,
        step: 2,
        min: 120,
        max: 900,
        change: function(args_gs1databarstackedomnidirectional) {
            if (args_gs1databarstackedomnidirectional.value > 0) {
                center_gs1databarstackedomnidirectional.style.width = args_gs1databarstackedomnidirectional.value + 'px';
                barcode_gs1databarstackedomnidirectional.width = args_gs1databarstackedomnidirectional.value + 'px';
            }
        }
    });
    barcodeWidth_gs1databarstackedomnidirectional.appendTo('#width_gs1databarstackedomnidirectional');
    var barcodeHeight_gs1databarstackedomnidirectional = new ej.inputs.NumericTextBox({
        format: '###',
        value: 250,
        step: 2,
        min: 100,
        max: 600,
        change: function(args_gs1databarstackedomnidirectional) {
            if (args_gs1databarstackedomnidirectional.value > 0) {
                center_gs1databarstackedomnidirectional.style.height = args_gs1databarstackedomnidirectional.value + 'px';
                barcode_gs1databarstackedomnidirectional.height = args_gs1databarstackedomnidirectional.value + 'px';
            }
        }
    });
    barcodeHeight_gs1databarstackedomnidirectional.appendTo('#height_gs1databarstackedomnidirectional');
    var displayText_gs1databarstackedomnidirectional = new ej.inputs.TextBox({
        value: 'Compact Retail Scanning',
        change: function(args_gs1databarstackedomnidirectional) {
            barcode_gs1databarstackedomnidirectional.displayText.text = args_gs1databarstackedomnidirectional.value.toString();
        }
    });
    displayText_gs1databarstackedomnidirectional.appendTo('#displayText_gs1databarstackedomnidirectional');
    var textVisibility_gs1databarstackedomnidirectional = new ej.buttons.CheckBox({
        checked: true,
        change: function(args_gs1databarstackedomnidirectional) {
            barcode_gs1databarstackedomnidirectional.displayText.visibility = args_gs1databarstackedomnidirectional.checked;
        }
    });
    textVisibility_gs1databarstackedomnidirectional.appendTo('#textVisibility_gs1databarstackedomnidirectional');
    var svgMode_gs1databarstackedomnidirectional = new ej.buttons.CheckBox({
        checked: true,
        change: function(args_gs1databarstackedomnidirectional) {
            barcode_gs1databarstackedomnidirectional.mode = args_gs1databarstackedomnidirectional.checked ? 'SVG' : 'Canvas';
        }
    });
    svgMode_gs1databarstackedomnidirectional.appendTo('#svgMode_gs1databarstackedomnidirectional');
    var bgColor_gs1databarstackedomnidirectional = new ej.inputs.ColorPicker({
        value: '#ffffff',
        change: function(args_gs1databarstackedomnidirectional) {
            barcode_gs1databarstackedomnidirectional.backgroundColor = args_gs1databarstackedomnidirectional.currentValue.hex;
        }
    });
    bgColor_gs1databarstackedomnidirectional.appendTo('#bgColor_gs1databarstackedomnidirectional');
    var foreColor_gs1databarstackedomnidirectional = new ej.inputs.ColorPicker({
        value: '#000000',
        change: function(args_gs1databarstackedomnidirectional) {
            barcode_gs1databarstackedomnidirectional.foreColor = args_gs1databarstackedomnidirectional.currentValue.hex;
        }
    });
    foreColor_gs1databarstackedomnidirectional.appendTo('#foreColor_gs1databarstackedomnidirectional');
    var marginLeft_gs1databarstackedomnidirectional = new ej.inputs.NumericTextBox({
        value: 10,
        step: 1,
        min: 0,
        max: 40,
        format: '###',
        change: function(args_gs1databarstackedomnidirectional) {
            barcode_gs1databarstackedomnidirectional.margin.left = args_gs1databarstackedomnidirectional.value;
        }
    });
    marginLeft_gs1databarstackedomnidirectional.appendTo('#marginLeft_gs1databarstackedomnidirectional');
    var marginRight_gs1databarstackedomnidirectional = new ej.inputs.NumericTextBox({
        value: 10,
        step: 1,
        min: 0,
        max: 40,
        format: '###',
        change: function(args_gs1databarstackedomnidirectional) {
            barcode_gs1databarstackedomnidirectional.margin.right = args_gs1databarstackedomnidirectional.value;
        }
    });
    marginRight_gs1databarstackedomnidirectional.appendTo('#marginRight_gs1databarstackedomnidirectional');
    var marginTop_gs1databarstackedomnidirectional = new ej.inputs.NumericTextBox({
        value: 10,
        step: 1,
        min: 0,
        max: 40,
        format: '###',
        change: function(args_gs1databarstackedomnidirectional) {
            barcode_gs1databarstackedomnidirectional.margin.top = args_gs1databarstackedomnidirectional.value;
        }
    });
    marginTop_gs1databarstackedomnidirectional.appendTo('#marginTop_gs1databarstackedomnidirectional');
    var marginBottom_gs1databarstackedomnidirectional = new ej.inputs.NumericTextBox({
        value: 10,
        step: 1,
        min: 0,
        max: 40,
        format: '###',
        change: function(args_gs1databarstackedomnidirectional) {
            barcode_gs1databarstackedomnidirectional.margin.bottom = args_gs1databarstackedomnidirectional.value;
        }
    });
    marginBottom_gs1databarstackedomnidirectional.appendTo('#marginBottom_gs1databarstackedomnidirectional');

    var downloadButton_gs1databarstackedomnidirectional = new ej.buttons.Button({});
    downloadButton_gs1databarstackedomnidirectional.appendTo('#downloadBtn_gs1databarstackedomnidirectional');
    document.getElementById('downloadBtn_gs1databarstackedomnidirectional').onclick = function() {
        barcode_gs1databarstackedomnidirectional.exportImage('GS1DataBarStackedOmnidirectional', 'PNG');
    };
};
