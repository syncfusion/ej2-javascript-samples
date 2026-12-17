this.default = function () {
    var ganttChart = new ej.gantt.Gantt({
        dataSource: window.rollupTaskData,
        height: '650px',
        rowHeight: 50,
        taskbarHeight: 25,
        showRollups: true,
        taskFields: {
            id: 'TaskID',
            name: 'TaskName',
            parentID: 'ParentID',
            startDate: 'StartDate',
            duration: 'Duration',
            dependency: 'Predecessor',
            progress: 'Progress',
            milestone: 'Milestone',
            isRollup: 'isRollup',
            expandState: 'isExpanded'
        },
        columns: [
            { field: 'TaskID', width: 80 },
            { field: 'TaskName', headerText: 'Name', width: 250 },
            { field: 'isRollup', headerText: 'Rollup', width: 80 },
            { field: 'StartDate' },
            { field: 'Duration' }
        ],
        treeColumnIndex: 1,
        splitterSettings: {
            columnIndex: 3
        },
        labelSettings: {
            taskLabel: '${Progress}%',
            rightLabel: 'TaskName'
        },
        projectStartDate: new Date('03/01/2026'),
        projectEndDate: new Date('03/31/2026')
    });
    ganttChart.appendTo('#RollupTask');
};
