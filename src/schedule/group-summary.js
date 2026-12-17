this.default = function () {
    ej.schedule.Schedule.Inject(ej.schedule.TimelineViews, ej.schedule.TimelineMonth, ej.schedule.Resize, ej.schedule.DragAndDrop, ej.schedule.Summary);
    var departments = [
        { id: 1, text: 'Cardiology', color: '#357cd2', expanded: true },
        { id: 2, text: 'Neurology', color: '#df5286', expanded: false },
        { id: 3, text: 'Orthopedics', color: '#1aaa55', expanded: true }
    ];
    var doctors = [
        { id: 1, text: 'Doctor John', role: 'Cardiologist', departmentId: 1, color: '#357cd2' },
        { id: 2, text: 'Doctor David', role: 'Cardiologist', departmentId: 1, color: '#5978ee' },
        { id: 3, text: 'Doctor Emma', role: 'Cardiologist', departmentId: 1, color: '#00bdae' },
        { id: 4, text: 'Doctor Sarah', role: 'Neurologist', departmentId: 2, color: '#df5286' },
        { id: 5, text: 'Doctor James', role: 'Neurologist', departmentId: 2, color: '#865fcf' },
        { id: 6, text: 'Doctor Alex', role: 'Neurologist', departmentId: 2, color: '#e56590' },
        { id: 7, text: 'Doctor Wilson', role: 'Orthopedic Surgeon', departmentId: 3, color: '#1aaa55' },
        { id: 8, text: 'Doctor Sophia', role: 'Orthopedic Surgeon', departmentId: 3, color: '#e8a317' },
        { id: 9, text: 'Doctor Noah', role: 'Orthopedic Surgeon', departmentId: 3, color: '#6f42c1' }
    ];
    var workTypes = ['Patient Consultation', 'Procedure'];
    var typeColors = { 'Patient Consultation': '#357cd2', 'Procedure': '#d9534f' };
    /* The week always starts on Monday of the current week, so the sample shows live data for the full week. */
    var today = new Date();
    var weekStart = new Date(today.getFullYear(), today.getMonth(), today.getDate() - ((today.getDay() + 6) % 7));
    var daySeed = weekStart.getFullYear() * 400 + weekStart.getMonth() * 31 + weekStart.getDate();
    var seeded = function (seed) {
        var x = Math.sin(seed) * 10000;
        return x - Math.floor(x);
    };
    /* Consultations and procedures between 9 AM and 5 PM for every doctor, Monday to Sunday. */
    var buildAppointments = function () {
        var data = [];
        var id = 1;
        doctors.forEach(function (doctor) {
            for (var day = 0; day < 7; day++) {
                var weekend = day > 4;
                var count = weekend ? (seeded(daySeed + doctor.id * 7 + day) > 0.6 ? 1 : 0)
                    : 1 + Math.floor(seeded(daySeed + doctor.id * 11 + day * 3) * 3);
                var cursor = 9;
                for (var i = 0; i < count; i++) {
                    var duration = 1 + Math.floor(seeded(daySeed + doctor.id * 5 + day * 13 + i) * 3);
                    if (cursor + duration > 17) { break; }
                    var start = new Date(weekStart.getFullYear(), weekStart.getMonth(), weekStart.getDate() + day, cursor, 0, 0);
                    var type = seeded(daySeed + doctor.id * 3 + day * 5 + i) > 0.75 ? 'Procedure' : 'Patient Consultation';
                    data.push({
                        Id: id++,
                        Subject: type,
                        Type: type,
                        StartTime: start,
                        EndTime: new Date(start.getTime() + duration * 3600000),
                        DoctorId: doctor.id,
                        DepartmentId: doctor.departmentId
                    });
                    cursor += duration + Math.floor(seeded(daySeed + i + day + doctor.id) * 2);
                }
            }
        });
        return data;
    };
    var element = function (tag, className, html) {
        return ej.base.createElement(tag, { className: className, innerHTML: html });
    };
    /* Group summary cell: appointments (one patient each) of all doctors in the department for the cell range.
       When "Collapsed Only" is checked, the cell is shown only if args.isCollapsed is true. */
    var collapsedOnly = false;
    var groupSummaryTemplate = function (args) {
        if (args.mode !== 'Refresh') { return []; }
        if (collapsedOnly && !args.isCollapsed) { return []; }
        var list = args.eventData || [];
        if (!list.length) { return []; }
        var wrapper = element('div', 'gs-cell');
        wrapper.setAttribute('data-department', args.resourceData ? String(args.resourceData.text) : '');
        wrapper.setAttribute('data-count', String(list.length));
        wrapper.setAttribute('data-start', args.startTime.getTime());
        wrapper.setAttribute('data-end', args.endTime.getTime());
        var doctorCounts = {};
        list.forEach(function (appointment) {
            doctorCounts[appointment.DoctorId] = (doctorCounts[appointment.DoctorId] || 0) + 1;
        });
        var doctorDetails = [];
        doctors.forEach(function (doctor) {
            if (doctorCounts[doctor.id]) {
                doctorDetails.push({
                    name: doctor.text.replace(/^Doctor\s+/i, ''),
                    count: doctorCounts[doctor.id]
                });
            }
        });
        wrapper.setAttribute('data-doctors', JSON.stringify(doctorDetails));
        wrapper.appendChild(element('span', 'gs-points', list.length + (list.length === 1 ? ' Appointment' : ' Appointments')));
        return [wrapper];
    };
    var resourceHeaderTemplate = function (data) {
        var item = data.resourceData;
        var name = String(item[data.resource.textField]);
        var wrapper = element('div', 'summary-resource');
        wrapper.appendChild(ej.base.createElement('span', {
            className: 'summary-avatar', styles: 'background:' + item.color, innerHTML: name.charAt(0)
        }));
        var info = element('span', 'summary-resource-info');
        info.appendChild(element('span', 'summary-resource-name', name));
        if (item.role) { info.appendChild(element('span', 'summary-resource-role', String(item.role))); }
        wrapper.appendChild(info);
        return [wrapper];
    };
    var scheduleObj = new ej.schedule.Schedule({
        width: '100%',
        height: '650px',
        cssClass: 'group-summary-schedule',
        selectedDate: new Date(),
        currentView: 'TimelineWeek',
        firstDayOfWeek: 1,
        startHour: '08:00',
        endHour: '18:00',
        timeScale: { enable: true, interval: 60, slotCount: 2 },
        allowDragAndDrop: true,
        allowResizing: true,
        rowAutoHeight: false,
        showQuickInfo: false,
        group: { resources: ['Departments', 'Doctors'] },
        resources: [
            {
                field: 'DepartmentId', title: 'Department', name: 'Departments', allowMultiple: false,
                dataSource: departments, textField: 'text', idField: 'id', colorField: 'color', expandedField: 'expanded'
            },
            {
                field: 'DoctorId', title: 'Doctor', name: 'Doctors', allowMultiple: false,
                dataSource: doctors, textField: 'text', idField: 'id', groupIDField: 'departmentId', colorField: 'color'
            }
        ],
        views: [
            {
                option: 'TimelineDay',
                displayName: 'Timeline Day',
                resourceHeaderTemplate: resourceHeaderTemplate,
                groupSummary: { enable: true, resources: ['Departments'], cellUnit: 'Hour', template: groupSummaryTemplate }
            },
            {
                option: 'TimelineWeek',
                displayName: 'Timeline Week',
                resourceHeaderTemplate: resourceHeaderTemplate,
                groupSummary: { enable: true, resources: ['Departments'], cellUnit: 'Hour', template: groupSummaryTemplate }
            },
            {
                option: 'TimelineMonth',
                displayName: 'Timeline Month',
                resourceHeaderTemplate: resourceHeaderTemplate,
                groupSummary: { enable: true, resources: ['Departments'], cellUnit: 'Week', template: groupSummaryTemplate }
            }
        ],
        eventSettings: { dataSource: buildAppointments() },
        popupOpen: function (args) {
            if (args.type !== 'Editor' || args.element.querySelector('.e-type-container')) { return; }
            /* Department and Doctor fields are kept as given by the default editor; the Appointment Type field is added after them. */
            var row = ej.base.createElement('div', { className: 'custom-field-row e-type-container' });
            var resourceRows = args.element.querySelectorAll('.e-resources');
            var anchor = resourceRows.length ? resourceRows[resourceRows.length - 1] : args.element.querySelector('.e-title-location-row');
            anchor.parentNode.insertBefore(row, anchor.nextSibling);
            var typeContainer = ej.base.createElement('div', { className: 'custom-field-container' });
            var typeInput = ej.base.createElement('input', { className: 'e-field', attrs: { name: 'Type' } });
            typeContainer.appendChild(typeInput);
            row.appendChild(typeContainer);
            new ej.dropdowns.DropDownList({
                dataSource: workTypes,
                value: args.data && args.data.Type ? args.data.Type : workTypes[0],
                floatLabelType: 'Always', placeholder: 'Appointment Type'
            }).appendTo(typeInput);
            typeInput.setAttribute('name', 'Type');
        },
        eventRendered: function (args) {
            args.element.style.backgroundColor = typeColors[args.data.Type] || '#357cd2';
        }
    });
    scheduleObj.appendTo('#Schedule');
    new ej.buttons.CheckBox({
        label: 'Collapsed Only', checked: false,
        change: function (args) {
            collapsedOnly = args.checked;
            scheduleObj.refreshSummary();
        }
    }, '#collapsed-only');
    /* Tooltip for the group summary cells. */
    new ej.popups.Tooltip({
        target: '.gs-cell',
        position: 'TopCenter',
        beforeRender: function (args) {
            var cell = args.target;
            var fmt = function (ms) {
                var date = new Date(Number(ms));
                var hour = date.getHours() % 12 || 12;
                return hour + (date.getHours() >= 12 ? 'PM' : 'AM');
            };
            var start = fmt(cell.getAttribute('data-start'));
            var doctorDetails = JSON.parse(cell.getAttribute('data-doctors') || '[]');
            var doctorsContent = doctorDetails.map(function (doctor) {
                return '<div class="gs-tooltip-row"><span>' + doctor.name + '</span><b>' +
                    doctor.count + '</b></div>';
            }).join('');
            this.content = '<b>' + cell.getAttribute('data-department') + '</b> at ' +
                start + '<br/>' + doctorsContent;
        }
    }, '#Schedule');
};