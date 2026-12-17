this.default = function () {
    var ganttChart;
    ganttChart = new ej.gantt.Gantt({
        dataSource: window.customAggregateData,
        height: '640px',
        aggregates: [
            {
                showChildSummary: true,
                columns: [
                    {
                        field: 'PlannedBudget',
                        columnName: 'PlannedBudget',
                        type: 'Sum',
                        format: 'C0',
                        footerTemplate: 'Planned: $${Sum}'
                    },
                    {
                        field: 'ActualCost',
                        columnName: 'ActualCost',
                        type: 'Sum',
                        format: 'C0',
                        footerTemplate: 'Actual: $${Sum}'
                    }
                ]
            },
            {
                showChildSummary: true,
                columns: [
                    {
                        field: 'ActualCost',
                        columnName: 'ActualCost',
                        type: 'Custom',
                        customAggregate: budgetUtilizationAggregate,
                        footerTemplate: 'Utilization: ${Custom}%'
                    }
                ]
            }
        ],
        taskFields: {
            id: 'TaskID',
            name: 'TaskName',
            parentID: 'ParentID',
            startDate: 'StartDate',
            duration: 'Duration',
            progress: 'Progress',
            dependency: 'Predecessor'
        },
        allowPdfExport: true,
        toolbar: ['Add', 'Edit', 'Update', 'Delete', 'Cancel', 'PdfExport'],
        toolbarClick: function (args) {
            if (args.item.id === 'CustomAggregateColumn_pdfexport') {
                ganttChart.pdfExport();
            }
        },
        allowFiltering: true,
        allowSorting: true,
        columns: [
            { field: 'TaskID', width: 80 },
            { field: 'TaskName', headerText: 'Name', width: 240 },
            { field: 'PlannedBudget', headerText: 'Planned Budget', format: 'C0', width: 170 },
            { field: 'ActualCost', headerText: 'Actual Cost', format: 'C0', width: 170 },
            { field: 'StartDate' },
            { field: 'Duration' },
            { field: 'Progress' },
            { field: 'Predecessor' }
        ],
        treeColumnIndex: 1,
        splitterSettings: {
            columnIndex: 4
        },
        labelSettings: {
            taskLabel: 'Progress',
            rightLabel: 'TaskName'
        },
        projectStartDate: new Date('12/30/2025'),
        projectEndDate: new Date('05/30/2026')
    });
    ganttChart.appendTo('#CustomAggregateColumn');

    function budgetUtilizationAggregate(data) {
        var records = data.result || data;
        var plannedBudget = 0;
        var actualCost = 0;
        for (var i = 0; i < records.length; i++) {
            if (records[i].isSummaryRow) {
                continue;
            }
            plannedBudget += records[i].PlannedBudget || 0;
            actualCost += records[i].ActualCost || 0;
        }
        return plannedBudget > 0 ? ((actualCost / plannedBudget) * 100).toFixed(1) : '0.0';
    }
};
