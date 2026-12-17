this.default = function () {
    var grid = new ej.grids.Grid({
        dataSource: window.sensorData,
        enableHighlightOnDataChange: true,
        highlightSettings: {
            flashDuration: 300,
            fadeDuration: 800
        },
        clipMode: 'EllipsisWithTooltip',
        editSettings: { allowEditing: true, allowAdding: true, allowDeleting: true, mode: 'Cell' },
        toolbar: ['Add', 'Delete', 'Update', 'Cancel'],
        allowPaging: true,
        pageSettings: { pageSize: 20, pageCount: 7 },
        height: 400,
        actionBegin: function (args) {
            if (args.requestType === 'beginEdit' || args.requestType === 'add') {
                setFlashButtonsDisabled(true);
            }
        },
        actionComplete: function (args) {
            if (args.requestType === 'save' || args.requestType === 'cancel') {
                setFlashButtonsDisabled(false);
            }
        },
        columns: [
            { field: 'SensorID', headerText: 'Sensor ID', width: 100, textAlign: 'Right', isPrimaryKey: true, enableHighlightOnDataChange: false, validationRules: { required: true } },
            { field: 'Location', headerText: 'Location', width: 110, clipMode: 'EllipsisWithTooltip' },
            { field: 'Temperature', headerText: 'Temperature (°C)', width: 150, textAlign: 'Right', format: 'N2', clipMode: 'EllipsisWithTooltip' },
            { field: 'Pressure', headerText: 'Pressure', width: 100, textAlign: 'Right', format: 'N2', clipMode: 'EllipsisWithTooltip' },
            { field: 'Humidity', headerText: 'Humidity (%)', width: 100, textAlign: 'Right', format: 'N0', clipMode: 'EllipsisWithTooltip' },
            { field: 'Voltage', headerText: 'Voltage (V)', width: 90, textAlign: 'Right', format: 'N2', clipMode: 'EllipsisWithTooltip' },
            { field: 'Current', headerText: 'Current (A)', width: 90, textAlign: 'Right', format: 'N2', clipMode: 'EllipsisWithTooltip' },
            { field: 'SignalStrength', headerText: 'Signal Strength', width: 120, textAlign: 'Right', format: 'N0', clipMode: 'EllipsisWithTooltip' }
        ]
    });

    grid.appendTo('#HighlightCell');

    var flashSingleCellBtn = new ej.buttons.Button({ cssClass: 'e-primary' }, '#flashSingleCell');
    var flashMultipleRowsBtn = new ej.buttons.Button({ cssClass: 'e-primary' }, '#flashMultipleRows');
    var flashMultipleColumnsBtn = new ej.buttons.Button({ cssClass: 'e-primary' }, '#flashMultipleColumns');
    var flashRandomCellsBtn = new ej.buttons.Button({ cssClass: 'e-primary' }, '#flashRandomCells');
    var flashButtons = [
        flashSingleCellBtn,
        flashMultipleRowsBtn,
        flashMultipleColumnsBtn,
        flashRandomCellsBtn
    ];

    function setFlashButtonsDisabled(disabled) {
        flashButtons.forEach(function (button) {
            button.disabled = disabled;
            button.dataBind();
        });
    }

    flashSingleCellBtn.element.onclick = flashSingleCell;
    flashMultipleRowsBtn.element.onclick = flashMultipleRows;
    flashMultipleColumnsBtn.element.onclick = flashMultipleColumns;
    flashRandomCellsBtn.element.onclick = flashRandomCells;

    function flashSingleCell() {
        grid.flashCells({
            rowNodes: [1],
            columns: ['Pressure'],
            highlightSettings: {
                flashDuration: 400,
                fadeDuration: 900
            }
        });
    }

    function flashMultipleRows() {
        grid.flashCells({
            rowNodes: [1,4],
            highlightSettings: {
                flashDuration: 500,
                fadeDuration: 1000
            }
        });
    }

    function flashMultipleColumns() {
        grid.flashCells({
            columns: ['Voltage', 'Current'],
            highlightSettings: {
                flashDuration: 500,
                fadeDuration: 1000
            }
        });
    }

    var randomSeed = 2026;
    function getRandomIndex(length) {
        randomSeed = (randomSeed * 48271) % 2147483647;
        return randomSeed % length;
    }

    function flashRandomCells() {
        var numericFields = [
            'Temperature',
            'Pressure',
            'Humidity',
            'Voltage',
            'Current',
            'SignalStrength'
        ];

        var currentRows = grid.currentViewData;

        if (!currentRows.length) {
            return;
        }

        var cells = [];

        for (var rowIndex = 0; rowIndex < currentRows.length; rowIndex++) {
            for (var fieldIndex = 0; fieldIndex < numericFields.length; fieldIndex++) {
                cells.push({
                    rowIndex: rowIndex,
                    field: numericFields[fieldIndex]
                });
            }
        }

        // Fisher-Yates shuffle using seeded random generator.
        for (var index = cells.length - 1; index > 0; index--) {
            var swapIndex = getRandomIndex(index + 1);

            var temp = cells[index];
            cells[index] = cells[swapIndex];
            cells[swapIndex] = temp;
        }

        cells.slice(0, 8).forEach(function (cell) {
            var record = currentRows[cell.rowIndex];
            var sensorId = record.SensorID;
            var field = cell.field;
            var currentValue = Number(record[field]);
            var direction = getRandomIndex(2) === 0 ? -1 : 1;
            var updatedValue;

            if (field === 'Humidity') {
                updatedValue = Math.max(
                    0,
                    Math.min(
                        100,
                        currentValue + (3 * direction)
                    )
                );
            } else if (field === 'SignalStrength') {
                updatedValue = currentValue + (5 * direction);
            } else {
                var delta = parseFloat(
                    (((getRandomIndex(150) + 1) / 100) * direction).toFixed(2)
                );

                updatedValue = parseFloat(
                    (currentValue + delta).toFixed(2)
                );
            }

            grid.setCellValue(sensorId, field, updatedValue);
        });
    }

};
