/* tslint:disable */
this.default = function() {
    var invalidMessage_gs1databarexpandedstacked = document.getElementById('invalid-message-gs1databarexpandedstacked'),
        symbolInfo_gs1databarexpandedstacked = document.getElementById('symbol-info-gs1databarexpandedstacked'),
        center_gs1databarexpandedstacked = document.querySelector('#barcode_gs1databarexpandedstacked').parentElement;

    function showInvalid_gs1databarexpandedstacked(args_gs1databarexpandedstacked) {
        invalidMessage_gs1databarexpandedstacked.textContent = args_gs1databarexpandedstacked.message;
        invalidMessage_gs1databarexpandedstacked.classList.add('visible');
        symbolInfo_gs1databarexpandedstacked.textContent = '';
    }
    var barcode_gs1databarexpandedstacked = new ej.barcodegenerator.BarcodeGenerator({
        mode: 'SVG',
        value: '(01)12345678901231(10)BATCH123',
        displayText: {
            text: 'Compact Traceability Data',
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
        type: 'GS1DataBarExpandedStacked',
        invalid: showInvalid_gs1databarexpandedstacked
    });
    barcode_gs1databarexpandedstacked.appendTo('#barcode_gs1databarexpandedstacked');

    function syncSymbolInfo_gs1databarexpandedstacked() {
        invalidMessage_gs1databarexpandedstacked.textContent = '';
        invalidMessage_gs1databarexpandedstacked.classList.remove('visible');
        symbolInfo_gs1databarexpandedstacked.textContent = '';
    }
    var barcodeValue_gs1databarexpandedstacked = new ej.inputs.TextBox({
        value: "(01)12345678901231(10)BATCH123",
        change: function(args_gs1databarexpandedstacked) {
            barcode_gs1databarexpandedstacked.value = args_gs1databarexpandedstacked.value.toString();
            syncSymbolInfo_gs1databarexpandedstacked();
        }
    });
    barcodeValue_gs1databarexpandedstacked.appendTo('#barcodeValue_gs1databarexpandedstacked');
    document.getElementById('barcodeValue_gs1databarexpandedstacked').addEventListener('keydown', function(event_gs1databarexpandedstacked) {
        if (event_gs1databarexpandedstacked.key === 'Enter') {
            event_gs1databarexpandedstacked.preventDefault();
        }
    });
    var barcodeWidth_gs1databarexpandedstacked = new ej.inputs.NumericTextBox({
        format: '###',
        value: 300,
        step: 2,
        min: 120,
        max: 900,
        change: function(args_gs1databarexpandedstacked) {
            if (args_gs1databarexpandedstacked.value > 0) {
                center_gs1databarexpandedstacked.style.width = args_gs1databarexpandedstacked.value + 'px';
                barcode_gs1databarexpandedstacked.width = args_gs1databarexpandedstacked.value + 'px';
            }
        }
    });
    barcodeWidth_gs1databarexpandedstacked.appendTo('#width_gs1databarexpandedstacked');
    var barcodeHeight_gs1databarexpandedstacked = new ej.inputs.NumericTextBox({
        format: '###',
        value: 250,
        step: 2,
        min: 100,
        max: 600,
        change: function(args_gs1databarexpandedstacked) {
            if (args_gs1databarexpandedstacked.value > 0) {
                center_gs1databarexpandedstacked.style.height = args_gs1databarexpandedstacked.value + 'px';
                barcode_gs1databarexpandedstacked.height = args_gs1databarexpandedstacked.value + 'px';
            }
        }
    });
    barcodeHeight_gs1databarexpandedstacked.appendTo('#height_gs1databarexpandedstacked');
    var displayText_gs1databarexpandedstacked = new ej.inputs.TextBox({
        value: 'Compact Traceability Data',
        change: function(args_gs1databarexpandedstacked) {
            barcode_gs1databarexpandedstacked.displayText.text = args_gs1databarexpandedstacked.value.toString();
        }
    });
    displayText_gs1databarexpandedstacked.appendTo('#displayText_gs1databarexpandedstacked');
    var textVisibility_gs1databarexpandedstacked = new ej.buttons.CheckBox({
        checked: true,
        change: function(args_gs1databarexpandedstacked) {
            barcode_gs1databarexpandedstacked.displayText.visibility = args_gs1databarexpandedstacked.checked;
        }
    });
    textVisibility_gs1databarexpandedstacked.appendTo('#textVisibility_gs1databarexpandedstacked');
    var svgMode_gs1databarexpandedstacked = new ej.buttons.CheckBox({
        checked: true,
        change: function(args_gs1databarexpandedstacked) {
            barcode_gs1databarexpandedstacked.mode = args_gs1databarexpandedstacked.checked ? 'SVG' : 'Canvas';
        }
    });
    svgMode_gs1databarexpandedstacked.appendTo('#svgMode_gs1databarexpandedstacked');
    var bgColor_gs1databarexpandedstacked = new ej.inputs.ColorPicker({
        value: '#ffffff',
        change: function(args_gs1databarexpandedstacked) {
            barcode_gs1databarexpandedstacked.backgroundColor = args_gs1databarexpandedstacked.currentValue.hex;
        }
    });
    bgColor_gs1databarexpandedstacked.appendTo('#bgColor_gs1databarexpandedstacked');
    var foreColor_gs1databarexpandedstacked = new ej.inputs.ColorPicker({
        value: '#000000',
        change: function(args_gs1databarexpandedstacked) {
            barcode_gs1databarexpandedstacked.foreColor = args_gs1databarexpandedstacked.currentValue.hex;
        }
    });
    foreColor_gs1databarexpandedstacked.appendTo('#foreColor_gs1databarexpandedstacked');
    var marginLeft_gs1databarexpandedstacked = new ej.inputs.NumericTextBox({
        value: 10,
        step: 1,
        min: 0,
        max: 40,
        format: '###',
        change: function(args_gs1databarexpandedstacked) {
            barcode_gs1databarexpandedstacked.margin.left = args_gs1databarexpandedstacked.value;
        }
    });
    marginLeft_gs1databarexpandedstacked.appendTo('#marginLeft_gs1databarexpandedstacked');
    var marginRight_gs1databarexpandedstacked = new ej.inputs.NumericTextBox({
        value: 10,
        step: 1,
        min: 0,
        max: 40,
        format: '###',
        change: function(args_gs1databarexpandedstacked) {
            barcode_gs1databarexpandedstacked.margin.right = args_gs1databarexpandedstacked.value;
        }
    });
    marginRight_gs1databarexpandedstacked.appendTo('#marginRight_gs1databarexpandedstacked');
    var marginTop_gs1databarexpandedstacked = new ej.inputs.NumericTextBox({
        value: 10,
        step: 1,
        min: 0,
        max: 40,
        format: '###',
        change: function(args_gs1databarexpandedstacked) {
            barcode_gs1databarexpandedstacked.margin.top = args_gs1databarexpandedstacked.value;
        }
    });
    marginTop_gs1databarexpandedstacked.appendTo('#marginTop_gs1databarexpandedstacked');
    var marginBottom_gs1databarexpandedstacked = new ej.inputs.NumericTextBox({
        value: 10,
        step: 1,
        min: 0,
        max: 40,
        format: '###',
        change: function(args_gs1databarexpandedstacked) {
            barcode_gs1databarexpandedstacked.margin.bottom = args_gs1databarexpandedstacked.value;
        }
    });
    marginBottom_gs1databarexpandedstacked.appendTo('#marginBottom_gs1databarexpandedstacked');
    var segmentsPerRow_gs1databarexpandedstacked = new ej.dropdowns.DropDownList({
        dataSource: [2, 4, 6, 8, 10, 12, 14, 16, 18, 20],
        value: 4,
        change: function(args_gs1databarexpandedstacked) {
            if (args_gs1databarexpandedstacked.value) {
                barcode_gs1databarexpandedstacked.segmentsPerRow = parseInt(args_gs1databarexpandedstacked.value, 10);
            }
        }
    });
    segmentsPerRow_gs1databarexpandedstacked.appendTo('#segmentsPerRow_gs1databarexpandedstacked');

    var downloadButton_gs1databarexpandedstacked = new ej.buttons.Button({});
    downloadButton_gs1databarexpandedstacked.appendTo('#downloadBtn_gs1databarexpandedstacked');
    document.getElementById('downloadBtn_gs1databarexpandedstacked').onclick = function() {
        barcode_gs1databarexpandedstacked.exportImage('GS1DataBarExpandedStacked', 'PNG');
    };
};
