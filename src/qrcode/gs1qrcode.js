/* tslint:disable */
this.default = function() {
    var invalidMessage_gs1qrcode = document.getElementById('invalid-message-gs1qrcode'),
        symbolInfo_gs1qrcode = document.getElementById('symbol-info-gs1qrcode'),
        center_gs1qrcode = document.querySelector('#barcode_gs1qrcode').parentElement;

    function showInvalid_gs1qrcode(args_gs1qrcode) {
        invalidMessage_gs1qrcode.textContent = args_gs1qrcode.message;
        invalidMessage_gs1qrcode.classList.add('visible');
        symbolInfo_gs1qrcode.textContent = '';
    }
    var barcode_gs1qrcode = new ej.barcodegenerator.QRCodeGenerator({
        mode: 'SVG',
        value: '(01)09506000134352(17)271231(10)ABC123',
        displayText: {
            text: 'Consumer Engagement',
            visibility: true
        },
        width: '300px',
        height: '250px',
        margin: {
            left: 0,
            right: 0,
            top: 0,
            bottom: 0
        },
        backgroundColor: '#ffffff',
        foreColor: '#000000',
        errorCorrectionLevel: ej.barcodegenerator.ErrorCorrectionLevel.Medium,
        version: undefined,
        enableGS1: true,
        invalid: showInvalid_gs1qrcode
    });
    barcode_gs1qrcode.appendTo('#barcode_gs1qrcode');

    function syncSymbolInfo_gs1qrcode() {
        invalidMessage_gs1qrcode.textContent = '';
        invalidMessage_gs1qrcode.classList.remove('visible');
        symbolInfo_gs1qrcode.textContent = '';
    }
    var barcodeValue_gs1qrcode = new ej.inputs.TextBox({
        value: "(01)09506000134352(17)271231(10)ABC123",
        change: function(args_gs1qrcode) {
            barcode_gs1qrcode.value = args_gs1qrcode.value.toString();
            syncSymbolInfo_gs1qrcode();
        }
    });
    barcodeValue_gs1qrcode.appendTo('#barcodeValue_gs1qrcode');
    document.getElementById('barcodeValue_gs1qrcode').addEventListener('keydown', function(event_gs1qrcode) {
        if (event_gs1qrcode.key === 'Enter') {
            event_gs1qrcode.preventDefault();
        }
    });
    var barcodeWidth_gs1qrcode = new ej.inputs.NumericTextBox({
        format: '###',
        value: 300,
        step: 2,
        min: 120,
        max: 900,
        change: function(args_gs1qrcode) {
            if (args_gs1qrcode.value > 0) {
                center_gs1qrcode.style.width = args_gs1qrcode.value + 'px';
                barcode_gs1qrcode.width = args_gs1qrcode.value + 'px';
            }
        }
    });
    barcodeWidth_gs1qrcode.appendTo('#width_gs1qrcode');
    var barcodeHeight_gs1qrcode = new ej.inputs.NumericTextBox({
        format: '###',
        value: 250,
        step: 2,
        min: 100,
        max: 600,
        change: function(args_gs1qrcode) {
            if (args_gs1qrcode.value > 0) {
                center_gs1qrcode.style.height = args_gs1qrcode.value + 'px';
                barcode_gs1qrcode.height = args_gs1qrcode.value + 'px';
            }
        }
    });
    barcodeHeight_gs1qrcode.appendTo('#height_gs1qrcode');
    var displayText_gs1qrcode = new ej.inputs.TextBox({
        value: 'Consumer Engagement',
        change: function(args_gs1qrcode) {
            barcode_gs1qrcode.displayText.text = args_gs1qrcode.value.toString();
        }
    });
    displayText_gs1qrcode.appendTo('#displayText_gs1qrcode');
    var textVisibility_gs1qrcode = new ej.buttons.CheckBox({
        checked: true,
        change: function(args_gs1qrcode) {
            barcode_gs1qrcode.displayText.visibility = args_gs1qrcode.checked;
        }
    });
    textVisibility_gs1qrcode.appendTo('#textVisibility_gs1qrcode');
    var svgMode_gs1qrcode = new ej.buttons.CheckBox({
        checked: true,
        change: function(args_gs1qrcode) {
            barcode_gs1qrcode.mode = args_gs1qrcode.checked ? 'SVG' : 'Canvas';
        }
    });
    svgMode_gs1qrcode.appendTo('#svgMode_gs1qrcode');
    var bgColor_gs1qrcode = new ej.inputs.ColorPicker({
        value: '#ffffff',
        change: function(args_gs1qrcode) {
            barcode_gs1qrcode.backgroundColor = args_gs1qrcode.currentValue.hex;
        }
    });
    bgColor_gs1qrcode.appendTo('#bgColor_gs1qrcode');
    var foreColor_gs1qrcode = new ej.inputs.ColorPicker({
        value: '#000000',
        change: function(args_gs1qrcode) {
            barcode_gs1qrcode.foreColor = args_gs1qrcode.currentValue.hex;
        }
    });
    foreColor_gs1qrcode.appendTo('#foreColor_gs1qrcode');
    var errorCorrectionLevelData_gs1qrcode = [{
        value: 'Low',
        text: 'Low'
    }, {
        value: 'Medium',
        text: 'Medium'
    }, {
        value: 'Quartile',
        text: 'Quartile'
    }, {
        value: 'High',
        text: 'High'
    }];
    var errorCorrectionLevel_gs1qrcode = new ej.dropdowns.DropDownList({
        dataSource: errorCorrectionLevelData_gs1qrcode,
        value: 'Medium',
        change: function(args_gs1qrcode) {
            if (args_gs1qrcode.itemData) {
                barcode_gs1qrcode.errorCorrectionLevel =
                    ej.barcodegenerator.ErrorCorrectionLevel[args_gs1qrcode.itemData.value];
            }
        }
    });
    errorCorrectionLevel_gs1qrcode.appendTo('#errorCorrectionLevel_gs1qrcode');
    var qrVersionData_gs1qrcode = [{
        value: 'Auto',
        text: 'Auto'
    }];
    for (var versionNumber_gs1qrcode = 1; versionNumber_gs1qrcode <= 40; versionNumber_gs1qrcode++) {
        var versionName_gs1qrcode = 'Version' + ('0' + versionNumber_gs1qrcode).slice(-2);
        qrVersionData_gs1qrcode.push({
            value: versionName_gs1qrcode,
            text: versionNumber_gs1qrcode.toString()
        });
    }
    var qrVersion_gs1qrcode = new ej.dropdowns.DropDownList({
        dataSource: qrVersionData_gs1qrcode,
        value: 'Auto',
        change: function(args_gs1qrcode) {
            if (args_gs1qrcode.itemData) {
                barcode_gs1qrcode.version = ej.barcodegenerator.QRCodeVersion[args_gs1qrcode.itemData.value];
            }
        }
    });
    qrVersion_gs1qrcode.appendTo('#version_gs1qrcode');
    var marginLeft_gs1qrcode = new ej.inputs.NumericTextBox({
        value: 0,
        step: 1,
        min: 0,
        max: 40,
        format: '###',
        change: function(args_gs1qrcode) {
            barcode_gs1qrcode.margin.left = args_gs1qrcode.value;
        }
    });
    marginLeft_gs1qrcode.appendTo('#marginLeft_gs1qrcode');
    var marginRight_gs1qrcode = new ej.inputs.NumericTextBox({
        value: 0,
        step: 1,
        min: 0,
        max: 40,
        format: '###',
        change: function(args_gs1qrcode) {
            barcode_gs1qrcode.margin.right = args_gs1qrcode.value;
        }
    });
    marginRight_gs1qrcode.appendTo('#marginRight_gs1qrcode');
    var marginTop_gs1qrcode = new ej.inputs.NumericTextBox({
        value: 0,
        step: 1,
        min: 0,
        max: 40,
        format: '###',
        change: function(args_gs1qrcode) {
            barcode_gs1qrcode.margin.top = args_gs1qrcode.value;
        }
    });
    marginTop_gs1qrcode.appendTo('#marginTop_gs1qrcode');
    var marginBottom_gs1qrcode = new ej.inputs.NumericTextBox({
        value: 0,
        step: 1,
        min: 0,
        max: 40,
        format: '###',
        change: function(args_gs1qrcode) {
            barcode_gs1qrcode.margin.bottom = args_gs1qrcode.value;
        }
    });
    marginBottom_gs1qrcode.appendTo('#marginBottom_gs1qrcode');
    var downloadButton_gs1qrcode = new ej.buttons.Button({});
    downloadButton_gs1qrcode.appendTo('#downloadBtn_gs1qrcode');
    document.getElementById('downloadBtn_gs1qrcode').onclick = function() {
        barcode_gs1qrcode.exportImage('GS1QRCode', 'PNG');
    };
};
