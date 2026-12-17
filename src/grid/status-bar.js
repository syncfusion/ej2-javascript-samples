this.default = function () {
    var isInitial = true;
    var grid = new ej.grids.Grid({
        dataSource: window.bookingData,
        allowFiltering: true,
        filterSettings: {
            type: 'Excel',
            columns: [{ field: 'PaymentStatus', operator: 'equal', value: 'Paid' }]
        },
        allowSorting: true,
        allowSelection: true,
        pageSettings: { pageSize: 50 },
        selectionSettings: { type: 'Multiple', mode: 'Row' },
        enableStatusBar: true,
        clipMode: 'EllipsisWithTooltip',
        statusBarSettings: {
            items: [
                { key: 'totalRows', type: 'TotalRowCount' },
                { key: 'filteredRows', type: 'FilteredRowCount', position: 'Right' },
                { key: 'selectedCount', type: 'SelectedRowCount', position: 'Right' }
            ]
        },
        height: 400,
        columns: [
            { type: 'checkbox', width: 50 },
            { field: 'BookingID', headerText: 'Booking ID', width: 120, textAlign: 'Left', isPrimaryKey: true },
            { field: 'CustomerName', headerText: 'Customer Name', width: 160 },
            { field: 'PropertyArea', headerText: 'Property Area', width: 140 , clipMode: 'EllipsisWithTooltip'},
            { field: 'BookingDate', headerText: 'Booking Date', width: 140, format: 'yMd', textAlign: 'Right' },
            { field: 'Location', headerText: 'Location', width: 140 },
            { field: 'PaymentAmount', headerText: 'Payment Amount', width: 140, format: 'C2', textAlign: 'Right' },
            { field: 'PaymentStatus', headerText: 'Payment Status', width: 140 }
        ],
        dataBound: function () {
            if (isInitial) {
                grid.selectRows([0, 2, 5]);
                isInitial = false;
            }
        }
    });
    grid.appendTo('#Grid');
};