this.default = function () {
    var currentYear = new Date().getFullYear();

    function getDate(month, day) {
        return new Date(currentYear, month, day);
    }

    var zoomLevels = [
        {
            key: 'year-compact',
            option: 'TimelineYear',
            orientation: 'Vertical',
            displayName: 'Year (Compact)'
        },
        {
            key: 'month-compact',
            option: 'TimelineMonth',
            displayName: 'Month (Compact)',
            cellWidth: 50
        },
        {
            key: 'month-medium',
            option: 'TimelineMonth',
            displayName: 'Month (Medium)',
            cellWidth: 80
        },
        {
            key: 'month-wide',
            option: 'TimelineMonth',
            displayName: 'Month (Wide)',
            cellWidth: 120
        },
        {
            key: 'week-compact',
            option: 'TimelineWeek',
            displayName: 'Week 60m (Compact)',
            cellWidth: 50,
            timeScale: {
                enable: true,
                interval: 60
            }
        },
        {
            key: 'week-medium',
            option: 'TimelineWeek',
            displayName: 'Week 60m (Medium)',
            cellWidth: 80,
            timeScale: {
                enable: true,
                interval: 60
            }
        },
        {
            key: 'week-wide',
            option: 'TimelineWeek',
            displayName: 'Week 60m (Wide)',
            cellWidth: 120,
            timeScale: {
                enable: true,
                interval: 60
            }
        },
        {
            key: 'day-compact',
            option: 'TimelineDay',
            displayName: 'Day 60m (Compact)',
            cellWidth: 50,
            timeScale: {
                enable: true,
                interval: 60
            }
        },
        {
            key: 'day-medium',
            option: 'TimelineDay',
            displayName: 'Day 60m (Medium)',
            cellWidth: 80,
            timeScale: {
                enable: true,
                interval: 60
            }
        },
        {
            key: 'day-wide',
            option: 'TimelineDay',
            displayName: 'Day 60m (Wide)',
            cellWidth: 120,
            timeScale: {
                enable: true,
                interval: 60
            }
        }
    ];

    var ownerData = [
        {
            Id: 1,
            Text: 'Alice',
            Designation: 'Designer',
            Initial: 'A',
            Color: '#ea7a57',
            ImageSrc: 'alice'
        },
        {
            Id: 2,
            Text: 'James',
            Designation: 'Developer',
            Initial: 'J',
            Color: '#7fa900',
            ImageSrc: 'James'
        },
        {
            Id: 3,
            Text: 'Grace',
            Designation: 'DB Administrator',
            Initial: 'G',
            Color: '#5978ee',
            ImageSrc: 'Grace'
        },
        {
            Id: 4,
            Text: 'David',
            Designation: 'Quality Analyst',
            Initial: 'D',
            Color: '#fec200',
            ImageSrc: 'David'
        },
        {
            Id: 5,
            Text: 'Emma',
            Designation: 'Project Manager',
            Initial: 'E',
            Color: '#df5286',
            ImageSrc: 'Emma'
        },
        {
            Id: 6,
            Text: 'Olivia',
            Designation: 'DevOps Engineer',
            Initial: 'O',
            Color: '#00bdae',
            ImageSrc: 'Olivia'
        }
    ];

    function createEvent(id, subject, month, startDay, endDay, ownerId) {
        return {
            Id: id,
            Subject: subject,
            StartTime: getDate(month, startDay),
            EndTime: getDate(month, endDay),
            OwnerId: ownerId
        };
    }

    var eventData = [
        // January to May
        createEvent(1, 'Project Kickoff', 0, 5, 8, 1),
        createEvent(2, 'Requirements Gathering', 0, 15, 18, 2),
        createEvent(3, 'Database Design', 1, 10, 13, 3),
        createEvent(4, 'UI Design', 2, 8, 11, 1),
        createEvent(5, 'API Development', 3, 3, 6, 2),
        createEvent(6, 'Database Optimization', 4, 8, 11, 3),

        // June
        createEvent(7, 'Mid-Year Planning', 5, 2, 5, 5),
        createEvent(8, 'Performance Tuning', 5, 7, 10, 2),
        createEvent(9, 'Security Assessment', 5, 11, 14, 3),
        createEvent(10, 'Design System Review', 5, 15, 18, 1),
        createEvent(11, 'Release Development', 5, 15, 18, 2),
        createEvent(12, 'Database Security Audit', 5, 15, 18, 3),
        createEvent(13, 'Regression Test Cycle', 5, 15, 18, 4),
        createEvent(14, 'Release Coordination', 5, 15, 18, 5),
        createEvent(15, 'CI/CD Pipeline Review', 5, 15, 18, 6),
        createEvent(16, 'Accessibility Review', 5, 16, 18, 1),
        createEvent(17, 'Integration Testing', 5, 16, 19, 4),
        createEvent(18, 'Deployment Validation', 5, 17, 20, 6),

        // July

        createEvent(20, 'User Acceptance Testing', 6, 2, 5, 4),
        createEvent(21, 'Mobile Design Review', 6, 6, 9, 1),
        createEvent(22, 'Service Layer Refactoring', 6, 10, 13, 2),
        createEvent(23, 'Product Design Workshop', 6, 15, 18, 1),
        createEvent(24, 'Feature Development Sprint', 6, 15, 18, 2),
        createEvent(25, 'Database Migration', 6, 15, 18, 3),
        createEvent(26, 'Feature Validation', 6, 15, 18, 4),
        createEvent(27, 'Sprint Coordination', 6, 15, 18, 5),
        createEvent(28, 'Production Deployment', 6, 15, 18, 6),
        createEvent(29, 'UI Polish and Review', 6, 16, 19, 1),
        createEvent(30, 'Performance Verification', 6, 16, 19, 4),
        createEvent(31, 'Release Readiness Review', 6, 17, 20, 5),
        createEvent(32, 'Infrastructure Monitoring', 6, 17, 20, 6),

        // August to December
        createEvent(34, 'Documentation Sprint', 7, 3, 6, 1),
        createEvent(35, 'Production Monitoring', 8, 8, 11, 6),
        createEvent(36, 'Feature Enhancement', 9, 5, 8, 2),
        createEvent(37, 'Year-End Testing', 10, 4, 7, 4),
        createEvent(38, 'Year-End Release', 11, 15, 18, 5)
    ];

    var headerIndentTemplate =
        '<div class="resource-header-text">Staff</div>';

    // Render a real <img> photo when the owner has an ImageSrc, otherwise
    // fall back to the colored initial circle. The image filename is
    // resolved against the `src/schedule/images/` folder.
    var resourceHeaderTemplate =
        '<div class="resource-template">' +
        '<div class="resource-avatar">' +
        '${if(resourceData.ImageSrc)}' +
        '<img class="resource-image" ' +
        'src="src/schedule/images/${resourceData.ImageSrc}.png" ' +
        'alt="${resourceData.Text}" />' +
        '${else}' +
        '<div class="resource-initial" ' +
        'style="background:${resourceData.Color};">' +
        '${resourceData.Initial}' +
        '</div>' +
        '${/if}' +
        '</div>' +
        '<div class="resource-details">' +
        '<div class="resource-name">' +
        '${resourceData.Text}' +
        '</div>' +
        '<div class="resource-designation">' +
        '${resourceData.Designation}' +
        '</div>' +
        '</div>' +
        '</div>';

    var currentZoomIndex = 0;
    var zoomSlider = null;
    var scheduleObj;

    function applyZoomLevel(index) {
        var preset = zoomLevels[index];

        if (
            !preset ||
            scheduleObj.zoomLevel === preset.key
        ) {
            return;
        }

        scheduleObj.zoomLevel = preset.key;
        scheduleObj.dataBind();
    }

    function updateZoomIndicator() {
        var currentIndex = zoomLevels.findIndex(
            function (preset) {
                return preset.key === scheduleObj.zoomLevel;
            }
        );

        if (currentIndex < 0) {
            return;
        }

        currentZoomIndex = currentIndex;

        var zoomLabel =
            document.getElementById('zoom-level-label');

        if (zoomLabel) {
            zoomLabel.textContent =
                'Zoom ' +
                (currentIndex + 1) +
                ' of ' +
                zoomLevels.length;
        }

        if (
            zoomSlider &&
            Number(zoomSlider.value) !== currentIndex
        ) {
            zoomSlider.value = currentIndex;
            zoomSlider.dataBind();
        }
    }

    function initializeZoomSlider() {
        var sliderElement =
            document.getElementById('zoom-slider');

        // RTL or theme switches re-render the toolbar, which
        // replaces the original slider element. Destroy the
        // stale instance so the slider can be re-created on
        // the fresh element.
        if (
            zoomSlider &&
            sliderElement !== zoomSlider.element
        ) {
            zoomSlider.destroy();
            zoomSlider = null;
        }

        if (!sliderElement || zoomSlider) {
            return;
        }

        zoomSlider = new ej.inputs.Slider({
            min: 0,
            max: zoomLevels.length - 1,
            value: currentZoomIndex,
            step: 1,
            showButtons: true,
            change: function (args) {
                applyZoomLevel(
                    Number(args.value)
                );
            }
        });

        zoomSlider.appendTo(sliderElement);
        updateZoomIndicator();
    }

    scheduleObj = new ej.schedule.Schedule({
        width: '100%',
        height: '650px',
        cssClass: 'timeline-zooming-schedule',

        selectedDate: new Date(
            currentYear,
            5,
            1
        ),

        zoomLevels: zoomLevels,

        zoomLevel:
            zoomLevels[currentZoomIndex].key,

        allowDragAndDrop: true,
        allowResizing: true,

        group: {
            byGroupID: false,
            resources: ['Owners']
        },

        toolbarItems: [
            {
                name: 'Previous',
                align: 'Left'
            },
            {
                name: 'Next',
                align: 'Left'
            },
            {
                name: 'DateRangeText',
                align: 'Left'
            },
            {
                name: 'Today',
                align: 'Right'
            },
            {
                name: 'Custom',
                type: 'Input',
                align: 'Right',
                cssClass: 'zoom-slider-item',
                template:
                    '<div class="zoom-toolbar-wrapper">' +
                    '<span id="zoom-level-label" ' +
                    'class="zoom-level-label">' +
                    'Zoom 1 of ' +
                    zoomLevels.length +
                    '</span>' +
                    '<div id="zoom-slider"></div>' +
                    '</div>'
            }
        ],

        headerIndentTemplate:
            headerIndentTemplate,

        resourceHeaderTemplate:
            resourceHeaderTemplate,

        resources: [
            {
                field: 'OwnerId',
                title: 'Staff',
                name: 'Owners',
                allowMultiple: false,
                dataSource: ownerData,
                textField: 'Text',
                idField: 'Id',
                colorField: 'Color'
            }
        ],

        eventSettings: {
            dataSource: eventData
        },

        created: function () {
            updateZoomIndicator();
        },

        actionComplete: function (args) {
            if (
                args.requestType ===
                'toolBarItemRendered'
            ) {
                initializeZoomSlider();
            }

            if (
                args.requestType ===
                'zoomChange'
            ) {
                updateZoomIndicator();
            }
        }
    });

    scheduleObj.appendTo('#Schedule');
};