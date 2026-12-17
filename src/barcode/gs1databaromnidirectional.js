/* tslint:disable */
this.default = function() {
    var invalidMessage_gs1databaromnidirectional = document.getElementById('invalid-message-gs1databaromnidirectional'),
        symbolInfo_gs1databaromnidirectional = document.getElementById('symbol-info-gs1databaromnidirectional'),
        center_gs1databaromnidirectional = document.querySelector('#barcode_gs1databaromnidirectional').parentElement;

    function showInvalid_gs1databaromnidirectional(args_gs1databaromnidirectional) {
        invalidMessage_gs1databaromnidirectional.textContent = args_gs1databaromnidirectional.message;
        invalidMessage_gs1databaromnidirectional.classList.add('visible');
        symbolInfo_gs1databaromnidirectional.textContent = '';
    }
    var barcode_gs1databaromnidirectional = new ej.barcodegenerator.BarcodeGenerator({
        mode: 'SVG',
        value: '12345678901231',
        displayText: {
            text: 'Retail Checkout Scanning',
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
        type: 'GS1DataBarOmnidirectional',
        invalid: showInvalid_gs1databaromnidirectional
    });
    barcode_gs1databaromnidirectional.appendTo('#barcode_gs1databaromnidirectional');

    function syncSymbolInfo_gs1databaromnidirectional() {
        invalidMessage_gs1databaromnidirectional.textContent = '';
        invalidMessage_gs1databaromnidirectional.classList.remove('visible');
        symbolInfo_gs1databaromnidirectional.textContent = '';
    }
    var barcodeValue_gs1databaromnidirectional = new ej.inputs.TextBox({
        value: "12345678901231",
        change: function(args_gs1databaromnidirectional) {
            barcode_gs1databaromnidirectional.value = args_gs1databaromnidirectional.value.toString();
            syncSymbolInfo_gs1databaromnidirectional();
        }
    });
    barcodeValue_gs1databaromnidirectional.appendTo('#barcodeValue_gs1databaromnidirectional');
    document.getElementById('barcodeValue_gs1databaromnidirectional').addEventListener('keydown', function(event_gs1databaromnidirectional) {
        if (event_gs1databaromnidirectional.key === 'Enter') {
            event_gs1databaromnidirectional.preventDefault();
        }
    });
    var barcodeWidth_gs1databaromnidirectional = new ej.inputs.NumericTextBox({
        format: '###',
        value: 300,
        step: 2,
        min: 120,
        max: 900,
        change: function(args_gs1databaromnidirectional) {
            if (args_gs1databaromnidirectional.value > 0) {
                center_gs1databaromnidirectional.style.width = args_gs1databaromnidirectional.value + 'px';
                barcode_gs1databaromnidirectional.width = args_gs1databaromnidirectional.value + 'px';
            }
        }
    });
    barcodeWidth_gs1databaromnidirectional.appendTo('#width_gs1databaromnidirectional');
    var barcodeHeight_gs1databaromnidirectional = new ej.inputs.NumericTextBox({
        format: '###',
        value: 250,
        step: 2,
        min: 100,
        max: 600,
        change: function(args_gs1databaromnidirectional) {
            if (args_gs1databaromnidirectional.value > 0) {
                center_gs1databaromnidirectional.style.height = args_gs1databaromnidirectional.value + 'px';
                barcode_gs1databaromnidirectional.height = args_gs1databaromnidirectional.value + 'px';
            }
        }
    });
    barcodeHeight_gs1databaromnidirectional.appendTo('#height_gs1databaromnidirectional');
    var displayText_gs1databaromnidirectional = new ej.inputs.TextBox({
        value: 'Retail Checkout Scanning',
        change: function(args_gs1databaromnidirectional) {
            barcode_gs1databaromnidirectional.displayText.text = args_gs1databaromnidirectional.value.toString();
        }
    });
    displayText_gs1databaromnidirectional.appendTo('#displayText_gs1databaromnidirectional');
    var textVisibility_gs1databaromnidirectional = new ej.buttons.CheckBox({
        checked: true,
        change: function(args_gs1databaromnidirectional) {
            barcode_gs1databaromnidirectional.displayText.visibility = args_gs1databaromnidirectional.checked;
        }
    });
    textVisibility_gs1databaromnidirectional.appendTo('#textVisibility_gs1databaromnidirectional');
    var svgMode_gs1databaromnidirectional = new ej.buttons.CheckBox({
        checked: true,
        change: function(args_gs1databaromnidirectional) {
            barcode_gs1databaromnidirectional.mode = args_gs1databaromnidirectional.checked ? 'SVG' : 'Canvas';
        }
    });
    svgMode_gs1databaromnidirectional.appendTo('#svgMode_gs1databaromnidirectional');
    var bgColor_gs1databaromnidirectional = new ej.inputs.ColorPicker({
        value: '#ffffff',
        change: function(args_gs1databaromnidirectional) {
            barcode_gs1databaromnidirectional.backgroundColor = args_gs1databaromnidirectional.currentValue.hex;
        }
    });
    bgColor_gs1databaromnidirectional.appendTo('#bgColor_gs1databaromnidirectional');
    var foreColor_gs1databaromnidirectional = new ej.inputs.ColorPicker({
        value: '#000000',
        change: function(args_gs1databaromnidirectional) {
            barcode_gs1databaromnidirectional.foreColor = args_gs1databaromnidirectional.currentValue.hex;
        }
    });
    foreColor_gs1databaromnidirectional.appendTo('#foreColor_gs1databaromnidirectional');
    var marginLeft_gs1databaromnidirectional = new ej.inputs.NumericTextBox({
        value: 10,
        step: 1,
        min: 0,
        max: 40,
        format: '###',
        change: function(args_gs1databaromnidirectional) {
            barcode_gs1databaromnidirectional.margin.left = args_gs1databaromnidirectional.value;
        }
    });
    marginLeft_gs1databaromnidirectional.appendTo('#marginLeft_gs1databaromnidirectional');
    var marginRight_gs1databaromnidirectional = new ej.inputs.NumericTextBox({
        value: 10,
        step: 1,
        min: 0,
        max: 40,
        format: '###',
        change: function(args_gs1databaromnidirectional) {
            barcode_gs1databaromnidirectional.margin.right = args_gs1databaromnidirectional.value;
        }
    });
    marginRight_gs1databaromnidirectional.appendTo('#marginRight_gs1databaromnidirectional');
    var marginTop_gs1databaromnidirectional = new ej.inputs.NumericTextBox({
        value: 10,
        step: 1,
        min: 0,
        max: 40,
        format: '###',
        change: function(args_gs1databaromnidirectional) {
            barcode_gs1databaromnidirectional.margin.top = args_gs1databaromnidirectional.value;
        }
    });
    marginTop_gs1databaromnidirectional.appendTo('#marginTop_gs1databaromnidirectional');
    var marginBottom_gs1databaromnidirectional = new ej.inputs.NumericTextBox({
        value: 10,
        step: 1,
        min: 0,
        max: 40,
        format: '###',
        change: function(args_gs1databaromnidirectional) {
            barcode_gs1databaromnidirectional.margin.bottom = args_gs1databaromnidirectional.value;
        }
    });
    marginBottom_gs1databaromnidirectional.appendTo('#marginBottom_gs1databaromnidirectional');

    var downloadButton_gs1databaromnidirectional = new ej.buttons.Button({});
    downloadButton_gs1databaromnidirectional.appendTo('#downloadBtn_gs1databaromnidirectional');
    document.getElementById('downloadBtn_gs1databaromnidirectional').onclick = function() {
        barcode_gs1databaromnidirectional.exportImage('GS1DataBarOmnidirectional', 'PNG');
    };
};
