this.default = function () {
    var grid = new ej.grids.Grid({
        dataSource: window.sensorData,
        enableHighlightOnDataChange: true,
        highlightSettings: {
            flashDuration: 1000,
            fadeDuration: 1500
        },
        clipMode: 'EllipsisWithTooltip',
        allowPaging: true,
        pageSettings: { pageSize: 20, pageCount: 7 },
        height: 400,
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

    grid.appendTo('#FlashCellLive');

    var liveUpdateTimer;
    var liveUpdateSwitch = new ej.buttons.Switch({
        checked: true,
        change: function (args) {
            if (args.checked && !liveUpdateTimer) {
                liveUpdateTimer = setInterval(flashRandomCells, 70);
            } else if (!args.checked && liveUpdateTimer) {
                clearInterval(liveUpdateTimer);
                liveUpdateTimer = null;
            }
        }
    });
    liveUpdateSwitch.appendTo('#liveUpdateSwitch');
    liveUpdateTimer = setInterval(flashRandomCells, 70);

    var randomSeed = 2026;
    function getRandomIndex(length) {
        randomSeed = (randomSeed * 48271) % 2147483647;
        return randomSeed % length;
    }

    function flashRandomCells() {
        if (grid.isDestroyed) {
            clearInterval(liveUpdateTimer);
            liveUpdateTimer = null;
            return;
        }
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

        cells.slice(0, 1).forEach(function (cell) {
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
                        Math.round(currentValue + (3 * direction))
                    )
                );
            } else if (field === 'SignalStrength') {
                updatedValue = Math.round(currentValue + (5 * direction));
            } else {
                var change = getRandomIndex(10) + 1;
                updatedValue = Math.round(currentValue + (change * direction));
            }

            grid.setCellValue(sensorId, field, updatedValue);
        });
    }
};
