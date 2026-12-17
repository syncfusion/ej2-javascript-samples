/**
 * Pivot Table Flat Layout Sample.
 */
var countries = ['Canada', 'France', 'Germany', 'United States', 'United Kingdom', 'Australia'];
var categories = {
    Bikes: ['Mountain Bikes', 'Road Bikes', 'Touring Bikes'],
    Accessories: ['Helmets', 'Tires and Tubes', 'Lights'],
    Clothing: ['Jerseys', 'Gloves', 'Shorts']
};
var sources = ['Online', 'Retail', 'Wholesale'];

function generateFlatData(count) {
    var data = [];
    var categoryNames = Object.keys(categories);
    for (var i = 0; i < count; i++) {
        var category = categoryNames[i % categoryNames.length];
        var products = categories[category];
        var units = (i * 7) % 25 + 1;
        var price = ((i * 13) % 90) + 10;
        data.push({
            OrderID: 10000 + i,
            Year: 'FY ' + (2021 + (i % 4)),
            Quarter: 'Q' + ((i % 4) + 1),
            Country: countries[i % countries.length],
            Category: category,
            Product: products[i % products.length],
            Source: sources[i % sources.length],
            Units: units,
            Amount: units * price
        });
    }
    return data;
}
var pivotObj;
var layoutSwitch;
this.default = function () {
    ej.base.enableRipple(false);
    var flatData = generateFlatData(5000);
    pivotObj = new ej.pivotview.PivotView({
        dataSourceSettings: {
            columns: [{ name: 'Year' }, { name: 'Quarter' }],
            rows: [{ name: 'Category', expandAll: true }, { name: 'Product', expandAll: true }, { name: 'Source' }],
            formatSettings: [{ name: 'Amount', format: 'C0' }],
            dataSource: flatData,
            expandAll: false,
            values: [{ name: 'Units', caption: 'Units Sold' },
            { name: 'Amount', caption: 'Sold Amount' }],
            filters: []
        },
        width: '100%',
        height: 450,
        showFieldList: true,
        showToolbar: true,
        toolbar: ['Layout', 'Export', 'GrandTotal', 'FieldList'],
        allowExcelExport: true,
        allowPdfExport: true,
        gridSettings: {
            columnWidth: ej.base.Browser.isDevice ? 100 : 120,
            layout: 'Flat'
        },
        flatSettings: {
            allowSorting: true,
            enableVirtualization: true,
            aggregates: [{
                columns: [{ field: 'Amount', type: 'Sum', format: 'C0' }]
            }],
            totalsPosition: 'Bottom'
        },
        dataBound: function () {
            if (layoutSwitch && layoutSwitch.checked !== (pivotObj.gridSettings.layout === 'Flat')) {
                layoutSwitch.checked = pivotObj.gridSettings.layout === 'Flat';
            }
        }
    });
    pivotObj.appendTo('#PivotView1');
    layoutSwitch = new ej.buttons.Switch({
        checked: true,
        cssClass: 'pivot-layout-switch',
        change: function (args) {
            var layout = args.checked ? 'Flat' : 'Compact';
            if (pivotObj.gridSettings.layout === layout) {
                return;
            }
            pivotObj.gridSettings.layout = layout;
            pivotObj.refresh();
        }
    });
    layoutSwitch.appendTo('#layout-switch');
};