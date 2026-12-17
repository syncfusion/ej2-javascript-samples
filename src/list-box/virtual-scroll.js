/**
 * ListBox Virtualization Sample
 */

this.default = function () {
    // Inject the VirtualScroll module into the ListBox.
    ej.dropdowns.ListBox.Inject(ej.dropdowns.VirtualScroll);

    var firstNames = [
        'John', 'Emma', 'Michael', 'Sophia', 'Daniel', 'Olivia', 'James', 'Ava',
        'William', 'Isabella', 'Benjamin', 'Mia', 'Lucas', 'Charlotte', 'Henry',
        'Amelia', 'Alexander', 'Harper', 'Ethan', 'Evelyn', 'Noah', 'Abigail',
        'Liam', 'Ella', 'Mason'
    ];

    var lastNames = [
        'Anderson', 'Wilson', 'Brown', 'Davis', 'Miller', 'Moore', 'Taylor',
        'Thomas', 'Jackson', 'White', 'Harris', 'Martin', 'Thompson', 'Garcia',
        'Martinez', 'Robinson', 'Clark', 'Lewis', 'Lee', 'Walker', 'Hall',
        'Allen', 'Young', 'King', 'Scott'
    ];

    // define the array of employee records
    var records = [];
    for (var i = 1; i <= 150; i++) {
        records.push({
            id: 'emp' + i,
            text: firstNames[(i - 1) % firstNames.length] + ' ' + lastNames[Math.floor((i - 1) / firstNames.length) % lastNames.length]
        });
    }

    // initialize the ListBox component with virtualization enabled
    var localObj = new ej.dropdowns.ListBox({
        dataSource: records,
        fields: { text: 'text', value: 'id' },
        enableVirtualization: true,
        height: '300px'
    });
    localObj.appendTo('#local');
};
