this.default = function () {
    var isInitialSelection = true;
    var grid = new ej.grids.Grid({
        dataSource: window.ticketdata,
        height: 350,
        allowSorting: true,
        allowFiltering: true,
        filterSettings: { type: 'Excel' },
        selectionSettings: { type: 'Multiple' },
        dataBound: function () {
            if (!isInitialSelection) {
                return;
            }
            isInitialSelection = false;
            var rowIndexes = [];
            for (var index = 0; index < window.ticketdata.length; index++) {
                if(window.ticketdata[index].Priority === 'Urgent')
                    rowIndexes.push(index);
            }
            grid.selectRows(rowIndexes);
        },
        columns: [
            { type: 'checkbox', width: 30 },
            { field: 'TicketID', headerText: 'Ticket ID', width: 100, textAlign: 'Right', isPrimaryKey: true },
            { field: 'Title', headerText: 'Title', width: 250 },
            { field: 'Priority', headerText: 'Priority', width: 100 },
            { field: 'Assignee', headerText: 'Assignee', width: 120 },
            { field: 'Category', headerText: 'Category', width: 110 },
            { field: 'Status', headerText: 'Status', width: 120 },
            { field: 'TypeofRequest', headerText: 'Type of Request', width: 180 }
        ],
        isRowNonDeselectable: function (data) {
            if (data.Priority === 'Urgent') {
                return true;
            }
            return false;
        }
    });
    grid.appendTo('#PreventDeselection');
};