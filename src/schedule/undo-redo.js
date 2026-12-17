this.default = function () {
    // Inject required modules including the UndoRedo module
    ej.schedule.Schedule.Inject(
        ej.schedule.Day,
        ej.schedule.Week,
        ej.schedule.TimelineViews,
        ej.schedule.TimelineMonth,
        ej.schedule.Resize,
        ej.schedule.DragAndDrop,
        ej.schedule.UndoRedo
    );

    function getWeekMonday() {
    var  today = new Date();
    var  day = today.getDay(); // 0 = Sun, 1 = Mon, ..., 6 = Sat

    var monday = new Date(today);
    var diff = day === 0 ? -6 : 1 - day;
    monday.setDate(today.getDate() + diff);
    monday.setHours(0, 0, 0, 0);

    return monday;
    }
    var baseDate = getWeekMonday();
    function getDate(dayOffset, hour, minute) {
        var  date = new Date(baseDate);
        date.setDate(baseDate.getDate() + dayOffset);
        date.setHours(hour, minute, 0, 0);
        return date;
    }

    var teamTaskData = [
        {
            Id: 1,
            Subject: 'Sprint Planning Meeting',
            StartTime: getDate(0, 9, 0),
            EndTime: getDate(0, 10, 30),
            CategoryColor: '#1aaa55',
            Description: 'Plan sprint backlog and assign sprint goals to the dev team.'
        },
        {
            Id: 2,
            Subject: 'Architecture & Code Review',
            StartTime: getDate(0, 11, 30),
            EndTime: getDate(0, 13, 0),
            CategoryColor: '#357cd2',
            Description: 'Review pull requests and discuss module decoupling strategy.'
        },
        {
            Id: 3,
            Subject: 'Customer Discussion - Enterprise Sync',
            StartTime: getDate(1, 10, 0),
            EndTime: getDate(1, 11, 30),
            CategoryColor: '#7fa900',
            Description: 'Present upcoming calendar synchronization milestones.'
        },
        {
            Id: 4,
            Subject: 'Release Validation & Testing',
            StartTime: getDate(1, 13, 30),
            EndTime: getDate(1, 15, 0),
            CategoryColor: '#ea7a57',
            Description: 'Validate release candidate build against regression suites.'
        },
        {
            Id: 5,
            Subject: 'UI/UX Design Alignment',
            StartTime: getDate(2, 9, 30),
            EndTime: getDate(2, 11, 0),
            CategoryColor: '#00bdae',
            Description: 'Align on toolbar styling and history manager feedback.'
        },
        {
            Id: 6,
            Subject: 'Tech Stack Synchronization',
            StartTime: getDate(2, 11, 30),
            EndTime: getDate(2, 13, 0),
            CategoryColor: '#f57f17',
            Description: 'Review dependency updates and pipeline optimizations.'
        },
        {
            Id: 7,
            Subject: 'Database Migration Strategy',
            StartTime: getDate(4, 10, 0),
            EndTime: getDate(4, 12, 0),
            CategoryColor: '#8e24aa',
            Description: 'Review schema migration scripts for customer deployment.'
        },
        {
            Id: 8,
            Subject: 'Product Roadmap Discussion',
            StartTime: getDate(5, 11, 0),
            EndTime: getDate(5, 12, 30),
            CategoryColor: '#357cd2',
            Description: 'Review upcoming quarterly goals and deliverables.'
        }
    ];

    var undoCountEl = document.getElementById('undoCount'); 
    var redoCountEl = document.getElementById('redoCount');

    function updateToolbarState() {
        if (!scheduleObj) {
            return;
        }

        var history = scheduleObj.getUndoRedoHistory ?
            scheduleObj.getUndoRedoHistory() :
            { undoStack: [], redoStack: [] };

        var undoLength = (history && history.undoStack) ? history.undoStack.length : 0;
        var redoLength = (history && history.redoStack) ? history.redoStack.length : 0;
        if (undoCountEl) {
            undoCountEl.textContent = undoLength.toString();
        }
        if (redoCountEl) {
            redoCountEl.textContent = redoLength.toString();
        }

        // Keep underlying button and DOM in sync
        undoBtn.disabled = undoLength === 0;
        redoBtn.disabled = redoLength === 0;
        clearBtn.disabled = undoLength === 0 && redoLength === 0;

        document.getElementById('undoBtn').disabled = undoLength === 0;
        document.getElementById('redoBtn').disabled = redoLength === 0;
        document.getElementById('clearBtn').disabled = undoLength === 0 && redoLength === 0;
    }

    var scheduleObj = new ej.schedule.Schedule({
        width: '100%',
        height: '650px',
        selectedDate: baseDate,
        currentView: 'Week',
        views: ['Day', 'Week', 'TimelineWeek', 'TimelineMonth'],
        undoRedoSettings: {
            enable: true,
            historyLimit: 50
        },
        eventSettings: {
            dataSource: new ej.base.extend([], teamTaskData, null, true)
        },
        eventRendered: function (args) {
            if (args.data && args.data.CategoryColor) {
                args.element.style.backgroundColor = args.data.CategoryColor;
            }
        },
        actionComplete: function (args) {
            if (['eventCreated', 'eventChanged', 'eventRemoved', 'undoAction', 'redoAction'].indexOf(args.requestType) > -1) {
                // The history stack is updated before actionComplete, so it can be queried here.
                updateToolbarState();
            }
        }
    });

    scheduleObj.appendTo('#Schedule');

    // Wire button click handlers
    document.getElementById('undoBtn').onclick = function () {
        if (scheduleObj && scheduleObj.undo) {
            scheduleObj.undo();
        }
    };

    document.getElementById('redoBtn').onclick = function () {
        if (scheduleObj && scheduleObj.redo) {
            scheduleObj.redo();
        }
    };

    document.getElementById('clearBtn').onclick = function () {
        if (scheduleObj && (scheduleObj.clearUndoRedoHistory || scheduleObj.clearUndoRedo)) {
            if (scheduleObj.clearUndoRedoHistory) {
                scheduleObj.clearUndoRedoHistory();
            } else {
                scheduleObj.clearUndoRedo();
            }
            updateToolbarState();
        }
    };

    // Initial state refresh
    updateToolbarState();
};