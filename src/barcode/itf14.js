/* tslint:disable */
this.default = function() {
    var invalidMessage_itf14 = document.getElementById('invalid-message-itf14'),
        symbolInfo_itf14 = document.getElementById('symbol-info-itf14'),
        center_itf14 = document.querySelector('#barcode_itf14').parentElement;

    function showInvalid_itf14(args_itf14) {
        var isCheckDigitError = args_itf14.message.toLowerCase().indexOf('check digit') !== -1;
        invalidMessage_itf14.textContent = isCheckDigitError ?
            'ITF-14 check digit: ' + args_itf14.message : 'ITF-14: ' + args_itf14.message;
        invalidMessage_itf14.classList.add('visible');
        symbolInfo_itf14.textContent = '';
    }
    var barcode_itf14 = new ej.barcodegenerator.BarcodeGenerator({
        mode: 'SVG',
        type: 'ITF14',
        value: '12345678901231',
        displayText: {
            text: 'Carton Identification',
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
        bearerBar: 'Frame',
        bearerBarWidth: 5,
        invalid: showInvalid_itf14
    });
    barcode_itf14.appendTo('#barcode_itf14');

    function syncSymbolInfo_itf14() {
        invalidMessage_itf14.textContent = '';
        invalidMessage_itf14.classList.remove('visible');
        symbolInfo_itf14.textContent = '';
    }
    var barcodeValue_itf14 = new ej.inputs.TextBox({
        value: "12345678901231",
        change: function(args_itf14) {
            barcode_itf14.value = args_itf14.value.toString();
            syncSymbolInfo_itf14();
        }
    });
    barcodeValue_itf14.appendTo('#barcodeValue_itf14');
    document.getElementById('barcodeValue_itf14').addEventListener('keydown', function(event_itf14) {
        if (event_itf14.key === 'Enter') {
            event_itf14.preventDefault();
        }
    });
    var barcodeWidth_itf14 = new ej.inputs.NumericTextBox({
        format: '###',
        value: 300,
        step: 2,
        min: 120,
        max: 900,
        change: function(args_itf14) {
            if (args_itf14.value > 0) {
                center_itf14.style.width = args_itf14.value + 'px';
                barcode_itf14.width = args_itf14.value + 'px';
            }
        }
    });
    barcodeWidth_itf14.appendTo('#width_itf14');
    var barcodeHeight_itf14 = new ej.inputs.NumericTextBox({
        format: '###',
        value: 250,
        step: 2,
        min: 100,
        max: 600,
        change: function(args_itf14) {
            if (args_itf14.value > 0) {
                center_itf14.style.height = args_itf14.value + 'px';
                barcode_itf14.height = args_itf14.value + 'px';
            }
        }
    });
    barcodeHeight_itf14.appendTo('#height_itf14');
    var displayText_itf14 = new ej.inputs.TextBox({
        value: 'Carton Identification',
        change: function(args_itf14) {
            barcode_itf14.displayText.text = args_itf14.value.toString();
        }
    });
    displayText_itf14.appendTo('#displayText_itf14');
    var textVisibility_itf14 = new ej.buttons.CheckBox({
        checked: true,
        change: function(args_itf14) {
            barcode_itf14.displayText.visibility = args_itf14.checked;
        }
    });
    textVisibility_itf14.appendTo('#textVisibility_itf14');
    var svgMode_itf14 = new ej.buttons.CheckBox({
        checked: true,
        change: function(args_itf14) {
            barcode_itf14.mode = args_itf14.checked ? 'SVG' : 'Canvas';
        }
    });
    svgMode_itf14.appendTo('#svgMode_itf14');
    var bgColor_itf14 = new ej.inputs.ColorPicker({
        value: '#ffffff',
        change: function(args_itf14) {
            barcode_itf14.backgroundColor = args_itf14.currentValue.hex;
        }
    });
    bgColor_itf14.appendTo('#bgColor_itf14');
    var foreColor_itf14 = new ej.inputs.ColorPicker({
        value: '#000000',
        change: function(args_itf14) {
            barcode_itf14.foreColor = args_itf14.currentValue.hex;
        }
    });
    foreColor_itf14.appendTo('#foreColor_itf14');
    var marginLeft_itf14 = new ej.inputs.NumericTextBox({
        value: 10,
        step: 1,
        min: 0,
        max: 40,
        format: '###',
        change: function(args_itf14) {
            barcode_itf14.margin.left = args_itf14.value;
        }
    });
    marginLeft_itf14.appendTo('#marginLeft_itf14');
    var marginRight_itf14 = new ej.inputs.NumericTextBox({
        value: 10,
        step: 1,
        min: 0,
        max: 40,
        format: '###',
        change: function(args_itf14) {
            barcode_itf14.margin.right = args_itf14.value;
        }
    });
    marginRight_itf14.appendTo('#marginRight_itf14');
    var marginTop_itf14 = new ej.inputs.NumericTextBox({
        value: 10,
        step: 1,
        min: 0,
        max: 40,
        format: '###',
        change: function(args_itf14) {
            barcode_itf14.margin.top = args_itf14.value;
        }
    });
    marginTop_itf14.appendTo('#marginTop_itf14');
    var marginBottom_itf14 = new ej.inputs.NumericTextBox({
        value: 10,
        step: 1,
        min: 0,
        max: 40,
        format: '###',
        change: function(args_itf14) {
            barcode_itf14.margin.bottom = args_itf14.value;
        }
    });
    marginBottom_itf14.appendTo('#marginBottom_itf14');
    var bearerBar_itf14 = new ej.dropdowns.DropDownList({
        dataSource: [{
            value: 'None',
            text: 'None'
        }, {
            value: 'Horizontal',
            text: 'Horizontal'
        }, {
            value: 'Frame',
            text: 'Frame'
        }],
        fields: {
            value: 'value',
            text: 'text'
        },
        value: 'Frame',
        change: function(args_itf14) {
            if (args_itf14.itemData) {
                barcode_itf14.bearerBar = args_itf14.itemData.value;
            }
        }
    });
    bearerBar_itf14.appendTo('#bearerBar_itf14');
    var bearerBarWidth_itf14 = new ej.inputs.NumericTextBox({
        value: 5,
        step: 1,
        min: 1,
        max: 10,
        format: '###',
        change: function(args_itf14) {
            barcode_itf14.bearerBarWidth = args_itf14.value;
        }
    });
    bearerBarWidth_itf14.appendTo('#bearerBarWidth_itf14');

    var downloadButton_itf14 = new ej.buttons.Button({});
    downloadButton_itf14.appendTo('#downloadBtn_itf14');
    document.getElementById('downloadBtn_itf14').onclick = function() {
        barcode_itf14.exportImage('ITF14', 'PNG');
    };
};
