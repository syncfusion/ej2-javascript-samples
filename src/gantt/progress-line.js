this.default = function () {
    var ganttChart = new ej.gantt.Gantt({
        dataSource: window.progressLineData,
        height: '650px',
        rowHeight: 46,
        taskbarHeight: 25,
        taskFields: {
            id: 'TaskID',
            name: 'TaskName',
            parentID: 'ParentID',
            startDate: 'StartDate',
            duration: 'Duration',
            progress: 'Progress',
            milestone: 'Milestone',
            dependency: 'Predecessor'
        },
        editSettings: {
            allowAdding: true,
            allowEditing: true,
            allowDeleting: true,
            allowTaskbarEditing: true,
            showDeleteConfirmDialog: true
        },
        progressLine: {
            statusDate: new Date('06/16/2026')
        },
        labelSettings: {
            taskLabel: '${Progress}%'
        },
        columns: [
            { field: 'TaskID', width: 80 },
            { field: 'TaskName', headerText: 'Name', width: 260 },
            { field: 'StartDate' },
            { field: 'Duration' },
            { field: 'Predecessor' },
            { field: 'Progress' }
        ],
        treeColumnIndex: 1,
        splitterSettings: {
            columnIndex: 2
        },
        projectStartDate: new Date('05/31/2026'),
        projectEndDate: new Date('08/01/2026')
    });
    ganttChart.appendTo('#ProgressLine');
};
