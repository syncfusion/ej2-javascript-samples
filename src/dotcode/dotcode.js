/* tslint:disable */
this.default = function() {
    var invalidMessage_dotcode = document.getElementById('invalid-message-dotcode'),
        symbolInfo_dotcode = document.getElementById('symbol-info-dotcode'),
        center_dotcode = document.querySelector('#barcode_dotcode').parentElement;

    function showInvalid_dotcode(args_dotcode) {
        invalidMessage_dotcode.textContent = args_dotcode.message;
        invalidMessage_dotcode.classList.add('visible');
        symbolInfo_dotcode.textContent = '';
    }
    var barcode_dotcode = new ej.barcodegenerator.DotCodeGenerator({
        mode: 'SVG',
        value: 'DOTCODE123',
        displayText: {
            text: 'Product Identification',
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
        invalid: showInvalid_dotcode
    });
    barcode_dotcode.appendTo('#barcode_dotcode');

    function syncSymbolInfo_dotcode() {
        invalidMessage_dotcode.textContent = '';
        invalidMessage_dotcode.classList.remove('visible');
        symbolInfo_dotcode.textContent = '';
    }
    var barcodeValue_dotcode = new ej.inputs.TextBox({
        value: "DOTCODE123",
        change: function(args_dotcode) {
            barcode_dotcode.value = args_dotcode.value.toString();
            syncSymbolInfo_dotcode();
        }
    });
    barcodeValue_dotcode.appendTo('#barcodeValue_dotcode');
    document.getElementById('barcodeValue_dotcode').addEventListener('keydown', function(event_dotcode) {
        if (event_dotcode.key === 'Enter') {
            event_dotcode.preventDefault();
        }
    });
    var barcodeWidth_dotcode = new ej.inputs.NumericTextBox({
        format: '###',
        value: 300,
        step: 2,
        min: 120,
        max: 900,
        change: function(args_dotcode) {
            if (args_dotcode.value > 0) {
                center_dotcode.style.width = args_dotcode.value + 'px';
                barcode_dotcode.width = args_dotcode.value + 'px';
            }
        }
    });
    barcodeWidth_dotcode.appendTo('#width_dotcode');
    var barcodeHeight_dotcode = new ej.inputs.NumericTextBox({
        format: '###',
        value: 250,
        step: 2,
        min: 100,
        max: 600,
        change: function(args_dotcode) {
            if (args_dotcode.value > 0) {
                center_dotcode.style.height = args_dotcode.value + 'px';
                barcode_dotcode.height = args_dotcode.value + 'px';
            }
        }
    });
    barcodeHeight_dotcode.appendTo('#height_dotcode');
    var displayText_dotcode = new ej.inputs.TextBox({
        value: 'Product Identification',
        change: function(args_dotcode) {
            barcode_dotcode.displayText.text = args_dotcode.value.toString();
        }
    });
    displayText_dotcode.appendTo('#displayText_dotcode');
    var textVisibility_dotcode = new ej.buttons.CheckBox({
        checked: true,
        change: function(args_dotcode) {
            barcode_dotcode.displayText.visibility = args_dotcode.checked;
        }
    });
    textVisibility_dotcode.appendTo('#textVisibility_dotcode');
    var svgMode_dotcode = new ej.buttons.CheckBox({
        checked: true,
        change: function(args_dotcode) {
            barcode_dotcode.mode = args_dotcode.checked ? 'SVG' : 'Canvas';
        }
    });
    svgMode_dotcode.appendTo('#svgMode_dotcode');
    var bgColor_dotcode = new ej.inputs.ColorPicker({
        value: '#ffffff',
        change: function(args_dotcode) {
            barcode_dotcode.backgroundColor = args_dotcode.currentValue.hex;
        }
    });
    bgColor_dotcode.appendTo('#bgColor_dotcode');
    var foreColor_dotcode = new ej.inputs.ColorPicker({
        value: '#000000',
        change: function(args_dotcode) {
            barcode_dotcode.foreColor = args_dotcode.currentValue.hex;
        }
    });
    foreColor_dotcode.appendTo('#foreColor_dotcode');
    var marginLeft_dotcode = new ej.inputs.NumericTextBox({
        value: 10,
        step: 1,
        min: 0,
        max: 40,
        format: '###',
        change: function(args_dotcode) {
            barcode_dotcode.margin.left = args_dotcode.value;
        }
    });
    marginLeft_dotcode.appendTo('#marginLeft_dotcode');
    var marginRight_dotcode = new ej.inputs.NumericTextBox({
        value: 10,
        step: 1,
        min: 0,
        max: 40,
        format: '###',
        change: function(args_dotcode) {
            barcode_dotcode.margin.right = args_dotcode.value;
        }
    });
    marginRight_dotcode.appendTo('#marginRight_dotcode');
    var marginTop_dotcode = new ej.inputs.NumericTextBox({
        value: 10,
        step: 1,
        min: 0,
        max: 40,
        format: '###',
        change: function(args_dotcode) {
            barcode_dotcode.margin.top = args_dotcode.value;
        }
    });
    marginTop_dotcode.appendTo('#marginTop_dotcode');
    var marginBottom_dotcode = new ej.inputs.NumericTextBox({
        value: 10,
        step: 1,
        min: 0,
        max: 40,
        format: '###',
        change: function(args_dotcode) {
            barcode_dotcode.margin.bottom = args_dotcode.value;
        }
    });
    marginBottom_dotcode.appendTo('#marginBottom_dotcode');
    var columns_dotcode = new ej.dropdowns.DropDownList({
        dataSource: [0, 5, 8, 10, 12, 16, 20, 24, 32, 40].map(function (value) {
            return {
                value: value,
                text: value === 0 ? 'Auto' : value.toString()
            };
        }),
        fields: { text: 'text', value: 'value' },
        value: 0,
        index: 0,
        change: function (args_dotcode) {
            if (args_dotcode.value !== null) {
                barcode_dotcode.columns = parseInt(args_dotcode.value, 10);
            }
        }
    });
    columns_dotcode.appendTo('#columns_dotcode');

    var downloadButton_dotcode = new ej.buttons.Button({});
    downloadButton_dotcode.appendTo('#downloadBtn_dotcode');
    document.getElementById('downloadBtn_dotcode').onclick = function() {
        barcode_dotcode.exportImage('DotCode', 'PNG');
    };
};
