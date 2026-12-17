this.default = function () {
    var gantt = new ej.gantt.Gantt({
        dataSource: window.stackedHeaderData,
        renderBaseline: true,
        taskFields: {
            id: 'TaskID',
            name: 'TaskName',
            startDate: 'StartDate',
            endDate: 'EndDate',
            duration: 'Duration',
            progress: 'Progress',
            baselineStartDate: 'BaselineStartDate',
            baselineEndDate: 'BaselineEndDate',
            baselineDuration: 'BaselineDuration',
            child: 'subtasks'
        },
        columns: [
            {
                headerText: 'Task Information',
                width: 450,
                textAlign: 'Center',
                columns: [
                    { field: 'TaskID', headerText: 'Task ID', width: 80 },
                    { field: 'TaskName', headerText: 'Task Name', width: 250 }
                ]
            },
            {
                headerText: 'Schedule Date',
                width: 240,
                textAlign: 'Center',
                columns: [
                    { field: 'StartDate', headerText: 'Start Date', width: 120 },
                    { field: 'EndDate', headerText: 'End Date', width: 120 }
                ]
            },
            {
                headerText: 'Baseline',
                width: 300,
                textAlign: 'Center',
                columns: [
                    { field: 'BaselineStartDate', headerText: 'Start Date', width: 150 },
                    { field: 'BaselineEndDate', headerText: 'End Date', width: 150 }
                ]
            },
            { field: 'Progress', headerText: 'Progress', width: 110 }
        ],
        treeColumnIndex: 1,
        splitterSettings: { columnIndex: 4 },
        allowSelection: true,
        allowResizing: true,
        includeWeekend: true,
        rowHeight: 46,
        taskbarHeight: 24,
        height: '550px',
        projectStartDate: new Date('01/04/2026'),
        projectEndDate: new Date('03/15/2026')
    });
    gantt.appendTo('#StackedHeader');
};
