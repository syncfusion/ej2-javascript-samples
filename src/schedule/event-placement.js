this.default = function () {
    var today = new Date();
    var year = today.getFullYear();
    var month = today.getMonth();
    var daysInMonth = new Date(year, month + 1, 0).getDate();
    var resourceData = [
        { text: 'Nancy', id: 1, color: '#df5286', designation: 'Product manager' },
        { text: 'Robert', id: 2, color: '#ea7a57', designation: 'Software engineer' },
        { text: 'Laura', id: 3, color: '#865fcf', designation: 'Designer' },
        { text: 'Margaret', id: 4, color: '#1aaa55', designation: 'Content analyst' },
        { text: 'Alice', id: 5, color: '#5978ee', designation: 'Support engineer' }
    ];
    var subjects = [
        'Client review', 'Design workshop', 'Sprint planning', 'Status call',
        'Demo rehearsal', 'Code review', 'Hiring interview', 'Budget sync',
        'Onboarding', 'Release check', 'Team sync', 'Product walkthrough'
    ];
    var events = [];
    var id = 1;
    function addEvent(resourceId, subjectIndex, startDay, startHour, startMinute, endDay, endHour, endMinute, isAllDay) {
        events.push({
            Id: id++,
            Subject: subjects[subjectIndex % subjects.length],
            StartTime: new Date(year, month, startDay, isAllDay ? 0 : startHour, isAllDay ? 0 : startMinute),
            EndTime: new Date(year, month, endDay, isAllDay ? 0 : endHour, isAllDay ? 0 : endMinute),
            IsAllDay: isAllDay,
            OwnerId: resourceId
        });
    }

    // Event generation starts here.
    var eventTemplates = [
        [2, 0, 1, 0, true],
        [5, 10, 1, 11, false],
        [8, 9, 2, 13, false],
        [13, 7, 1, 19, false],
        [18, 9, 2, 17, false]
    ];
    var dayJumps = [11, 13, 15];

    resourceData.forEach(function (resource, resourceIndex) {
        eventTemplates.forEach(function (template, index) {
            var day = template[0] + (resourceIndex * 2);
            while (day <= daysInMonth) {
                if (day + template[2] <= daysInMonth) {
                    addEvent(resource.id, day + resourceIndex + index, day, template[1], 0,
                        day + template[2], template[3], 0, template[4]);
                }
                day += dayJumps[(day + resourceIndex) % 3];
            }
        });

        if (resource.id === 2 || resource.id === 4) {
            var specialDay = 7 + (resourceIndex * 4);
            if (specialDay + 1 <= daysInMonth) {
                addEvent(resource.id, specialDay, specialDay, 14, 0, specialDay + 1, 18, 0, false);
            }
        }

        if (resource.id === 1 || resource.id === 5) {
            var shortDay = 10 + (resourceIndex * 3);
            if (shortDay + 2 <= daysInMonth) {
                addEvent(resource.id, shortDay, shortDay, 8, 30, shortDay + 2, 9, 30, false);
            }
        }
    });

    var earlyEvents = [
        [3, 2, 9, 4, 17],
        [4, 5, 7, 6, 19],
        [5, 1, 9, 3, 17],
        [3, 6, 7, 8, 19],
        [5, 4, 9, 6, 13],
        [1, 10, 9, 12, 17],
        [3, 15, 7, 16, 19],
        [4, 9, 9, 11, 13]
    ];
    earlyEvents.forEach(function (event, index) {
        addEvent(event[0], index, event[1], event[2], 0, event[3], event[4], 0, false);
    });
    // Event generation ends here.

    var scheduleObj = new ej.schedule.Schedule({
        width: '100%',
        height: '650px',
        cssClass: 'event-placement',
        selectedDate: today,
        currentView: 'TimelineMonth',
        views: [
            { option: 'TimelineMonth'},
            { option: 'Month' }
        ],
        resourceHeaderTemplate: '#resource-template',
        group: {
            resources: ['Owners']
        },
        resources: [{
            field: 'OwnerId',
            title: 'Owner',
            name: 'Owners',
            allowMultiple: true,
            dataSource: resourceData,
            textField: 'text',
            idField: 'id',
            colorField: 'color'
        }],
        eventSettings: {
            dataSource: events,
            placement: 'Exact',
            enableTooltip: true
        }
    });
    scheduleObj.appendTo('#Schedule');

    new ej.buttons.CheckBox({
        label: 'Exact Placement',
        checked: true,
        change: function (args) {
            scheduleObj.eventSettings.placement = args.checked ? 'Exact' : 'Slot';
            scheduleObj.dataBind();
        }
    }, '#exact-placement');
};
