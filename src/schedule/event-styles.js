/** Available event styles. */
var STYLES = [
    'filled', 'bordered', 'traced', 'outlined', 'tonal',
    'indented', 'rounded', 'line', 'dashed'
];

/** Resource rows. */
var resources = [
    { id: 1, name: 'Angelo', EventColor:'#f44336', StyleColor: 'red' },
    { id: 2, name: 'Celia', EventColor:'#2196F3', StyleColor: 'blue' },
    { id: 3, name: 'Dan', EventColor:'#4CAF50', StyleColor: 'green' },
    { id: 4, name: 'Emilia', EventColor:'#FF9800', StyleColor: 'orange' },
    { id: 5, name: 'Gloria', EventColor:'#9C27B0', StyleColor: 'purple' },
    { id: 6, name: 'Hitesh', EventColor:'#009688', StyleColor: 'teal' }
];

var today = new Date();
function at(h, m) {
    m = m || 0;
    return new Date(today.getFullYear(), today.getMonth(), today.getDate(), h, m);
}

var events = [
    { Id: 1, Subject: 'Kick-off', StartTime: at(8), EndTime: at(10), ResourceId: 1 },
    { Id: 2, Subject: 'Design review', StartTime: at(11), EndTime: at(13), ResourceId: 1 },
    { Id: 3, Subject: 'Sprint planning', StartTime: at(9), EndTime: at(11, 30), ResourceId: 2 },
    { Id: 4, Subject: 'Client call', StartTime: at(13), EndTime: at(14, 30), ResourceId: 2 },
    { Id: 5, Subject: 'Workshop', StartTime: at(8, 30), EndTime: at(12), ResourceId: 3 },
    { Id: 6, Subject: 'Retro', StartTime: at(14), EndTime: at(16), ResourceId: 3 },
    { Id: 7, Subject: 'Onboarding', StartTime: at(10), EndTime: at(12), ResourceId: 4 },
    { Id: 8, Subject: 'QA session', StartTime: at(13), EndTime: at(15), ResourceId: 4 },
    { Id: 9, Subject: 'Support', StartTime: at(9), EndTime: at(12), ResourceId: 5 },
    { Id: 10, Subject: 'Release prep', StartTime: at(15), EndTime: at(17), ResourceId: 5 },
    { Id: 11, Subject: 'Demo', StartTime: at(10, 30), EndTime: at(12), ResourceId: 6 },
    { Id: 12, Subject: 'Planning', StartTime: at(14), EndTime: at(16, 30), ResourceId: 6 }
];

/**
 * Schedule event styles sample
 */

this.default = function () {
    ej.schedule.Schedule.Inject(ej.schedule.TimelineViews, ej.schedule.TimelineMonth, ej.schedule.Resize, ej.schedule.DragAndDrop);

    // Scheduler-level options (one style for all events)
    var eventStyle = 'bordered';

    var scheduleObj = new ej.schedule.Schedule({
        height: '650px',
        cssClass: 'event-style',
        width: '100%',
        selectedDate: new Date(),
        currentView: 'TimelineDay',
        views: ['TimelineDay', 'TimelineWeek'],
        startHour: '07:00',
        endHour: '19:00',
        timeScale: { enable: true, interval: 60, slotCount: 2 },
        eventSettings: {
            dataSource: events,
            fields: {
                id: 'Id', subject: { name: 'Subject' },
                startTime: { name: 'StartTime' }, endTime: { name: 'EndTime' }
            }
        },
        group: { resources: ['Resources'] },
        resources: [{
            field: 'ResourceId', title: 'Resource', name: 'Resources',
            dataSource: resources, textField: 'name', idField: 'id', colorField: 'EventColor'
        }],
        eventRendered: function (args) {
            var resource = resources.find(function (row) {
                return row.id === args.data.ResourceId;
            });

            var color = resource? resource.StyleColor : 'blue';

            STYLES.forEach(function (style) {
                args.element.classList.remove('ev-style-' + style);
            });

            resources.forEach(function (item) {
                args.element.classList.remove('ev-color-' + item.StyleColor);
            });

            args.element.classList.add(
                'ev-style-' + eventStyle,
                'ev-color-' + color
            );

            // Provides a 2px visual gap between adjacent timeline appointments.
            var appointmentWidth = parseFloat(
                args.element.style.width
            );

            if (
                !isNaN(appointmentWidth) &&
                appointmentWidth > 2
            ) {
                args.element.style.width =
                    appointmentWidth - 2 + 'px';
            }
        }
    });
    scheduleObj.appendTo('#scheduler');

    new ej.dropdowns.DropDownList({
        dataSource: STYLES.map(function (v) { return { text: v.charAt(0).toUpperCase() + v.slice(1), value: v }; }),
        fields: { text: 'text', value: 'value' },
        value: eventStyle,
        width: 150,
        change: function (e) {
            eventStyle = e.value;
            scheduleObj.refreshEvents();
        }
    }).appendTo('#style-picker');
};