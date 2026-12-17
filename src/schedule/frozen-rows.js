this.default = function () {
    ej.schedule.Schedule.Inject(
        ej.schedule.TimelineViews,
        ej.schedule.Resize,
        ej.schedule.DragAndDrop,
        ej.schedule.FixedRows
    );

    /* 20 realistic team members. Managers and leads default to pinned. */
    var members = [
        { id: 1, text: 'Amelia Watson', designation: 'Engineering Manager', color: '#ea7a57', fixed: true },
        { id: 2, text: 'Daniel Carter', designation: 'Delivery Lead', color: '#357cd2', fixed: true },
        { id: 3, text: 'Sophia Reynolds', designation: 'Product Manager', color: '#7fa900', fixed: false },
        { id: 4, text: 'Liam Foster', designation: 'Tech Lead', color: '#df5286', fixed: false },
        { id: 5, text: 'Olivia Bennett', designation: 'Senior Developer', color: '#00bdae', fixed: false },
        { id: 6, text: 'Noah Mitchell', designation: 'Senior Developer', color: '#fec200', fixed: false },
        { id: 7, text: 'Emma Collins', designation: 'Developer', color: '#5978ee', fixed: false },
        { id: 8, text: 'Ethan Brooks', designation: 'Developer', color: '#1aaa55', fixed: false },
        { id: 9, text: 'Ava Morgan', designation: 'Developer', color: '#865fcf', fixed: false },
        { id: 10, text: 'Lucy Hayes', designation: 'QA Lead', color: '#f57f17', fixed: false },
        { id: 11, text: 'Mason Clark', designation: 'QA Engineer', color: '#cb6bb2', fixed: false },
        { id: 12, text: 'Isla Turner', designation: 'UX Designer', color: '#56ca85', fixed: false },
        { id: 13, text: 'Leo Parker', designation: 'UX Designer', color: '#e91e63', fixed: false },
        { id: 14, text: 'Chloe Diaz', designation: 'Scrum Master', color: '#00bcd4', fixed: false },
        { id: 15, text: 'Henry Walsh', designation: 'DevOps Engineer', color: '#ff9800', fixed: false },
        { id: 16, text: 'Grace Simmons', designation: 'Business Analyst', color: '#9c27b0', fixed: false },
        { id: 17, text: 'Oscar Reed', designation: 'Support Engineer', color: '#3f51b5', fixed: false },
        { id: 18, text: 'Ruby Nash', designation: 'Developer', color: '#8bc34a', fixed: false },
        { id: 19, text: 'Aiden Cole', designation: 'Developer', color: '#ff5722', fixed: false },
        { id: 20, text: 'Zoe Ellis', designation: 'Intern', color: '#795548', fixed: false }
    ];

    /* Monday of the current week — the sample always shows live data. */
    var weekStart = (function () {
        var t = new Date();
        return new Date(t.getFullYear(), t.getMonth(), t.getDate() - ((t.getDay() + 6) % 7));
    })();

    /* ---------- Appointments ---------- */

    var primaryBlocks = [
        { subject: 'Sprint Planning', roles: ['Engineering Manager', 'Delivery Lead', 'Product Manager', 'Tech Lead', 'Scrum Master'] },
        { subject: 'Architecture Review', roles: ['Engineering Manager', 'Tech Lead', 'Senior Developer'] },
        { subject: 'Feature Development', roles: ['Tech Lead', 'Senior Developer', 'Developer'] },
        { subject: 'Code Review & Refactoring', roles: ['Senior Developer', 'Developer'] },
        { subject: 'QA Regression Suite', roles: ['QA Lead', 'QA Engineer'] },
        { subject: 'UX Design Sprint', roles: ['UX Designer'] },
        { subject: 'Release Readiness', roles: ['Engineering Manager', 'Delivery Lead', 'QA Lead', 'DevOps Engineer'] },
        { subject: 'CI/CD Pipeline Optimization', roles: ['DevOps Engineer'] },
        { subject: 'Client Demos & Feedback', roles: ['Product Manager', 'Business Analyst'] },
        { subject: 'Scrum Ceremonies', roles: ['Scrum Master'] },
        { subject: 'Support Queue Triage', roles: ['Support Engineer'] },
        { subject: 'Production Deployment', roles: ['DevOps Engineer', 'Tech Lead', 'Engineering Manager'] },
        { subject: 'Performance Tuning', roles: ['Senior Developer', 'QA Engineer'] },
        { subject: 'Research Spike', roles: ['Developer'] },
        { subject: 'Stakeholder Sync', roles: ['Engineering Manager', 'Product Manager', 'Business Analyst'] },
        { subject: 'Mentoring & Onboarding', roles: ['Tech Lead', 'Senior Developer', 'Intern'] },
        { subject: 'Security Audit & Compliance', roles: ['DevOps Engineer', 'Tech Lead', 'Engineering Manager'] },
        { subject: 'Design Review Session', roles: ['UX Designer', 'Product Manager'] },
        { subject: 'Bug Triage', roles: ['QA Lead', 'Developer'] },
        { subject: 'Tech Debt Analysis', roles: ['Tech Lead', 'Senior Developer', 'Developer'] },
        { subject: 'User Story Mapping', roles: ['Product Manager', 'Scrum Master', 'Business Analyst'] },
        { subject: 'API Gateway Migration', roles: ['Senior Developer', 'DevOps Engineer'] },
        { subject: 'Accessibility Audit', roles: ['UX Designer', 'QA Engineer'] },
        { subject: 'Database Optimization', roles: ['Senior Developer', 'Developer', 'QA Engineer'] }
    ];

    var dayPatterns = [
        [4.5, 5], [5, 4.5], [3, 3.5, 3], [6, 3.5],
        [3.5, 6], [4, 5.5], [5.5, 4], [3, 3, 3.5]
    ];

    var getMemberBlocks = function (designation) {
        return primaryBlocks.filter(function (b) {
            return b.roles.indexOf(designation) !== -1;
        });
    };

    var buildAppointments = function () {
        var appointments = [];
        var id = 1;

        for (var m = 0; m < members.length; m++) {
            var member = members[m];
            var pool = getMemberBlocks(member.designation);

            for (var day = 0; day < 5; day++) {
                var dayDate = new Date(weekStart);
                dayDate.setDate(weekStart.getDate() + day);

                /* Different pattern for each member-day combination. */
                var patternIdx = (member.id * 7 + day * 13) % dayPatterns.length;
                var pattern = dayPatterns[patternIdx];
                var cursor = 9;

                for (var slot = 0; slot < pattern.length; slot++) {
                    var duration = pattern[slot];
                    var block = pool.length > 0 ?
                        pool[(member.id * 3 + day * 5 + slot * 7) % pool.length] :
                        { subject: 'Focus Time', roles: [] };
                    var start = new Date(dayDate);
                    start.setHours(Math.floor(cursor), (cursor % 1) * 60, 0, 0);
                    appointments.push({
                        Id: id++,
                        Subject: block.subject,
                        StartTime: start,
                        EndTime: new Date(start.getTime() + duration * 60 * 60 * 1000),
                        MemberId: member.id
                    });
                    cursor += duration + 0.5;
                }
            }
        }
        return appointments;
    };

    /* ---------- Resources ---------- */

    var resourceModel = function () {
        return [{
            field: 'MemberId',
            title: 'Team Member',
            name: 'Members',
            allowMultiple: false,
            dataSource: members,
            textField: 'text',
            idField: 'id',
            colorField: 'color',
            fixedField: 'fixed'
        }];
    };

    /* ---------- Resource header template (function template) ---------- */

    var resourceHeaderTemplate = function (data) {
        var member = data.resourceData;
        var isFixed = !!data.isFixed;
        var wrapper = ej.base.createElement('div', { className: 'member-header' });

        /* Fav star */
        var star = ej.base.createElement('span', {
            className: 'member-fav' + (isFixed ? ' pinned' : ''),
            innerHTML: isFixed ? '\u2605' : '\u2606',
            attrs: { 'title': isFixed ? 'Click to unpin' : 'Click to pin', 'role': 'button', 'tabindex': '0' }
        });
        /* Common activation for mouse and keyboard. */
        var togglePin = function (e) {
            e.stopPropagation();
            e.preventDefault();
            if (isFixed && data.unpin) {
                data.unpin();
            } else if (!isFixed && data.pin) {
                data.pin();
            }
        };
        star.onclick = togglePin;
        star.onkeydown = function (e) {
            if (e.keyCode === 13 || e.keyCode === 32) {
                togglePin(e);
            }
        };
        wrapper.appendChild(star);

        /* Avatar */
        wrapper.appendChild(ej.base.createElement('div', {
            className: 'member-avatar',
            styles: 'background:' + member.color,
            innerHTML: member.text.charAt(0)
        }));

        /* Name + designation */
        var info = ej.base.createElement('div', { className: 'member-info' });
        info.appendChild(ej.base.createElement('span', { className: 'member-name', innerHTML: member.text }));
        info.appendChild(ej.base.createElement('span', { className: 'member-designation', innerHTML: member.designation }));
        wrapper.appendChild(info);

        return [wrapper];
    };

    /* ---------- Frozen rows config (shared between views) ---------- */

    var fixedRowsCfg = {
        enable: true,
        showSeparator: true
    };

    /* ---------- Schedule ---------- */

    var scheduleObj = new ej.schedule.Schedule({
        width: '100%',
        height: '650px',
        cssClass: 'frozen-rows-schedule',
        selectedDate: new Date(weekStart),
        currentView: 'TimelineWeek',
        rowAutoHeight: false,
        allowDragAndDrop: true,
        allowResizing: true,
        group: {
            resources: ['Members'],
            fixedRows: fixedRowsCfg
        },
        views: [
            'TimelineDay',
            'TimelineWeek'
        ],
        resourceHeaderTemplate: resourceHeaderTemplate,
        resources: resourceModel(),
        eventSettings: { dataSource: buildAppointments() },
        actionBegin: function (args) {
            if (args.requestType === 'resourceFix') {
                var fixedCount = scheduleObj.fixedRowsModule ?
                    scheduleObj.fixedRowsModule.getFixedResources().length : 0;
                if (fixedCount >= 3) {
                    args.cancel = true;
                    pinLimitToast.show({
                        title: 'Resource limit reached',
                        content: 'Maximum of 3 resources can be pinned.'
                    });
                }
            }
        }
    });
    scheduleObj.appendTo('#Schedule');

    /* Toast shown when the pin limit is reached. */
    var pinLimitToast = new ej.notifications.Toast({
        cssClass: 'e-toast-warning',
        position: { X: 'Right', Y: 'Top' },
        newestOnTop: true,
        showCloseButton: true,
        timeOut: 3000,
        target: '.frozen-rows-schedule'
    });
    pinLimitToast.appendTo('#fixed-row-limit-toast');
};
