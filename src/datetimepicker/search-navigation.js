this.default = function () {
    var datetimepicker = new ej.calendars.DateTimePicker({
        placeholder: 'Type a date to navigate',
        format: 'M/d/yyyy h:mm a',
        enableSearchNavigation: true,
        searchNavigationDelay: 200
    });
    datetimepicker.appendTo('#datetimepicker');

    var delay = new ej.inputs.NumericTextBox({
        value: 200,
        min: 0,
        step: 100,
        format: '###.## ms',
        change: function (args) {
            datetimepicker.searchNavigationDelay = args.value;
        }
    });
    delay.appendTo('#searchDelay');
};
