/* tslint:disable */
this.default = function() {
    var invalidMessage_gs1datamatrix = document.getElementById('invalid-message-gs1datamatrix'),
        symbolInfo_gs1datamatrix = document.getElementById('symbol-info-gs1datamatrix'),
        center_gs1datamatrix = document.querySelector('#barcode_gs1datamatrix').parentElement;

    function showInvalid_gs1datamatrix(args_gs1datamatrix) {
        invalidMessage_gs1datamatrix.textContent = args_gs1datamatrix.message;
        invalidMessage_gs1datamatrix.classList.add('visible');
        symbolInfo_gs1datamatrix.textContent = '';
    }
    var barcode_gs1datamatrix = new ej.barcodegenerator.DataMatrixGenerator({
        mode: 'SVG',
        value: '(01)09506000134369(17)280131(10)LOT001',
        displayText: {
            text: 'Healthcare Traceability',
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
        encoding: 'Auto',
        size: ej.barcodegenerator.DataMatrixSize.Auto,
        enableGS1: true,
        invalid: showInvalid_gs1datamatrix
    });
    barcode_gs1datamatrix.appendTo('#barcode_gs1datamatrix');

    function syncSymbolInfo_gs1datamatrix() {
        invalidMessage_gs1datamatrix.textContent = '';
        invalidMessage_gs1datamatrix.classList.remove('visible');
        symbolInfo_gs1datamatrix.textContent = '';
    }
    var barcodeValue_gs1datamatrix = new ej.inputs.TextBox({
        value: "(01)09506000134369(17)280131(10)LOT001",
        change: function(args_gs1datamatrix) {
            barcode_gs1datamatrix.value = args_gs1datamatrix.value.toString();
            syncSymbolInfo_gs1datamatrix();
        }
    });
    barcodeValue_gs1datamatrix.appendTo('#barcodeValue_gs1datamatrix');
    document.getElementById('barcodeValue_gs1datamatrix').addEventListener('keydown', function(event_gs1datamatrix) {
        if (event_gs1datamatrix.key === 'Enter') {
            event_gs1datamatrix.preventDefault();
        }
    });
    var barcodeWidth_gs1datamatrix = new ej.inputs.NumericTextBox({
        format: '###',
        value: 300,
        step: 2,
        min: 120,
        max: 900,
        change: function(args_gs1datamatrix) {
            if (args_gs1datamatrix.value > 0) {
                center_gs1datamatrix.style.width = args_gs1datamatrix.value + 'px';
                barcode_gs1datamatrix.width = args_gs1datamatrix.value + 'px';
            }
        }
    });
    barcodeWidth_gs1datamatrix.appendTo('#width_gs1datamatrix');
    var barcodeHeight_gs1datamatrix = new ej.inputs.NumericTextBox({
        format: '###',
        value: 250,
        step: 2,
        min: 100,
        max: 600,
        change: function(args_gs1datamatrix) {
            if (args_gs1datamatrix.value > 0) {
                center_gs1datamatrix.style.height = args_gs1datamatrix.value + 'px';
                barcode_gs1datamatrix.height = args_gs1datamatrix.value + 'px';
            }
        }
    });
    barcodeHeight_gs1datamatrix.appendTo('#height_gs1datamatrix');
    var displayText_gs1datamatrix = new ej.inputs.TextBox({
        value: 'Healthcare Traceability',
        change: function(args_gs1datamatrix) {
            barcode_gs1datamatrix.displayText.text = args_gs1datamatrix.value.toString();
        }
    });
    displayText_gs1datamatrix.appendTo('#displayText_gs1datamatrix');
    var textVisibility_gs1datamatrix = new ej.buttons.CheckBox({
        checked: true,
        change: function(args_gs1datamatrix) {
            barcode_gs1datamatrix.displayText.visibility = args_gs1datamatrix.checked;
        }
    });
    textVisibility_gs1datamatrix.appendTo('#textVisibility_gs1datamatrix');
    var svgMode_gs1datamatrix = new ej.buttons.CheckBox({
        checked: true,
        change: function(args_gs1datamatrix) {
            barcode_gs1datamatrix.mode = args_gs1datamatrix.checked ? 'SVG' : 'Canvas';
        }
    });
    svgMode_gs1datamatrix.appendTo('#svgMode_gs1datamatrix');
    var bgColor_gs1datamatrix = new ej.inputs.ColorPicker({
        value: '#ffffff',
        change: function(args_gs1datamatrix) {
            barcode_gs1datamatrix.backgroundColor = args_gs1datamatrix.currentValue.hex;
        }
    });
    bgColor_gs1datamatrix.appendTo('#bgColor_gs1datamatrix');
    var foreColor_gs1datamatrix = new ej.inputs.ColorPicker({
        value: '#000000',
        change: function(args_gs1datamatrix) {
            barcode_gs1datamatrix.foreColor = args_gs1datamatrix.currentValue.hex;
        }
    });
    foreColor_gs1datamatrix.appendTo('#foreColor_gs1datamatrix');
    var encodingData_gs1datamatrix = [{
        value: 'Auto',
        text: 'Auto'
    }, {
        value: 'ASCII',
        text: 'ASCII'
    }, {
        value: 'ASCIINumeric',
        text: 'ASCII Numeric'
    }];
    var encoding_gs1datamatrix = new ej.dropdowns.DropDownList({
        dataSource: encodingData_gs1datamatrix,
        value: 'Auto',
        change: function(args_gs1datamatrix) {
            if (args_gs1datamatrix.itemData) {
                barcode_gs1datamatrix.encoding = args_gs1datamatrix.itemData.value;
            }
        }
    });
    encoding_gs1datamatrix.appendTo('#encoding_gs1datamatrix');
    var dataMatrixSizeData_gs1datamatrix = [];
    Object.keys(ej.barcodegenerator.DataMatrixSize).forEach(function(sizeName_gs1datamatrix) {
        if (isNaN(Number(sizeName_gs1datamatrix))) {
            dataMatrixSizeData_gs1datamatrix.push({
                value: sizeName_gs1datamatrix,
                text: sizeName_gs1datamatrix === 'Auto' ? 'Auto' :
                    sizeName_gs1datamatrix.slice(4).replace('x', ' x ')
            });
        }
    });
    var dataMatrixSize_gs1datamatrix = new ej.dropdowns.DropDownList({
        dataSource: dataMatrixSizeData_gs1datamatrix,
        value: 'Auto',
        change: function(args_gs1datamatrix) {
            if (args_gs1datamatrix.itemData) {
                barcode_gs1datamatrix.size = ej.barcodegenerator.DataMatrixSize[args_gs1datamatrix.itemData.value];
            }
        }
    });
    dataMatrixSize_gs1datamatrix.appendTo('#size_gs1datamatrix');
    var marginLeft_gs1datamatrix = new ej.inputs.NumericTextBox({
        value: 10,
        step: 1,
        min: 0,
        max: 40,
        format: '###',
        change: function(args_gs1datamatrix) {
            barcode_gs1datamatrix.margin.left = args_gs1datamatrix.value;
        }
    });
    marginLeft_gs1datamatrix.appendTo('#marginLeft_gs1datamatrix');
    var marginRight_gs1datamatrix = new ej.inputs.NumericTextBox({
        value: 10,
        step: 1,
        min: 0,
        max: 40,
        format: '###',
        change: function(args_gs1datamatrix) {
            barcode_gs1datamatrix.margin.right = args_gs1datamatrix.value;
        }
    });
    marginRight_gs1datamatrix.appendTo('#marginRight_gs1datamatrix');
    var marginTop_gs1datamatrix = new ej.inputs.NumericTextBox({
        value: 10,
        step: 1,
        min: 0,
        max: 40,
        format: '###',
        change: function(args_gs1datamatrix) {
            barcode_gs1datamatrix.margin.top = args_gs1datamatrix.value;
        }
    });
    marginTop_gs1datamatrix.appendTo('#marginTop_gs1datamatrix');
    var marginBottom_gs1datamatrix = new ej.inputs.NumericTextBox({
        value: 10,
        step: 1,
        min: 0,
        max: 40,
        format: '###',
        change: function(args_gs1datamatrix) {
            barcode_gs1datamatrix.margin.bottom = args_gs1datamatrix.value;
        }
    });
    marginBottom_gs1datamatrix.appendTo('#marginBottom_gs1datamatrix');
    var downloadButton_gs1datamatrix = new ej.buttons.Button({});
    downloadButton_gs1datamatrix.appendTo('#downloadBtn_gs1datamatrix');
    document.getElementById('downloadBtn_gs1datamatrix').onclick = function() {
        barcode_gs1datamatrix.exportImage('GS1DataMatrix', 'PNG');
    };
};
