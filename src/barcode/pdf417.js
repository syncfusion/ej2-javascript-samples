/* tslint:disable */
this.default = function () {

    var invalidMessage = document.getElementById('invalid-message');
    var symbolInfo = document.getElementById('symbol-info');
    var center = document.querySelector('.centercontrol');

    function showInvalid(args) {
        invalidMessage.textContent = args.message;
        invalidMessage.classList.add('visible');
        symbolInfo.textContent = '';
    }

    function showSymbol() {
        var info = barcode.symbolInfo;
        if (!info) {
            return;
        }
        invalidMessage.textContent = '';
        invalidMessage.classList.remove('visible');
        symbolInfo.textContent = info.rows + ' rows x ' + info.columns + ' columns, error correction level ' +
            info.errorCorrectionLevel + '.';
    }

    function applyRowsAndColumns() {
        var rows = rowsInput.value;
        var columns = columnsInput.value;
        if (isNaN(rows) || isNaN(columns)) {
            return;
        }
        // 1 and 2 are inside the input range but are not valid PDF417 row counts.
        if (rows === 1 || rows === 2) {
            showInvalid({ message: 'The number of rows must be 0 (auto) or 3-90, and enough to hold the value.' });
            return;
        }
        // Each axis can be in range while the symbol still exceeds 928 codewords.
        if (rows > 0 && columns > 0 && rows * columns > 928) {
            showInvalid({ message: 'Rows x columns must not exceed 928 codewords.' });
            return;
        }
        barcode.rows = rows;
        barcode.columns = columns;
        showSymbol();
    }

    //Initializes barcode control
    var barcode = new ej.barcodegenerator.PDF417Generator({
        mode: 'SVG',
        value: 'INV|SKU=ITEM-001245|ITEM=BARCODE_SCANNER|CATEGORY=ELECTRONICS|BATCH=B20261008|SERIAL=SN004582|LOCATION=WAREHOUSE-A3-RACK-07|QUANTITY=25|RECEIVED=2026-10-08|STATUS=AVAILABLE',
        displayText: { text: 'Inventory Tag', visibility: true },
        errorCorrectionLevel: ej.barcodegenerator.PDF417ErrorCorrectionLevel.Auto,
        compactionMode: 'Auto',
        width: '400px',
        height: '300px',
        rowHeightRatio: 3,
        isCompact: false,
        backgroundColor: '#ffffff',
        foreColor: '#000000',
        invalid: showInvalid
    });
    barcode.appendTo('#barcode_pdf417');
    showSymbol();

    var barcodeValue = new ej.inputs.TextBox({
        value: 'INV|SKU=ITEM-001245|ITEM=BARCODE_SCANNER|CATEGORY=ELECTRONICS|BATCH=B20261008|SERIAL=SN004582|LOCATION=WAREHOUSE-A3-RACK-07|QUANTITY=25|RECEIVED=2026-10-08|STATUS=AVAILABLE',
        change: function (args) {
            barcode.value = args.value.toString();
            displayText.value = args.value.toString();
            showSymbol();
        }
    });
    barcodeValue.appendTo('#barcodeValue_pdf417');

    var barcodeWidth = new ej.inputs.NumericTextBox({
        enabled: true, format: '###.##',
        value: 400, step: 2, min: 350, max: 450,
        change: function (args) {
            if (!isNaN(args.value) && args.value > 0) {
                center.style.width = args.value + 'px';
                barcode.width = args.value.toString();
                showSymbol();
            }
        }
    });
    barcodeWidth.appendTo('#width_pdf417');

    var input = document.getElementById("barcodeValue_pdf417");
    input.addEventListener('keydown', function (e) {
        if (e.key === 'Enter') {
            e.preventDefault();
        }
    });

    var textVisibility = new ej.buttons.CheckBox({
        checked: true,
        change: function (args) {
            barcode.displayText.visibility = args.checked;
            showSymbol();
        }
    });
    textVisibility.appendTo('#textVisibility_pdf417');

    var barcodeHeight = new ej.inputs.NumericTextBox({
        enabled: true, format: '###.##',
        value: 300, step: 2, min: 250, max: 350,
        change: function (args) {
            if (!isNaN(args.value) && args.value > 0) {
                center.style.height = args.value + 'px';
                barcode.height = args.value.toString();
                showSymbol();
            }
        }
    });
    barcodeHeight.appendTo('#height_pdf417');

    var rowsInput = new ej.inputs.NumericTextBox({
        enabled: true, format: '###',
        value: 31, step: 1, min: 0, max: 90,
        change: applyRowsAndColumns
    });
    rowsInput.appendTo('#rows_pdf417');

    var columnsInput = new ej.inputs.NumericTextBox({
        enabled: true, format: '###',
        value: 4, step: 1, min: 0, max: 30,
        change: applyRowsAndColumns
    });
    columnsInput.appendTo('#columns_pdf417');

    var isCompact = new ej.buttons.CheckBox({
        checked: false,
        change: function (args) {
            barcode.isCompact = args.checked;
            showSymbol();
        }
    });
    isCompact.appendTo('#isCompact_pdf417');

    var bgColor = new ej.inputs.ColorPicker({
        value: '#ffffff',
        change: function (args) {
            barcode.backgroundColor = args.currentValue.hex;
            showSymbol();
        }
    });
    bgColor.appendTo('#bgColor_pdf417');

    var foreColor = new ej.inputs.ColorPicker({
        value: '#000000',
        change: function (args) {
            barcode.foreColor = args.currentValue.hex;
            showSymbol();
        }
    });
    foreColor.appendTo('#foreColor_pdf417');

    var rowHeightRatio = new ej.inputs.NumericTextBox({
        enabled: true, format: '###.##',
        value: 3, step: 1,
        min: 3, max: 10,
        change: function (args) {
            if (!isNaN(args.value)) {
                barcode.rowHeightRatio = args.value;
                showSymbol();
            }
        }
    });
    rowHeightRatio.appendTo('#rowHeightRatio_pdf417');

    var errorCorrectionLevel = [
        { value: 'Auto', text: 'Auto' },
        { value: 'Level0', text: 'Level 0' },
        { value: 'Level1', text: 'Level 1' },
        { value: 'Level2', text: 'Level 2' },
        { value: 'Level3', text: 'Level 3' },
        { value: 'Level4', text: 'Level 4' },
        { value: 'Level5', text: 'Level 5' },
        { value: 'Level6', text: 'Level 6' },
        { value: 'Level7', text: 'Level 7' },
        { value: 'Level8', text: 'Level 8' },
    ];
    var errorCorrection = new ej.dropdowns.DropDownList({
        dataSource: errorCorrectionLevel,
        value: 'Auto',
        change: function (args) {
            barcode.errorCorrectionLevel = ej.barcodegenerator.PDF417ErrorCorrectionLevel[args.itemData.value];
            showSymbol();
        }
    });
    errorCorrection.appendTo('#errorCorrection_pdf417');

    var compactionModeData = [
        { value: 'Auto', text: 'Auto' },
        { value: 'Text', text: 'Text' },
        { value: 'Numeric', text: 'Numeric' },
        { value: 'Byte', text: 'Byte' },
    ];
    var compactionModeDropDown = new ej.dropdowns.DropDownList({
        dataSource: compactionModeData,
        value: 'Auto',
        change: function (args) {
            barcode.compactionMode = (args.itemData.value.toString());
            showSymbol();
        }
    });
    compactionModeDropDown.appendTo('#compactionMode_pdf417');

    var displayText = new ej.inputs.TextBox({
        value: 'Inventory Tag',
        change: function (args) {
            barcode.displayText.text = args.value.toString();
            showSymbol();
        }
    });
    displayText.appendTo('#displayText_pdf417');

    var downloadButton = new ej.buttons.Button({});
    downloadButton.appendTo('#downloadBtn_pdf417');
    document.getElementById('downloadBtn_pdf417').onclick = function () {
        barcode.exportImage("PDF417", 'PNG');
    };
    var sizeModeData = [
        { value: 'Fit', text: 'Fit' },
        { value: 'XDimension', text: 'XDimension' }
    ];

    var xDimensionQrCode = new ej.inputs.NumericTextBox({
        format: '###.##',
        value: 2,
        step: 1,
        min: 1,
        change: function (args) {
            if (args.value === null) {
                return;
            }

            barcode.setProperties({
                xDimension: Number(args.value)
            });

            barcode.dataBind();
        }
    });
    xDimensionQrCode.appendTo('#xDimension_pdf417');

    var sizeModeQrCode = new ej.dropdowns.DropDownList({
        dataSource: sizeModeData,
        fields: {
            value: 'value',
            text: 'text'
        },
        value: 'Fit',
        change: function (args) {
            barcode.setProperties({
                sizeMode: args.value,
                xDimension: Number(xDimensionQrCode.value)
            });

            barcode.dataBind();
        }
    });
    sizeModeQrCode.appendTo('#sizeMode_pdf417');
};