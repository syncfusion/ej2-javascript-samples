this.default = function () {
    ej.schedule.Schedule.Inject(ej.schedule.Day, ej.schedule.TimelineViews, ej.schedule.Resize, ej.schedule.DragAndDrop, ej.schedule.Summary);
    var members = [
        { id: 1, text: 'Amelia Watson', teamId: 1, role: 'Tech Lead', color: '#357cd2' },
        { id: 2, text: 'Daniel Carter', teamId: 1, role: 'Developer', color: '#5978ee' },
        { id: 3, text: 'Isla Turner', teamId: 2, role: 'UX Designer', color: '#df5286' },
        { id: 4, text: 'Leo Parker', teamId: 2, role: 'UI Designer', color: '#865fcf' },
        { id: 5, text: 'Oscar Reed', teamId: 3, role: 'Support Engineer', color: '#1aaa55' },
        { id: 6, text: 'Ruby Nash', teamId: 3, role: 'Success Manager', color: '#00bdae' },
        { id: 7, text: 'Ethan Scott', teamId: 1, role: 'Senior Developer', color: '#ea7a57' },
        { id: 8, text: 'Sophia Green', teamId: 2, role: 'Product    Designer', color: '#7fa900' },
        { id: 9, text: 'Liam Cooper', teamId: 3, role: 'Support     Specialist', color: '#8e24aa' },
        { id: 10, text: 'Mia Brooks', teamId: 1, role: 'QA Engineer', color: '#f57c00' }
    ];
    /* Billing rate per hour for each team, used to calculate the revenue KPI. */
    var hourlyRate = { 1: 120, 2: 95, 3: 60 };
    var subjects = {
        1: ['Sprint Planning', 'Feature Development', 'Code Review', 'Architecture Review', 'Release Readiness'],
        2: ['Design Sprint', 'Prototype Review', 'User Research', 'Design System Update', 'Usability Testing'],
        3: ['Customer Onboarding', 'Ticket Triage', 'Escalation Call', 'Product Training', 'Feedback Review']
    };
    /* The week always starts on Monday of the current week, so the sample shows live data. */
    var today = new Date();
    var weekStart = new Date(today.getFullYear(), today.getMonth(), today.getDate() - ((today.getDay() + 6) % 7));
    /* Deterministic pseudo random generator keeps the layout stable between renders of the same day. */
    var seeded = function (seed) {
        var x = Math.sin(seed) * 10000;
        return x - Math.floor(x);
    };
    /* Generates appointments for every member for the full week, including the current day. */
    var buildAppointments = function () {
        var data = [];
        var id = 1;
        var daySeed = weekStart.getFullYear() * 400 + weekStart.getMonth() * 31 + weekStart.getDate();
        members.forEach(function (member) {
            for (var day = 0; day < 31; day++) {
                var weekend = day > 4;
                var count = weekend ? (seeded(daySeed + member.id * 7 + day) > 0.7 ? 1 : 0)
                    : 2 + Math.floor(seeded(daySeed + member.id * 11 + day * 3) * 3);
                var cursor = 10 + Math.floor(seeded(daySeed + member.id + day) * 2);
                for (var i = 0; i < count; i++) {
                    var duration = 1 + Math.floor(seeded(daySeed + member.id * 5 + day * 13 + i) * 3) * 0.5 + (i % 2) * 0.5;
                    if (cursor + duration > 18) {
                        break;
                    }
                    var start = new Date(weekStart.getFullYear(), weekStart.getMonth(), weekStart.getDate() + day);
                    start.setHours(Math.floor(cursor), (cursor % 1) * 60, 0, 0);
                    var pool = subjects[member.teamId];
                    data.push({
                        Id: id++,
                        Subject: pool[(member.id + day + i) % pool.length],
                        StartTime: start,
                        EndTime: new Date(start.getTime() + duration * 3600000),
                        Revenue: Math.round(duration * hourlyRate[member.teamId]),
                        MemberId: member.id
                    });
                    cursor += duration + 0.5 + Math.floor(seeded(daySeed + i + day) * 2) * 0.5;
                }
            }
        });
        return data;
    };
    var resources = [
        {
            field: 'MemberId', title: 'Member', name: 'Members', allowMultiple: false,
            dataSource: members, textField: 'text', idField: 'id', colorField: 'color'
        }
    ];
    /* Appointments are generated between 8 AM and 6 PM, so a working day has 10 hours of capacity. */
    var OFFICE_START_HOUR = 8;
    var OFFICE_END_HOUR = 18;
    var dayHours = OFFICE_END_HOUR - OFFICE_START_HOUR;
    /* Calculates the KPIs of a summary cell from the events inside its time range and resource scope. */
    var calculate = function (args) {
        var rangeStart = args.startTime.getTime();
        var rangeEnd = args.endTime.getTime();
        var hours = 0;
        var revenue = 0;
        var list = args.eventData || [];
        list.forEach(function (item) {
            var start = new Date(item.StartTime).getTime();
            var end = new Date(item.EndTime).getTime();
            var overlap = Math.max(0, Math.min(end, rangeEnd) - Math.max(start, rangeStart)) / 3600000;
            hours += overlap;
            revenue += (overlap / ((end - start) / 3600000)) * (Number(item.Revenue) || 0);
        });
        /* Capacity: working hours of the cell range multiplied by the members covered by the cell. */
        var rangeHours = (rangeEnd - rangeStart) / 3600000;
        var days = args.shownDates ? args.shownDates.length : 1;
        var resource = args.resourceData;
        var headcount = resource ? 1 : members.length;
        var capacity = (rangeHours > dayHours ? days * dayHours : rangeHours * days) * headcount;
        return {
            count: list.length, hours: Math.round(hours * 10) / 10, revenue: Math.round(revenue * 100) / 100,
            capacity: capacity, utilization: capacity > 0 ? Math.min(100, Math.round((hours / capacity) * 100)) : 0
        };
    };

    /*
    * Ensures that an event remains within the visible working hours
    * and does not continue into another day.
    */
    var isWithinSchedulerHours = function (eventData) {
        if (!eventData || !eventData.StartTime || !eventData.EndTime) {
            return false;
        }

        var start = new Date(eventData.StartTime);
        var end = new Date(eventData.EndTime);

        if (
            isNaN(start.getTime()) ||
            isNaN(end.getTime()) ||
            end <= start ||
            eventData.IsAllDay
        ) {
            return false;
        }

        var isSameDate =
            start.getFullYear() === end.getFullYear() &&
            start.getMonth() === end.getMonth() &&
            start.getDate() === end.getDate();

        if (!isSameDate) {
            return false;
        }

        var startBoundary = new Date(
            start.getFullYear(),
            start.getMonth(),
            start.getDate(),
            OFFICE_START_HOUR,
            0,
            0,
            0
        );

        var endBoundary = new Date(
            start.getFullYear(),
            start.getMonth(),
            start.getDate(),
            OFFICE_END_HOUR,
            0,
            0,
            0
        );

        return start >= startBoundary && end <= endBoundary;
    };
    var money = function (value) { return '$' + (value >= 1000 ? (value / 1000).toFixed(1) + 'k' : String(value)); };
    var level = function (percent) { return percent >= 70 ? 'high' : percent >= 35 ? 'medium' : percent > 0 ? 'low' : 'none'; };
    var text = function (className, content) {
        return ej.base.createElement('span', { className: className, innerHTML: content });
    };
    /* One KPI line: label on the left, value on the right. */
    var kpi = function (label, value, className) {
        var line = ej.base.createElement('div', { className: 'summary-kpi' + (className ? ' ' + className : '') });
        line.appendChild(text('summary-kpi-label', label));
        line.appendChild(text('summary-kpi-value', value));
        return line;
    };
    /* ---------- Multi-KPI summary templates ---------- */
    /* The vertical Day view has narrow cells, so it uses a compact layout: values only, labelled by the summary headers. */
    var isCompact = function () { return scheduleObj.currentView === 'Day'; };
    /* Value with a small caption below it, used by the compact column cell. */
    var stat = function (label, value) {
        var item = ej.base.createElement('div', { className: 'summary-stat' });
        item.appendChild(text('summary-kpi-value', value));
        item.appendChild(text('summary-kpi-label', label));
        return item;
    };
    /* Summary row cell: Events, Hours and Revenue of one day (Day) or one week (Timeline Week). */
    var rowTemplate = function (args) {
        if (args.mode !== 'Refresh') { return []; }
        var m = calculate(args);
        var compact = isCompact();
        var wrapper = ej.base.createElement('div', { className: 'summary-cell summary-row-cell level-' + level(m.utilization) });
        wrapper.appendChild(compact ? text('summary-value', String(m.count)) : kpi('Events', String(m.count)));
        wrapper.appendChild(compact ? text('summary-value', m.hours + 'h') : kpi('Hours', m.hours + 'h'));
        wrapper.appendChild(compact ? text('summary-value', money(m.revenue)) : kpi('Revenue', money(m.revenue)));
        return [wrapper];
    };
    /* Summary column cell: Tasks, Hours and Utilization of one resource row (Timeline Week) or one time slot (Day). */
    var columnTemplate = function (args) {
        if (args.mode !== 'Refresh') { return []; }
        var m = calculate(args);
        var wrapper = ej.base.createElement('div', { className: 'summary-cell summary-column-cell level-' + level(m.utilization) });
        if (isCompact()) {
            wrapper.classList.add('summary-compact');
            wrapper.appendChild(stat('Tasks', String(m.count)));
            wrapper.appendChild(stat('Hours', m.hours + 'h'));
            wrapper.appendChild(stat('Util', m.utilization + '%'));
            return [wrapper];
        }
        wrapper.appendChild(kpi('Tasks', String(m.count)));
        wrapper.appendChild(kpi('Hours', m.hours + 'h'));
        wrapper.appendChild(kpi('Util', m.utilization + '%', 'summary-util'));
        var bar = ej.base.createElement('div', { className: 'summary-bar' });
        bar.appendChild(ej.base.createElement('div', { className: 'summary-bar-fill', styles: 'width:' + m.utilization + '%' }));
        wrapper.appendChild(bar);
        return [wrapper];
    };
    /* Grand total cell where the summary row and the summary column meet. */
    var totalTemplate = function (args) {
        if (args.mode !== 'Refresh') { return []; }
        var m = calculate(args);
        var wrapper = ej.base.createElement('div', { className: 'summary-cell summary-total' });
        wrapper.appendChild(kpi('Events', String(m.count)));
        wrapper.appendChild(kpi('Hours', m.hours + 'h'));
        wrapper.appendChild(kpi('Revenue', money(m.revenue)));
        return [wrapper];
    };
    /* In the compact layout the row label lists the KPIs one below the other, in the same order as the row cell values. */
    var rowLabelTemplate = function () {
        var label = ej.base.createElement('div', { className: 'summary-label' });
        ['Events', 'Hours', 'Revenue'].forEach(function (name) { label.appendChild(text('summary-label-line', name)); });
        return [label];
    };
    var columnLabelTemplate = function () { return [
        ej.base.createElement('div', { className: 'summary-label summary-label-column', innerHTML: 'Summary' })
    ]; };
    /* ---------- Resource header template ---------- */
    var resourceHeaderTemplate = function (data) {
        var item = data.resourceData;
        var wrapper = ej.base.createElement('div', { className: 'summary-resource' });
        var name = String(item[data.resource.textField]);
        wrapper.appendChild(ej.base.createElement('span', {
            className: 'summary-avatar', styles: 'background:' + item.color, innerHTML: name.charAt(0)
        }));
        var info = ej.base.createElement('span', { className: 'summary-resource-info' });
        info.appendChild(text('summary-resource-name', name));
        if (item.role) {
            info.appendChild(text('summary-resource-role', String(item.role)));
        }
        wrapper.appendChild(info);
        return [wrapper];
    };
    /* ---------- Views ---------- */
    var summaryRow = {
        enable: true, cellUnit: 'Week', template: rowTemplate,
        labelTemplate: rowLabelTemplate, totalTemplate: totalTemplate
    };
    var summaryColumn = {
        enable: true, template: columnTemplate, labelTemplate: columnLabelTemplate
    };
    var daySummaryColumn = {
        enable: true, cellUnit: 'MajorSlot', template: columnTemplate, labelTemplate: columnLabelTemplate
    };
    var timelineSummaryRow = {
        enable: true, cellUnit: 'Hour', template: rowTemplate,
        labelTemplate: rowLabelTemplate, totalTemplate: totalTemplate
    };
    var monthRowTemplate = function (args) {
        if (args.mode !== 'Refresh') { return []; }
        var m = calculate(args);
        var wrapper = ej.base.createElement('div', {
            className: 'summary-cell summary-row-cell summary-month-cell level-' + level(m.utilization)
        });
        wrapper.appendChild(text('summary-value', String(m.count + ' Tasks')));
        return [wrapper];
    };
    var monthTotalTemplate = function (args) {
        if (args.mode !== 'Refresh') { return []; }
        var m = calculate(args);
        var wrapper = ej.base.createElement('div', { className: 'summary-cell summary-total' });
        wrapper.appendChild(kpi('Hours', m.hours + 'h'));
        return [wrapper];
    };
    var monthSummaryRow = {
        enable: true, template: monthRowTemplate, totalTemplate: monthTotalTemplate
    };
    var views = [
        {
            option: 'Day',
            displayName: 'Day',
            timeScale: { enable: true, interval: 60, slotCount: 2 },
            summaryRow: summaryRow,
            summaryColumn: daySummaryColumn,
            group: { resources: ['Members'] }
        },
        {
            option: 'Month',
            displayName: 'Month',
            summaryRow: monthSummaryRow,
            summaryColumn: summaryColumn
        },
        {
            option: 'TimelineWeek',
            displayName: 'Timeline Week',
            resourceHeaderTemplate: resourceHeaderTemplate,
            timeScale: { enable: true, interval: 120, slotCount: 4 },
            summaryRow: timelineSummaryRow,
            summaryColumn: summaryColumn,
            group: { resources: ['Members'] }
        }
    ];
    var needsRefresh = true;
    /* Reusable validation dialog shown when an event is outside working hours. */
    var dialogHost = ej.base.createElement('div', {
        id: 'scheduler-hours-dialog'
    });

    document.body.appendChild(dialogHost);

    var schedulerHoursDialog = new ej.popups.Dialog({
        header: 'Outside Working Hours',
        content: 'Events can only be scheduled within working hours',
        width: '420px',
        isModal: true,
        visible: false,
        showCloseIcon: true,
        closeOnEscape: true,
        target: document.body,
        buttons: [
            {
                click: function () {
                    schedulerHoursDialog.hide();
                },
                buttonModel: {
                    content: 'OK',
                    isPrimary: true
                }
            }
        ]
    });

    schedulerHoursDialog.appendTo(dialogHost);

    var showSchedulerHoursDialog = function () {
        if (!schedulerHoursDialog.visible) {
            schedulerHoursDialog.show();
        }
    };
    var scheduleObj = new ej.schedule.Schedule({
        width: '100%',
        height: '650px',
        cssClass: 'summary-schedule',
        selectedDate: new Date(),
        currentView: 'TimelineWeek',
        firstDayOfWeek: 1,
        startHour: '08:00',
        endHour: '18:00',
        timeScale: { enable: true, interval: 120, slotCount: 1 },
        allowDragAndDrop: true,
        allowResizing: false,
        allowOverlap: false,
        rowAutoHeight: false,
        resources: resources,
        views: views,
        showQuickInfo: false,
        popupOpen: function (args) {
            /* Custom editor field: the Revenue of the appointment is edited along with the other event fields. */
            if (args.type !== 'Editor' || args.element.querySelector('.e-revenue-container')) { return; }
            var row = ej.base.createElement('div', { className: 'custom-field-row e-revenue-container' });
            var formElement = args.element.querySelector('.e-schedule-form');
            formElement.firstChild.insertBefore(row, args.element.querySelector('.e-title-location-row').nextSibling);
            var container = ej.base.createElement('div', { className: 'custom-field-container' });
            var input = ej.base.createElement('input', { className: 'e-field', attrs: { name: 'Revenue' } });
            container.appendChild(input);
            row.appendChild(container);
            new ej.inputs.NumericTextBox({
                value: args.data && args.data.Revenue ? Number(args.data.Revenue) : 0,
                min: 0, format: 'c0', floatLabelType: 'Always', placeholder: 'Revenue'
            }).appendTo(input);
            input.setAttribute('name', 'Revenue');
        },
        eventSettings: { dataSource: buildAppointments() },
        actionBegin: function (args) {
            if (
                args.requestType !== 'eventCreate' &&
                args.requestType !== 'eventChange'
            ) {
                return;
            }

            var changedEvents = Array.isArray(args.data) ? args.data : [args.data];

            for (var index = 0; index < changedEvents.length; index++) {
                if (!isWithinSchedulerHours(changedEvents[index])) {
                    args.cancel = true;
                    showSchedulerHoursDialog();
                    return;
                }
            }
        },
        dataBound: function () {
            /* refreshEvents triggers dataBound again, so it is called once per render (initial and after navigation). */
            if (needsRefresh) {
                needsRefresh = false;
                scheduleObj.refreshEvents();
            }
        },
        actionComplete: function (args) {
            /* Re-arm the single refresh so the summary is recalculated after a view switch or date navigation. */
            if (args.requestType === 'viewNavigate' || args.requestType === 'dateNavigate') {
                needsRefresh = true;
            }
        }
    });
    scheduleObj.appendTo('#Schedule');
};
