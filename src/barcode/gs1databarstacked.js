/* tslint:disable */
this.default = function() {
    var invalidMessage_gs1databarstacked = document.getElementById('invalid-message-gs1databarstacked'),
        symbolInfo_gs1databarstacked = document.getElementById('symbol-info-gs1databarstacked'),
        center_gs1databarstacked = document.querySelector('#barcode_gs1databarstacked').parentElement;

    function showInvalid_gs1databarstacked(args_gs1databarstacked) {
        invalidMessage_gs1databarstacked.textContent = args_gs1databarstacked.message;
        invalidMessage_gs1databarstacked.classList.add('visible');
        symbolInfo_gs1databarstacked.textContent = '';
    }
    var barcode_gs1databarstacked = new ej.barcodegenerator.BarcodeGenerator({
        mode: 'SVG',
        value: '12345678901231',
        displayText: {
            text: 'Compact Product Labeling',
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
        type: 'GS1DataBarStacked',
        invalid: showInvalid_gs1databarstacked
    });
    barcode_gs1databarstacked.appendTo('#barcode_gs1databarstacked');

    function syncSymbolInfo_gs1databarstacked() {
        invalidMessage_gs1databarstacked.textContent = '';
        invalidMessage_gs1databarstacked.classList.remove('visible');
        symbolInfo_gs1databarstacked.textContent = '';
    }
    var barcodeValue_gs1databarstacked = new ej.inputs.TextBox({
        value: "12345678901231",
        change: function(args_gs1databarstacked) {
            barcode_gs1databarstacked.value = args_gs1databarstacked.value.toString();
            syncSymbolInfo_gs1databarstacked();
        }
    });
    barcodeValue_gs1databarstacked.appendTo('#barcodeValue_gs1databarstacked');
    document.getElementById('barcodeValue_gs1databarstacked').addEventListener('keydown', function(event_gs1databarstacked) {
        if (event_gs1databarstacked.key === 'Enter') {
            event_gs1databarstacked.preventDefault();
        }
    });
    var barcodeWidth_gs1databarstacked = new ej.inputs.NumericTextBox({
        format: '###',
        value: 300,
        step: 2,
        min: 120,
        max: 900,
        change: function(args_gs1databarstacked) {
            if (args_gs1databarstacked.value > 0) {
                center_gs1databarstacked.style.width = args_gs1databarstacked.value + 'px';
                barcode_gs1databarstacked.width = args_gs1databarstacked.value + 'px';
            }
        }
    });
    barcodeWidth_gs1databarstacked.appendTo('#width_gs1databarstacked');
    var barcodeHeight_gs1databarstacked = new ej.inputs.NumericTextBox({
        format: '###',
        value: 250,
        step: 2,
        min: 100,
        max: 600,
        change: function(args_gs1databarstacked) {
            if (args_gs1databarstacked.value > 0) {
                center_gs1databarstacked.style.height = args_gs1databarstacked.value + 'px';
                barcode_gs1databarstacked.height = args_gs1databarstacked.value + 'px';
            }
        }
    });
    barcodeHeight_gs1databarstacked.appendTo('#height_gs1databarstacked');
    var displayText_gs1databarstacked = new ej.inputs.TextBox({
        value: 'Compact Product Labeling',
        change: function(args_gs1databarstacked) {
            barcode_gs1databarstacked.displayText.text = args_gs1databarstacked.value.toString();
        }
    });
    displayText_gs1databarstacked.appendTo('#displayText_gs1databarstacked');
    var textVisibility_gs1databarstacked = new ej.buttons.CheckBox({
        checked: true,
        change: function(args_gs1databarstacked) {
            barcode_gs1databarstacked.displayText.visibility = args_gs1databarstacked.checked;
        }
    });
    textVisibility_gs1databarstacked.appendTo('#textVisibility_gs1databarstacked');
    var svgMode_gs1databarstacked = new ej.buttons.CheckBox({
        checked: true,
        change: function(args_gs1databarstacked) {
            barcode_gs1databarstacked.mode = args_gs1databarstacked.checked ? 'SVG' : 'Canvas';
        }
    });
    svgMode_gs1databarstacked.appendTo('#svgMode_gs1databarstacked');
    var bgColor_gs1databarstacked = new ej.inputs.ColorPicker({
        value: '#ffffff',
        change: function(args_gs1databarstacked) {
            barcode_gs1databarstacked.backgroundColor = args_gs1databarstacked.currentValue.hex;
        }
    });
    bgColor_gs1databarstacked.appendTo('#bgColor_gs1databarstacked');
    var foreColor_gs1databarstacked = new ej.inputs.ColorPicker({
        value: '#000000',
        change: function(args_gs1databarstacked) {
            barcode_gs1databarstacked.foreColor = args_gs1databarstacked.currentValue.hex;
        }
    });
    foreColor_gs1databarstacked.appendTo('#foreColor_gs1databarstacked');
    var marginLeft_gs1databarstacked = new ej.inputs.NumericTextBox({
        value: 10,
        step: 1,
        min: 0,
        max: 40,
        format: '###',
        change: function(args_gs1databarstacked) {
            barcode_gs1databarstacked.margin.left = args_gs1databarstacked.value;
        }
    });
    marginLeft_gs1databarstacked.appendTo('#marginLeft_gs1databarstacked');
    var marginRight_gs1databarstacked = new ej.inputs.NumericTextBox({
        value: 10,
        step: 1,
        min: 0,
        max: 40,
        format: '###',
        change: function(args_gs1databarstacked) {
            barcode_gs1databarstacked.margin.right = args_gs1databarstacked.value;
        }
    });
    marginRight_gs1databarstacked.appendTo('#marginRight_gs1databarstacked');
    var marginTop_gs1databarstacked = new ej.inputs.NumericTextBox({
        value: 10,
        step: 1,
        min: 0,
        max: 40,
        format: '###',
        change: function(args_gs1databarstacked) {
            barcode_gs1databarstacked.margin.top = args_gs1databarstacked.value;
        }
    });
    marginTop_gs1databarstacked.appendTo('#marginTop_gs1databarstacked');
    var marginBottom_gs1databarstacked = new ej.inputs.NumericTextBox({
        value: 10,
        step: 1,
        min: 0,
        max: 40,
        format: '###',
        change: function(args_gs1databarstacked) {
            barcode_gs1databarstacked.margin.bottom = args_gs1databarstacked.value;
        }
    });
    marginBottom_gs1databarstacked.appendTo('#marginBottom_gs1databarstacked');

    var downloadButton_gs1databarstacked = new ej.buttons.Button({});
    downloadButton_gs1databarstacked.appendTo('#downloadBtn_gs1databarstacked');
    document.getElementById('downloadBtn_gs1databarstacked').onclick = function() {
        barcode_gs1databarstacked.exportImage('GS1DataBarStacked', 'PNG');
    };
};
