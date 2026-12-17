this.default = function () {

    var grid = new ej.grids.Grid({
        dataSource: window.orderRecordsData,
        allowSorting: true,
        allowFiltering: true,
        filterSettings: { type: 'Excel' },
        allowQueryFilter: true,
        allowAdvancedFiltering: true,
        height: 400,
        columns: [
            { field: 'OrderID', headerText: 'Order ID', width: 100, isPrimaryKey: true, textAlign: 'Right' },
            { field: 'CustomerName', headerText: 'Customer Name', width: 130 },
            { field: 'Product', headerText: 'Product', width: 115 },
            { field: 'Status', headerText: 'Status', width: 100 },
            { field: 'Region', headerText: 'Region', width: 80 },
            { field: 'OrderDate', headerText: 'Order Date', width: 100, format: 'yMd', textAlign: 'Right' },
            { field: 'Amount', headerText: 'Amount', width: 125, format: 'C2', textAlign: 'Right' }
        ]
    });
    grid.appendTo('#Grid');
};