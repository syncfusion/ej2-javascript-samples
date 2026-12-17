this.default = function () {
    var datepicker = new ej.calendars.DatePicker({
        placeholder: 'Type a date to navigate',
        format: 'M/d/yyyy',
        enableSearchNavigation: true,
        searchNavigationDelay: 200
    });
    datepicker.appendTo('#datepicker');

    var delay = new ej.inputs.NumericTextBox({
        value: 200,
        min: 0,
        step: 100,
        format: '###.## ms',
        change: function (args) {
            datepicker.searchNavigationDelay = args.value;
        }
    });
    delay.appendTo('#searchDelay');
};
