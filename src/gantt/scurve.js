this.default = function () {
    var ganttChart = new ej.gantt.Gantt({
        dataSource: window.sCurveData,
        height: '650px',
        rowHeight: 46,
        taskbarHeight: 25,
        taskFields: {
            id: 'TaskID',
            name: 'TaskName',
            startDate: 'StartDate',
            duration: 'Duration',
            progress: 'Progress',
            dependency: 'Predecessor',
            child: 'subtasks'
        },
        sCurveSettings: {
            visible: true,
            dataSet: [
                { field: 'Progress' },
                { field: 'Duration' }
            ]
        },
        columns: [
            { field: 'TaskID', width: 80 },
            { field: 'TaskName', headerText: 'Name', width: 250 },
            { field: 'StartDate' },
            { field: 'Duration' },
            { field: 'Predecessor' },
            { field: 'Progress' }
        ],
        treeColumnIndex: 1,
        splitterSettings: {
            columnIndex: 2
        },
        projectStartDate: new Date('10/04/2026'),
        projectEndDate: new Date('01/09/2027')
    });
    ganttChart.appendTo('#SCurve');
};
