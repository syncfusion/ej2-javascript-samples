this.default = function () {
    ej.schedule.Schedule.Inject(
        ej.schedule.TimelineViews,
        ej.schedule.Resize,
        ej.schedule.DragAndDrop,
        ej.schedule.ScrollTracker
    );

    // Global helper functions for resource header template
    window.getEmployeeName = function (data) {
        if (!data) {
            return '';
        }
        if (data.resourceData && data.resource && data.resource.textField) {
            return data.resourceData[data.resource.textField] || '';
        }
        return data.resourceName || (data.resourceData ? data.resourceData.Text : '') || '';
    };

    window.getEmployeeImage = function (data) {
        var name = window.getEmployeeName(data);
        return name ? name.toLowerCase().replace(/\s+/g, '-') : '';
    };

    window.getEmployeeRole = function (data) {
        if (data && data.resourceData && data.resourceData.Role) {
            return data.resourceData.Role;
        }
        return '';
    };

    var baseDate = new Date(); 

    // Helper to construct event date
    function getDate(hours, minutes) {
        return new Date(baseDate.getFullYear(), baseDate.getMonth(), baseDate.getDate(), hours || 0, minutes || 0);
    }

    // Shared resource data for both schedulers
    var sharedResources = [
        { Id: 1, Text: 'Arcady', Role: 'Core developer', Color: '#8e24aa' },
        { Id: 2, Text: 'Dave', Role: 'Tech Sales', Color: '#3949ab' },
        { Id: 3, Text: 'Henrik', Role: 'Sales', Color: '#1e88e5' },
        { Id: 4, Text: 'Linda', Role: 'Core developer', Color: '#00acc1' },
        { Id: 5, Text: 'Benjamin', Role: 'Core developer', Color: '#43a047' },
        { Id: 6, Text: 'Chloe', Role: 'Core developer', Color: '#fb8c00' }
    ];

    // Reuse the same datasource
    var schedule1Resources = sharedResources;
    var schedule2Resources = sharedResources;

    // Shared tasks data source for both Schedule 1 and Schedule 2 matching Bryntum partner timelines demo
    var partnerEvents = [
        {
            Id: 1,
            Subject: 'First Task',
            StartTime: getDate(10, 0),
            EndTime: getDate(12, 0),
            ResourceId: 1,
            CategoryColor: '#8e24aa'
        },
        {
            Id: 2,
            Subject: 'Second Task',
            StartTime: getDate(12, 0),
            EndTime: getDate(13, 0),
            ResourceId: 2,
            CategoryColor: '#3949ab'
        },
        {
            Id: 3,
            Subject: 'Third Task',
            StartTime: getDate(14, 0),
            EndTime: getDate(16, 0),
            ResourceId: 3,
            CategoryColor: '#1e88e5'
        },
        {
            Id: 4,
            Subject: 'Fourth Task',
            StartTime: getDate(8, 0),
            EndTime: getDate(11, 0),
            ResourceId: 4,
            CategoryColor: '#00acc1'
        },
        {
            Id: 5,
            Subject: 'Fifth Task',
            StartTime: getDate(15, 0),
            EndTime: getDate(17, 0),
            ResourceId: 1,
            CategoryColor: '#43a047'
        },
        {
            Id: 6,
            Subject: 'Sixth Task',
            StartTime: getDate(16, 0),
            EndTime: getDate(18, 0),
            ResourceId: 2,
            CategoryColor: '#c0ca33'
        }
    ];

    var isScheduler1Syncing = false;
    var isScheduler2Syncing = false;
    var scheduler1;
    var scheduler2;

    // Build shared Schedule configuration for both partner instances; only per-instance
    // differences (resources dataSource, height, scrollChange handler) vary so we
    // accept them as parameters to avoid copy-paste duplication of the full config.
    function buildPartnerScheduleConfig(resources, height, onScrollChange) {
        return {
            width: '100%',
            height: height,
            selectedDate: baseDate,
            currentView: 'TimelineWeek',
            views: ['TimelineWeek'],
            timeScale: { enable: true, interval: 60, slotCount: 1 },
            startHour: '06:00',
            endHour: '20:00',
            showHeaderBar: true,
            rowAutoHeight: true,
            group: { resources: ['Projects'] },
            resources: [
                {
                    field: 'ResourceId',
                    title: 'Resource',
                    name: 'Projects',
                    allowMultiple: false,
                    dataSource: resources,
                    textField: 'Text',
                    idField: 'Id',
                    colorField: 'Color'
                }
            ],
            resourceHeaderTemplate: '#resource-template',
            eventSettings: {
                dataSource: partnerEvents,
                fields: {
                    id: 'Id',
                    subject: { name: 'Subject', title: 'Task Name' },
                    startTime: { name: 'StartTime', title: 'Start Time' },
                    endTime: { name: 'EndTime', title: 'End Time' }
                }
            },
            eventRendered: function (args) {
                var color = args.data.CategoryColor;
                if (color) {
                    args.element.style.backgroundColor = color;
                    args.element.style.borderColor = color;
                }
            },
            scrollChange: onScrollChange,
            actionComplete: function (args) {
            // Existing CRUD sync
            if (
                args.requestType === 'eventChanged' ||
                args.requestType === 'eventCreated' ||
                args.requestType === 'eventRemoved'
            ) {
                // Refresh partner scheduler
                if (this === scheduler1) {
                    scheduler2.refreshEvents();
                } else {
                    scheduler1.refreshEvents();
                }
            }
            // View change sync
            if (args.requestType === 'viewNavigate') {
                syncPartnerSchedulers();
            }
            // Date navigation sync
            if (args.requestType === 'dateNavigate') {
                syncPartnerSchedulers();
            }
        }
        };
    }

    scheduler1 = new ej.schedule.Schedule(buildPartnerScheduleConfig(
        schedule1Resources,
        '375px',
        function (args) {
            if (isScheduler2Syncing) {
                return;
            }
            isScheduler1Syncing = true;
            scheduler2.setScrollPosition({
                region: args.region,
                top: args.position.top,
                left: (args.position && typeof args.position.left === 'number') ? args.position.left : args.left
            });
            window.requestAnimationFrame(function () {
                isScheduler1Syncing = false;
            });
        }
    ));
    scheduler1.appendTo('#Scheduler1');

    scheduler2 = new ej.schedule.Schedule(buildPartnerScheduleConfig(
        schedule2Resources,
        '300px',
        function (args) {
            if (isScheduler1Syncing) {
                return;
            }
            isScheduler2Syncing = true;
            scheduler1.setScrollPosition({
                region: args.region,
                top: args.position.top,
                left: (args.position && typeof args.position.left === 'number') ? args.position.left : args.left
            });
            window.requestAnimationFrame(function () {
                isScheduler2Syncing = false;
            });
        }
    ));
    scheduler2.appendTo('#Scheduler2');
    var isNavigationSyncing = false;
    function syncPartnerSchedulers() {
        if (isNavigationSyncing) {
            return;
        }
        isNavigationSyncing = true;
        scheduler2.currentView = scheduler1.currentView;
        scheduler2.selectedDate = new Date(scheduler1.selectedDate);
        scheduler2.dataBind();
        window.requestAnimationFrame(function () {
            isNavigationSyncing = false;
        });
    }
};
