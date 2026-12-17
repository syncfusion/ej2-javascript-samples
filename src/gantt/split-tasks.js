this.default = function () {
    var ganttChart = new ej.gantt.Gantt({
        dataSource: window.splitTasksData,
        taskFields: {
            id: 'TaskID',
            name: 'TaskName',
            startDate: 'StartDate',
            endDate: 'EndDate',
            duration: 'Duration',
            progress: 'Progress',
            dependency: 'Predecessor',
            child: 'subtasks',
            segments: 'Segments'
        },
        editSettings: {
            allowAdding: true,
            allowEditing: true,
            allowDeleting: true,
            allowTaskbarEditing: true,
            showDeleteConfirmDialog: true
        },
        columns: [
            { field: 'TaskID', width: 80 },
            { field: 'TaskName', headerText: 'Job Name', width: '250', clipMode: 'EllipsisWithTooltip' },
            { field: 'StartDate' },
            { field: 'EndDate' },
            { field: 'Duration' },
            { field: 'Progress' },
            { field: 'Predecessor' }
        ],
        toolbar: ['Add', 'Edit', 'Update', 'Delete', 'Cancel', 'ExpandAll', 'CollapseAll'],
        enableContextMenu: true,
        allowSelection: true,
        tooltipSettings: {
            showTooltip: true,
            showSegmentTooltip: true
        },
        height: '650px',
        rowHeight: 46,
        taskbarHeight: 25,
        treeColumnIndex: 1,
        highlightWeekends: true,
        splitterSettings: {
            position: "35%"
        },
        labelSettings: {
            leftLabel: 'TaskName',
            taskLabel: '${Progress}%'
        },
        projectStartDate: new Date('01/29/2025'),
        projectEndDate: new Date('04/20/2025')
    });
    ganttChart.appendTo('#SplitTasks');

    var segmentTooltip = new ej.buttons.Switch({
        value: 'segmentTooltip',
        checked: true,
        change: function (args) {
            ganttChart.tooltipSettings.showSegmentTooltip = args.checked;
        }
    });
    segmentTooltip.appendTo('#segmentTooltip');
};
