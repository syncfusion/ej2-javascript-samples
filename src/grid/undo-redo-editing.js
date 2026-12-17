this.default = function () {

    var grid = new ej.grids.Grid({
        dataSource: window.shipmentDetails,
        editSettings: { allowEditing: true, allowAdding: true, allowDeleting: true, mode: 'Cell', enableUndoRedo: true },
        allowPaging: true,
        toolbar: ['Add', 'Delete', 'Update', 'Cancel', 'Undo', 'Redo'],
        allowSorting: true,
        allowFiltering: true,
        filterSettings: { type: 'CheckBox' },
        columns: [
            { field: 'ShipmentID', headerText: 'Shipment ID', width: 130, isPrimaryKey: true, validationRules: { required: true } },
            { field: 'ItemDescription', headerText: 'Item', width: 110 },
            { field: 'Quantity', headerText: 'Quantity', width: 100, editType: 'numericedit', textAlign: 'Right', validationRules: { required: true, min: 1 } },
            { field: 'Date', headerText: 'Shipped Date', width: 130, type: 'date', editType: 'datepickeredit', format: 'yMd', textAlign: 'Right' },
            { field: 'Status', headerText: 'Status', width: 120 },
            { field: 'WarehouseLocation', headerText: 'Location', width: 140 }
        ]
    });
    grid.appendTo('#UndoRedoEdit');
};