this.default = function () {
    var grid = new ej.grids.Grid({
        dataSource: window.bankingPortfolioData,
        height: 400,
        allowSorting: true,
        allowFiltering: true,
        filterSettings: { type: 'CheckBox' },
        allowPaging: true,
        pageSettings: { pageSize: 20 },
        allowGrouping: true,
        groupSettings: { defaultExpanded: 1, columns: ['state', 'portfolioType'] },
        columns: [
            { field: 'accountId', headerText: 'Account ID', width: 150, isPrimaryKey: true },
            { field: 'fullName', headerText: 'Full Name', width: 180 },
            { field: 'state', headerText: 'State', width: 160 },
            { field: 'portfolioType', headerText: 'Portfolio Type', width: 160 },
            { field: 'balanceUsd', headerText: 'Balance (USD)', width: 150, format: 'C2', textAlign: 'Right' },
            { field: 'ytdReturnPct', headerText: 'YTD Return (%)', width: 150, format: 'P2', textAlign: 'Right' },
            { field: 'riskLevel', headerText: 'Risk Level', width: 130 }
        ]
    });
    grid.appendTo('#Grid');
};
