/* tslint:disable */
this.default = function() {
    var invalidMessage_gs1code128 = document.getElementById('invalid-message-gs1code128'),
        symbolInfo_gs1code128 = document.getElementById('symbol-info-gs1code128'),
        center_gs1code128 = document.querySelector('#barcode_gs1code128').parentElement;

    function showInvalid_gs1code128(args_gs1code128) {
        invalidMessage_gs1code128.textContent = args_gs1code128.message;
        invalidMessage_gs1code128.classList.add('visible');
        symbolInfo_gs1code128.textContent = '';
    }
    var barcode_gs1code128 = new ej.barcodegenerator.BarcodeGenerator({
        mode: 'SVG',
        value: '(01)09506000134352(17)261231(10)ABC123',
        displayText: {
            text: 'Product Traceability',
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
        type: 'GS1Code128',
        invalid: showInvalid_gs1code128
    });
    barcode_gs1code128.appendTo('#barcode_gs1code128');

    function syncSymbolInfo_gs1code128() {
        invalidMessage_gs1code128.textContent = '';
        invalidMessage_gs1code128.classList.remove('visible');
        symbolInfo_gs1code128.textContent = '';
    }
    var barcodeValue_gs1code128 = new ej.inputs.TextBox({
        value: "(01)09506000134352(17)261231(10)ABC123",
        change: function(args_gs1code128) {
            barcode_gs1code128.value = args_gs1code128.value.toString();
            syncSymbolInfo_gs1code128();
        }
    });
    barcodeValue_gs1code128.appendTo('#barcodeValue_gs1code128');
    document.getElementById('barcodeValue_gs1code128').addEventListener('keydown', function(event_gs1code128) {
        if (event_gs1code128.key === 'Enter') {
            event_gs1code128.preventDefault();
        }
    });
    var barcodeWidth_gs1code128 = new ej.inputs.NumericTextBox({
        format: '###',
        value: 300,
        step: 2,
        min: 120,
        max: 900,
        change: function(args_gs1code128) {
            if (args_gs1code128.value > 0) {
                center_gs1code128.style.width = args_gs1code128.value + 'px';
                barcode_gs1code128.width = args_gs1code128.value + 'px';
            }
        }
    });
    barcodeWidth_gs1code128.appendTo('#width_gs1code128');
    var barcodeHeight_gs1code128 = new ej.inputs.NumericTextBox({
        format: '###',
        value: 250,
        step: 2,
        min: 100,
        max: 600,
        change: function(args_gs1code128) {
            if (args_gs1code128.value > 0) {
                center_gs1code128.style.height = args_gs1code128.value + 'px';
                barcode_gs1code128.height = args_gs1code128.value + 'px';
            }
        }
    });
    barcodeHeight_gs1code128.appendTo('#height_gs1code128');
    var displayText_gs1code128 = new ej.inputs.TextBox({
        value: 'Product Traceability',
        change: function(args_gs1code128) {
            barcode_gs1code128.displayText.text = args_gs1code128.value.toString();
        }
    });
    displayText_gs1code128.appendTo('#displayText_gs1code128');
    var textVisibility_gs1code128 = new ej.buttons.CheckBox({
        checked: true,
        change: function(args_gs1code128) {
            barcode_gs1code128.displayText.visibility = args_gs1code128.checked;
        }
    });
    textVisibility_gs1code128.appendTo('#textVisibility_gs1code128');
    var svgMode_gs1code128 = new ej.buttons.CheckBox({
        checked: true,
        change: function(args_gs1code128) {
            barcode_gs1code128.mode = args_gs1code128.checked ? 'SVG' : 'Canvas';
        }
    });
    svgMode_gs1code128.appendTo('#svgMode_gs1code128');
    var bgColor_gs1code128 = new ej.inputs.ColorPicker({
        value: '#ffffff',
        change: function(args_gs1code128) {
            barcode_gs1code128.backgroundColor = args_gs1code128.currentValue.hex;
        }
    });
    bgColor_gs1code128.appendTo('#bgColor_gs1code128');
    var foreColor_gs1code128 = new ej.inputs.ColorPicker({
        value: '#000000',
        change: function(args_gs1code128) {
            barcode_gs1code128.foreColor = args_gs1code128.currentValue.hex;
        }
    });
    foreColor_gs1code128.appendTo('#foreColor_gs1code128');
    var marginLeft_gs1code128 = new ej.inputs.NumericTextBox({
        value: 10,
        step: 1,
        min: 0,
        max: 40,
        format: '###',
        change: function(args_gs1code128) {
            barcode_gs1code128.margin.left = args_gs1code128.value;
        }
    });
    marginLeft_gs1code128.appendTo('#marginLeft_gs1code128');
    var marginRight_gs1code128 = new ej.inputs.NumericTextBox({
        value: 10,
        step: 1,
        min: 0,
        max: 40,
        format: '###',
        change: function(args_gs1code128) {
            barcode_gs1code128.margin.right = args_gs1code128.value;
        }
    });
    marginRight_gs1code128.appendTo('#marginRight_gs1code128');
    var marginTop_gs1code128 = new ej.inputs.NumericTextBox({
        value: 10,
        step: 1,
        min: 0,
        max: 40,
        format: '###',
        change: function(args_gs1code128) {
            barcode_gs1code128.margin.top = args_gs1code128.value;
        }
    });
    marginTop_gs1code128.appendTo('#marginTop_gs1code128');
    var marginBottom_gs1code128 = new ej.inputs.NumericTextBox({
        value: 10,
        step: 1,
        min: 0,
        max: 40,
        format: '###',
        change: function(args_gs1code128) {
            barcode_gs1code128.margin.bottom = args_gs1code128.value;
        }
    });
    marginBottom_gs1code128.appendTo('#marginBottom_gs1code128');

    var downloadButton_gs1code128 = new ej.buttons.Button({});
    downloadButton_gs1code128.appendTo('#downloadBtn_gs1code128');
    document.getElementById('downloadBtn_gs1code128').onclick = function() {
        barcode_gs1code128.exportImage('GS1Code128', 'PNG');
    };
};
