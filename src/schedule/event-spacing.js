/**
 * Schedule event spacing sample
 */
this.default = function () {
    ej.schedule.Schedule.Inject(ej.schedule.Day, ej.schedule.TimelineViews, ej.schedule.Resize, ej.schedule.DragAndDrop);

    // Approved Scheduler sample colors
    var resourceColors = [
        '#1aaa55', '#357cd2', '#7fa900', '#ea7a57', '#00bdae', '#f57f17'
    ];
    var resourceNames = ['Nancy', 'Steven', 'Janet', 'Andrew', 'Michael', 'Robert'];

    // Resource data source
    var resourceDataSource = resourceNames.map(function (name, index) {
        return { Text: name, Id: index + 1, Color: resourceColors[index] };
    });

    // Intentionally overlapping appointment time slots to demonstrate spacing.
    // All three slots overlap one another — no slot is isolated.
    var overlappingSlots = [
        { startH: 9, startM: 0, endH: 12, endM: 0 },
        { startH: 10, startM: 0, endH: 13, endM: 0 },
        { startH: 11, startM: 30, endH: 15, endM: 0 }
    ];

    // Realistic business-use-case subjects (reused from Scheduler samples)
    var appointmentSubjects = [
        'Planning Meeting', 'Design Review', 'Sprint Standup', 'Project Kickoff',
        'Code Review', 'Team Sync', 'Client Meeting', 'QA Testing',
        'Documentation Sprint', 'Lunch & Learn', 'Architecture Discussion', 'Retrospective'
    ];

    // Calculate the start of the current week (Monday)
    var today = new Date();
    var dayOfWeek = today.getDay();
    var mondayOffset = dayOfWeek === 0 ? -6 : 1 - dayOfWeek;
    var weekStart = new Date(today);
    weekStart.setDate(today.getDate() + mondayOffset);

    // Generate overlapping appointments for all 7 days of the current week
    var eventData = [];
    var id = 1;

    for (var day = 0; day < 7; day++) {
        var currentDate = new Date(weekStart);
        currentDate.setDate(currentDate.getDate() + day);

        for (var rIdx = 0; rIdx < resourceNames.length; rIdx++) {
            for (var a = 0; a < overlappingSlots.length; a++) {
                var slot = overlappingSlots[a];
                var startTime = new Date(currentDate);
                startTime.setHours(slot.startH, slot.startM, 0, 0);
                var endTime = new Date(currentDate);
                endTime.setHours(slot.endH, slot.endM, 0, 0);

                eventData.push({
                    Id: id,
                    Subject: appointmentSubjects[(rIdx * 3 + a) % appointmentSubjects.length],
                    StartTime: startTime,
                    EndTime: endTime,
                    AttendeeId: rIdx + 1
                });
                id++;
            }
        }
    }

    var scheduleObj = new ej.schedule.Schedule({
        width: '100%',
        height: '650px',
        selectedDate: today,
        currentView: 'TimelineWeek',
        rowAutoHeight: true,
        views: [
            { option: 'Day', group: { resources: ['Attendees'] } },
            { option: 'TimelineDay', group: { resources: ['Attendees'] } },
            { option: 'TimelineWeek', group: { resources: ['Attendees'] } }
        ],
        resources: [{
            field: 'AttendeeId', title: 'Attendee', name: 'Attendees',
            dataSource: resourceDataSource,
            textField: 'Text', idField: 'Id', colorField: 'Color'
        }],
        eventSettings: { dataSource: eventData },
        eventSpacing: { gap: 4, leadingSpace: 4, trailingSpace: 4 }
    });
    scheduleObj.appendTo('#Schedule');

    // Initialize sliders after schedule is rendered
    var sliderConfigs = [
        { id: 'gap-slider', prop: 'gap' },
        { id: 'lead-slider', prop: 'leadingSpace' },
        { id: 'trail-slider', prop: 'trailingSpace' }
    ];

    function createChangeHandler(prop) {
        return function (args) {
            scheduleObj.eventSpacing[prop] = args.value;
            scheduleObj.dataBind();
        };
    }

    for (var i = 0; i < sliderConfigs.length; i++) {
        var config = sliderConfigs[i];
        var slider = new ej.inputs.Slider({
            min: 0,
            max: 10,
            step: 2,
            value: 4,
            type: 'MinRange',
            tooltip: {
                placement: 'Before',
                isVisible: true,
                showOn: 'Hover'
            },
            change: createChangeHandler(config.prop)
        });
        slider.appendTo(document.getElementById(config.id));
    }
};