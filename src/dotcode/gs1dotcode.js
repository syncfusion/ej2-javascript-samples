/* tslint:disable */
this.default = function() {
    var invalidMessage_gs1dotcode = document.getElementById('invalid-message-gs1dotcode'),
        symbolInfo_gs1dotcode = document.getElementById('symbol-info-gs1dotcode'),
        center_gs1dotcode = document.querySelector('#barcode_gs1dotcode').parentElement;

    function showInvalid_gs1dotcode(args_gs1dotcode) {
        invalidMessage_gs1dotcode.textContent = args_gs1dotcode.message;
        invalidMessage_gs1dotcode.classList.add('visible');
        symbolInfo_gs1dotcode.textContent = '';
    }
    var barcode_gs1dotcode = new ej.barcodegenerator.DotCodeGenerator({
        mode: 'SVG',
        value: '(01)12345678901231(10)BATCH123(17)251231',
        displayText: {
            text: 'Pharmaceutical Labeling',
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
        columns: 0,
        enableGS1: true,
        invalid: showInvalid_gs1dotcode
    });
    barcode_gs1dotcode.appendTo('#barcode_gs1dotcode');

    function syncSymbolInfo_gs1dotcode() {
        invalidMessage_gs1dotcode.textContent = '';
        invalidMessage_gs1dotcode.classList.remove('visible');
        symbolInfo_gs1dotcode.textContent = '';
    }
    var barcodeValue_gs1dotcode = new ej.inputs.TextBox({
        value: "(01)12345678901231(10)BATCH123(17)251231",
        change: function(args_gs1dotcode) {
            barcode_gs1dotcode.value = args_gs1dotcode.value.toString();
            syncSymbolInfo_gs1dotcode();
        }
    });
    barcodeValue_gs1dotcode.appendTo('#barcodeValue_gs1dotcode');
    document.getElementById('barcodeValue_gs1dotcode').addEventListener('keydown', function(event_gs1dotcode) {
        if (event_gs1dotcode.key === 'Enter') {
            event_gs1dotcode.preventDefault();
        }
    });
    var barcodeWidth_gs1dotcode = new ej.inputs.NumericTextBox({
        format: '###',
        value: 300,
        step: 2,
        min: 120,
        max: 900,
        change: function(args_gs1dotcode) {
            if (args_gs1dotcode.value > 0) {
                center_gs1dotcode.style.width = args_gs1dotcode.value + 'px';
                barcode_gs1dotcode.width = args_gs1dotcode.value + 'px';
            }
        }
    });
    barcodeWidth_gs1dotcode.appendTo('#width_gs1dotcode');
    var barcodeHeight_gs1dotcode = new ej.inputs.NumericTextBox({
        format: '###',
        value: 250,
        step: 2,
        min: 100,
        max: 600,
        change: function(args_gs1dotcode) {
            if (args_gs1dotcode.value > 0) {
                center_gs1dotcode.style.height = args_gs1dotcode.value + 'px';
                barcode_gs1dotcode.height = args_gs1dotcode.value + 'px';
            }
        }
    });
    barcodeHeight_gs1dotcode.appendTo('#height_gs1dotcode');
    var displayText_gs1dotcode = new ej.inputs.TextBox({
        value: 'Pharmaceutical Labeling',
        change: function(args_gs1dotcode) {
            barcode_gs1dotcode.displayText.text = args_gs1dotcode.value.toString();
        }
    });
    displayText_gs1dotcode.appendTo('#displayText_gs1dotcode');
    var textVisibility_gs1dotcode = new ej.buttons.CheckBox({
        checked: true,
        change: function(args_gs1dotcode) {
            barcode_gs1dotcode.displayText.visibility = args_gs1dotcode.checked;
        }
    });
    textVisibility_gs1dotcode.appendTo('#textVisibility_gs1dotcode');
    var svgMode_gs1dotcode = new ej.buttons.CheckBox({
        checked: true,
        change: function(args_gs1dotcode) {
            barcode_gs1dotcode.mode = args_gs1dotcode.checked ? 'SVG' : 'Canvas';
        }
    });
    svgMode_gs1dotcode.appendTo('#svgMode_gs1dotcode');
    var bgColor_gs1dotcode = new ej.inputs.ColorPicker({
        value: '#ffffff',
        change: function(args_gs1dotcode) {
            barcode_gs1dotcode.backgroundColor = args_gs1dotcode.currentValue.hex;
        }
    });
    bgColor_gs1dotcode.appendTo('#bgColor_gs1dotcode');
    var foreColor_gs1dotcode = new ej.inputs.ColorPicker({
        value: '#000000',
        change: function(args_gs1dotcode) {
            barcode_gs1dotcode.foreColor = args_gs1dotcode.currentValue.hex;
        }
    });
    foreColor_gs1dotcode.appendTo('#foreColor_gs1dotcode');
    var marginLeft_gs1dotcode = new ej.inputs.NumericTextBox({
        value: 10,
        step: 1,
        min: 0,
        max: 40,
        format: '###',
        change: function(args_gs1dotcode) {
            barcode_gs1dotcode.margin.left = args_gs1dotcode.value;
        }
    });
    marginLeft_gs1dotcode.appendTo('#marginLeft_gs1dotcode');
    var marginRight_gs1dotcode = new ej.inputs.NumericTextBox({
        value: 10,
        step: 1,
        min: 0,
        max: 40,
        format: '###',
        change: function(args_gs1dotcode) {
            barcode_gs1dotcode.margin.right = args_gs1dotcode.value;
        }
    });
    marginRight_gs1dotcode.appendTo('#marginRight_gs1dotcode');
    var marginTop_gs1dotcode = new ej.inputs.NumericTextBox({
        value: 10,
        step: 1,
        min: 0,
        max: 40,
        format: '###',
        change: function(args_gs1dotcode) {
            barcode_gs1dotcode.margin.top = args_gs1dotcode.value;
        }
    });
    marginTop_gs1dotcode.appendTo('#marginTop_gs1dotcode');
    var marginBottom_gs1dotcode = new ej.inputs.NumericTextBox({
        value: 10,
        step: 1,
        min: 0,
        max: 40,
        format: '###',
        change: function(args_gs1dotcode) {
            barcode_gs1dotcode.margin.bottom = args_gs1dotcode.value;
        }
    });
    marginBottom_gs1dotcode.appendTo('#marginBottom_gs1dotcode');
    var columns_gs1dotcode = new ej.dropdowns.DropDownList({
        dataSource: [
            { text: 'Auto', value: 0 },
            { text: '5', value: 5 },
            { text: '8', value: 8 },
            { text: '10', value: 10 },
            { text: '12', value: 12 },
            { text: '16', value: 16 },
            { text: '20', value: 20 },
            { text: '24', value: 24 },
            { text: '32', value: 32 },
            { text: '40', value: 40 }
        ],
        fields: {
            text: 'text',
            value: 'value'
        },
        value: 0,
        index: 0,
        change: function (args_gs1dotcode) {
            if (args_gs1dotcode.value !== null) {
                barcode_gs1dotcode.columns = parseInt(args_gs1dotcode.value, 10);
            }
        }
    });

    columns_gs1dotcode.appendTo('#columns_gs1dotcode');

    var downloadButton_gs1dotcode = new ej.buttons.Button({});
    downloadButton_gs1dotcode.appendTo('#downloadBtn_gs1dotcode');
    document.getElementById('downloadBtn_gs1dotcode').onclick = function() {
        barcode_gs1dotcode.exportImage('GS1DotCode', 'PNG');
    };
};
