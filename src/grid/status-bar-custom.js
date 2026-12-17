this.default = function () {
    function createStatusPanel(label, className, count) {
        var panel = document.createElement('div');
        panel.className = 'market-summary-panel ' + className;

        var panelLabel = document.createElement('span');
        panelLabel.className = 'panel-label';
        panelLabel.textContent = label + ':';

        var panelValue = document.createElement('span');
        panelValue.className = 'panel-value';
        panelValue.textContent = count + ' Records';

        panel.appendChild(panelLabel);
        panel.appendChild(panelValue);
        return panel;
    }

    function totalRecordsTemplate(context) {
        return createStatusPanel('Total Data Count', 'market-summary', context.totalCount);
    }

    function filteredRecordsTemplate(context) {
        return createStatusPanel('Filtered Records', 'filtered-records', context.filteredCount);
    }

    function selectedRecordsTemplate(context) {
        var panel = document.createElement('div');
        panel.className = 'market-summary-panel selected-records';

        var panelLabel = document.createElement('span');
        panelLabel.className = 'panel-label';
        panelLabel.textContent = 'Selected Records:';
        panel.appendChild(panelLabel);

        var buttonElement = document.createElement('button');
        var selectedRowsButton = new ej.buttons.Button({
            content: 'Click Me',
            cssClass: 'selected-rows-button'
        });
        selectedRowsButton.appendTo(buttonElement);
        buttonElement.onclick = function () {
            console.log('Selected Row Count:', context.selectedCount);

            var eventLog = document.getElementById('EventLog');
            if (eventLog) {
                var eventMessage = document.createElement('div');
                eventMessage.className = 'console-message';
                eventMessage.textContent = 'Selected Row Count: ' + context.selectedCount;
                var separator = document.createElement('hr');
                eventLog.insertBefore(eventMessage, eventLog.firstChild);
                eventLog.insertBefore(separator, eventMessage.nextSibling);
            }
        };
        panel.appendChild(buttonElement);
        return panel;
    }

    var grid = new ej.grids.Grid({
        dataSource: window.marketStockData,
        height: 350,
        allowFiltering: true,
        filterSettings: { type: 'Excel' },
        allowSorting: true,
        allowSelection: true,
        selectionSettings: { mode: 'Row', type: 'Multiple' },
        enableStatusBar: true,
        statusBarSettings: {
            items: [
                {
                    key: 'totalCount',
                    type: 'Custom',
                    position: 'Left',
                    statusPanelParams: { template: totalRecordsTemplate }
                },
                {
                    key: 'filteredCount',
                    type: 'Custom',
                    position: 'Right',
                    statusPanelParams: { template: filteredRecordsTemplate }
                },
                {
                    key: 'selectedCount',
                    type: 'Custom',
                    position: 'Right',
                    statusPanelParams: { template: selectedRecordsTemplate }
                }
            ]
        },
        columns: [
            { type: 'checkbox', width: 50 },
            { field: 'StockId', headerText: 'Stock ID', isPrimaryKey: true, width: 100 },
            { field: 'Symbol', headerText: 'Symbol', width: 100 },
            { field: 'CompanyName', headerText: 'Company', width: 180 },
            { field: 'Country', headerText: 'Country', width: 120 },
            { field: 'Price', headerText: 'Price', format: 'C2', textAlign: 'Right', width: 90 },
            { field: 'Volume', headerText: 'Volume', format: 'N0', textAlign: 'Right', width: 100 }
        ]
    });
    grid.appendTo('#Grid');

    var clearButton = new ej.buttons.Button();
    clearButton.appendTo('#clear');

    document.getElementById('clear').onclick = function () {
        document.getElementById('EventLog').textContent = '';
    };
};