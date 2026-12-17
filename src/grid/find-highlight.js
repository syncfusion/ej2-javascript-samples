this.default = function () {
    var grid = new ej.grids.Grid({
        dataSource: window.projectData,
        toolbar: ['Find'],
        findSettings: { key: 'Design', caseSensitive: false },
        allowSorting: true,
        height: 400,
        columns: [
            { field: 'projectId', headerText: 'Project ID', width: 130, textAlign: 'Right' },
            { field: 'project', headerText: 'Project', width: 180 },
            { field: 'team', headerText: 'Team', width: 180 },
            { field: 'stage', headerText: 'Stage', width: 140 },
            { field: 'latestUpdate', headerText: 'Latest Update', width: 240 },
            { field: 'owner', headerText: 'Owner', width: 150 }
        ]
    });
    grid.appendTo('#Grid');
};