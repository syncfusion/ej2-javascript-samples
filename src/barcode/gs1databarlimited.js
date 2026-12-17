/* tslint:disable */
this.default = function() {
    var invalidMessage_gs1databarlimited = document.getElementById('invalid-message-gs1databarlimited'),
        symbolInfo_gs1databarlimited = document.getElementById('symbol-info-gs1databarlimited'),
        center_gs1databarlimited = document.querySelector('#barcode_gs1databarlimited').parentElement;

    function showInvalid_gs1databarlimited(args_gs1databarlimited) {
        invalidMessage_gs1databarlimited.textContent = args_gs1databarlimited.message;
        invalidMessage_gs1databarlimited.classList.add('visible');
        symbolInfo_gs1databarlimited.textContent = '';
    }
    var barcode_gs1databarlimited = new ej.barcodegenerator.BarcodeGenerator({
        mode: 'SVG',
        value: '12345678901231',
        displayText: {
            text: 'Small Item Identification',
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
        type: 'GS1DataBarLimited',
        invalid: showInvalid_gs1databarlimited
    });
    barcode_gs1databarlimited.appendTo('#barcode_gs1databarlimited');

    function syncSymbolInfo_gs1databarlimited() {
        invalidMessage_gs1databarlimited.textContent = '';
        invalidMessage_gs1databarlimited.classList.remove('visible');
        symbolInfo_gs1databarlimited.textContent = '';
    }
    var barcodeValue_gs1databarlimited = new ej.inputs.TextBox({
        value: "12345678901231",
        change: function(args_gs1databarlimited) {
            barcode_gs1databarlimited.value = args_gs1databarlimited.value.toString();
            syncSymbolInfo_gs1databarlimited();
        }
    });
    barcodeValue_gs1databarlimited.appendTo('#barcodeValue_gs1databarlimited');
    document.getElementById('barcodeValue_gs1databarlimited').addEventListener('keydown', function(event_gs1databarlimited) {
        if (event_gs1databarlimited.key === 'Enter') {
            event_gs1databarlimited.preventDefault();
        }
    });
    var barcodeWidth_gs1databarlimited = new ej.inputs.NumericTextBox({
        format: '###',
        value: 300,
        step: 2,
        min: 120,
        max: 900,
        change: function(args_gs1databarlimited) {
            if (args_gs1databarlimited.value > 0) {
                center_gs1databarlimited.style.width = args_gs1databarlimited.value + 'px';
                barcode_gs1databarlimited.width = args_gs1databarlimited.value + 'px';
            }
        }
    });
    barcodeWidth_gs1databarlimited.appendTo('#width_gs1databarlimited');
    var barcodeHeight_gs1databarlimited = new ej.inputs.NumericTextBox({
        format: '###',
        value: 250,
        step: 2,
        min: 100,
        max: 600,
        change: function(args_gs1databarlimited) {
            if (args_gs1databarlimited.value > 0) {
                center_gs1databarlimited.style.height = args_gs1databarlimited.value + 'px';
                barcode_gs1databarlimited.height = args_gs1databarlimited.value + 'px';
            }
        }
    });
    barcodeHeight_gs1databarlimited.appendTo('#height_gs1databarlimited');
    var displayText_gs1databarlimited = new ej.inputs.TextBox({
        value: 'Small Item Identification',
        change: function(args_gs1databarlimited) {
            barcode_gs1databarlimited.displayText.text = args_gs1databarlimited.value.toString();
        }
    });
    displayText_gs1databarlimited.appendTo('#displayText_gs1databarlimited');
    var textVisibility_gs1databarlimited = new ej.buttons.CheckBox({
        checked: true,
        change: function(args_gs1databarlimited) {
            barcode_gs1databarlimited.displayText.visibility = args_gs1databarlimited.checked;
        }
    });
    textVisibility_gs1databarlimited.appendTo('#textVisibility_gs1databarlimited');
    var svgMode_gs1databarlimited = new ej.buttons.CheckBox({
        checked: true,
        change: function(args_gs1databarlimited) {
            barcode_gs1databarlimited.mode = args_gs1databarlimited.checked ? 'SVG' : 'Canvas';
        }
    });
    svgMode_gs1databarlimited.appendTo('#svgMode_gs1databarlimited');
    var bgColor_gs1databarlimited = new ej.inputs.ColorPicker({
        value: '#ffffff',
        change: function(args_gs1databarlimited) {
            barcode_gs1databarlimited.backgroundColor = args_gs1databarlimited.currentValue.hex;
        }
    });
    bgColor_gs1databarlimited.appendTo('#bgColor_gs1databarlimited');
    var foreColor_gs1databarlimited = new ej.inputs.ColorPicker({
        value: '#000000',
        change: function(args_gs1databarlimited) {
            barcode_gs1databarlimited.foreColor = args_gs1databarlimited.currentValue.hex;
        }
    });
    foreColor_gs1databarlimited.appendTo('#foreColor_gs1databarlimited');
    var marginLeft_gs1databarlimited = new ej.inputs.NumericTextBox({
        value: 10,
        step: 1,
        min: 0,
        max: 40,
        format: '###',
        change: function(args_gs1databarlimited) {
            barcode_gs1databarlimited.margin.left = args_gs1databarlimited.value;
        }
    });
    marginLeft_gs1databarlimited.appendTo('#marginLeft_gs1databarlimited');
    var marginRight_gs1databarlimited = new ej.inputs.NumericTextBox({
        value: 10,
        step: 1,
        min: 0,
        max: 40,
        format: '###',
        change: function(args_gs1databarlimited) {
            barcode_gs1databarlimited.margin.right = args_gs1databarlimited.value;
        }
    });
    marginRight_gs1databarlimited.appendTo('#marginRight_gs1databarlimited');
    var marginTop_gs1databarlimited = new ej.inputs.NumericTextBox({
        value: 10,
        step: 1,
        min: 0,
        max: 40,
        format: '###',
        change: function(args_gs1databarlimited) {
            barcode_gs1databarlimited.margin.top = args_gs1databarlimited.value;
        }
    });
    marginTop_gs1databarlimited.appendTo('#marginTop_gs1databarlimited');
    var marginBottom_gs1databarlimited = new ej.inputs.NumericTextBox({
        value: 10,
        step: 1,
        min: 0,
        max: 40,
        format: '###',
        change: function(args_gs1databarlimited) {
            barcode_gs1databarlimited.margin.bottom = args_gs1databarlimited.value;
        }
    });
    marginBottom_gs1databarlimited.appendTo('#marginBottom_gs1databarlimited');

    var downloadButton_gs1databarlimited = new ej.buttons.Button({});
    downloadButton_gs1databarlimited.appendTo('#downloadBtn_gs1databarlimited');
    document.getElementById('downloadBtn_gs1databarlimited').onclick = function() {
        barcode_gs1databarlimited.exportImage('GS1DataBarLimited', 'PNG');
    };
};
