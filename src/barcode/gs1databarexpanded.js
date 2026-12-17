/* tslint:disable */
this.default = function() {
    var invalidMessage_gs1databarexpanded = document.getElementById('invalid-message-gs1databarexpanded'),
        symbolInfo_gs1databarexpanded = document.getElementById('symbol-info-gs1databarexpanded'),
        center_gs1databarexpanded = document.querySelector('#barcode_gs1databarexpanded').parentElement;

    function showInvalid_gs1databarexpanded(args_gs1databarexpanded) {
        invalidMessage_gs1databarexpanded.textContent = args_gs1databarexpanded.message;
        invalidMessage_gs1databarexpanded.classList.add('visible');
        symbolInfo_gs1databarexpanded.textContent = '';
    }
    var barcode_gs1databarexpanded = new ej.barcodegenerator.BarcodeGenerator({
        mode: 'SVG',
        value: '(01)12345678901231(10)BATCH123',
        displayText: {
            text: 'Product Information',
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
        type: 'GS1DataBarExpanded',
        invalid: showInvalid_gs1databarexpanded
    });
    barcode_gs1databarexpanded.appendTo('#barcode_gs1databarexpanded');

    function syncSymbolInfo_gs1databarexpanded() {
        invalidMessage_gs1databarexpanded.textContent = '';
        invalidMessage_gs1databarexpanded.classList.remove('visible');
        symbolInfo_gs1databarexpanded.textContent = '';
    }
    var barcodeValue_gs1databarexpanded = new ej.inputs.TextBox({
        value: "(01)12345678901231(10)BATCH123",
        change: function(args_gs1databarexpanded) {
            barcode_gs1databarexpanded.value = args_gs1databarexpanded.value.toString();
            syncSymbolInfo_gs1databarexpanded();
        }
    });
    barcodeValue_gs1databarexpanded.appendTo('#barcodeValue_gs1databarexpanded');
    document.getElementById('barcodeValue_gs1databarexpanded').addEventListener('keydown', function(event_gs1databarexpanded) {
        if (event_gs1databarexpanded.key === 'Enter') {
            event_gs1databarexpanded.preventDefault();
        }
    });
    var barcodeWidth_gs1databarexpanded = new ej.inputs.NumericTextBox({
        format: '###',
        value: 300,
        step: 2,
        min: 120,
        max: 900,
        change: function(args_gs1databarexpanded) {
            if (args_gs1databarexpanded.value > 0) {
                center_gs1databarexpanded.style.width = args_gs1databarexpanded.value + 'px';
                barcode_gs1databarexpanded.width = args_gs1databarexpanded.value + 'px';
            }
        }
    });
    barcodeWidth_gs1databarexpanded.appendTo('#width_gs1databarexpanded');
    var barcodeHeight_gs1databarexpanded = new ej.inputs.NumericTextBox({
        format: '###',
        value: 250,
        step: 2,
        min: 100,
        max: 600,
        change: function(args_gs1databarexpanded) {
            if (args_gs1databarexpanded.value > 0) {
                center_gs1databarexpanded.style.height = args_gs1databarexpanded.value + 'px';
                barcode_gs1databarexpanded.height = args_gs1databarexpanded.value + 'px';
            }
        }
    });
    barcodeHeight_gs1databarexpanded.appendTo('#height_gs1databarexpanded');
    var displayText_gs1databarexpanded = new ej.inputs.TextBox({
        value: 'Product Information',
        change: function(args_gs1databarexpanded) {
            barcode_gs1databarexpanded.displayText.text = args_gs1databarexpanded.value.toString();
        }
    });
    displayText_gs1databarexpanded.appendTo('#displayText_gs1databarexpanded');
    var textVisibility_gs1databarexpanded = new ej.buttons.CheckBox({
        checked: true,
        change: function(args_gs1databarexpanded) {
            barcode_gs1databarexpanded.displayText.visibility = args_gs1databarexpanded.checked;
        }
    });
    textVisibility_gs1databarexpanded.appendTo('#textVisibility_gs1databarexpanded');
    var svgMode_gs1databarexpanded = new ej.buttons.CheckBox({
        checked: true,
        change: function(args_gs1databarexpanded) {
            barcode_gs1databarexpanded.mode = args_gs1databarexpanded.checked ? 'SVG' : 'Canvas';
        }
    });
    svgMode_gs1databarexpanded.appendTo('#svgMode_gs1databarexpanded');
    var bgColor_gs1databarexpanded = new ej.inputs.ColorPicker({
        value: '#ffffff',
        change: function(args_gs1databarexpanded) {
            barcode_gs1databarexpanded.backgroundColor = args_gs1databarexpanded.currentValue.hex;
        }
    });
    bgColor_gs1databarexpanded.appendTo('#bgColor_gs1databarexpanded');
    var foreColor_gs1databarexpanded = new ej.inputs.ColorPicker({
        value: '#000000',
        change: function(args_gs1databarexpanded) {
            barcode_gs1databarexpanded.foreColor = args_gs1databarexpanded.currentValue.hex;
        }
    });
    foreColor_gs1databarexpanded.appendTo('#foreColor_gs1databarexpanded');
    var marginLeft_gs1databarexpanded = new ej.inputs.NumericTextBox({
        value: 10,
        step: 1,
        min: 0,
        max: 40,
        format: '###',
        change: function(args_gs1databarexpanded) {
            barcode_gs1databarexpanded.margin.left = args_gs1databarexpanded.value;
        }
    });
    marginLeft_gs1databarexpanded.appendTo('#marginLeft_gs1databarexpanded');
    var marginRight_gs1databarexpanded = new ej.inputs.NumericTextBox({
        value: 10,
        step: 1,
        min: 0,
        max: 40,
        format: '###',
        change: function(args_gs1databarexpanded) {
            barcode_gs1databarexpanded.margin.right = args_gs1databarexpanded.value;
        }
    });
    marginRight_gs1databarexpanded.appendTo('#marginRight_gs1databarexpanded');
    var marginTop_gs1databarexpanded = new ej.inputs.NumericTextBox({
        value: 10,
        step: 1,
        min: 0,
        max: 40,
        format: '###',
        change: function(args_gs1databarexpanded) {
            barcode_gs1databarexpanded.margin.top = args_gs1databarexpanded.value;
        }
    });
    marginTop_gs1databarexpanded.appendTo('#marginTop_gs1databarexpanded');
    var marginBottom_gs1databarexpanded = new ej.inputs.NumericTextBox({
        value: 10,
        step: 1,
        min: 0,
        max: 40,
        format: '###',
        change: function(args_gs1databarexpanded) {
            barcode_gs1databarexpanded.margin.bottom = args_gs1databarexpanded.value;
        }
    });
    marginBottom_gs1databarexpanded.appendTo('#marginBottom_gs1databarexpanded');

    var downloadButton_gs1databarexpanded = new ej.buttons.Button({});
    downloadButton_gs1databarexpanded.appendTo('#downloadBtn_gs1databarexpanded');
    document.getElementById('downloadBtn_gs1databarexpanded').onclick = function() {
        barcode_gs1databarexpanded.exportImage('GS1DataBarExpanded', 'PNG');
    };
};
