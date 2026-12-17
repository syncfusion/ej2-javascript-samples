this.default = function () {
    var ToolCallPrimitive = ej.interactivechat.ToolCallPrimitive;

    var INPUT = {
        database: 'analytics',
        query: 'SELECT id, name, email FROM users WHERE active = true LIMIT 3',
        apiKey: 'demo-key-value'
    };
    var MESSAGE = 'This tool will execute a query on the production database.';
    var ROWS = [
        { 'User ID': 1, 'Name': 'John Doe', 'Email': 'john@example.com' },
        { 'User ID': 2, 'Name': 'Jane Smith', 'Email': 'jane@example.com' },
        { 'User ID': 3, 'Name': 'Bob Wilson', 'Email': 'bob@example.com' }
    ];
    var STATUSES = ['Pending', 'AwaitingApproval', 'Responded', 'Running', 'Completed', 'Error', 'Denied', 'Cancelled'];
    var live;
    var timers = [];

    // Gallery: one card per status, each with toolName 'database_query'.
    var gallery = document.getElementById('gallery');
    STATUSES.forEach(function (status) {
        var host = document.createElement('div');
        gallery.appendChild(host);
        new ToolCallPrimitive({
            toolName: 'database_query',
            status: status,
            input: status === 'Pending' ? null : INPUT,
            approval: {
                id: 'gallery-' + status, message: MESSAGE,
                approved: status === 'Denied' ? false : (status === 'Pending' || status === 'AwaitingApproval' ? null : true)
            },
            output: status === 'Completed' ? ROWS : null,
            errorText: status === 'Error' ? 'Connection timeout: Unable to reach database server' : '',
            progressText: status === 'Running' ? 'Querying users' : '',
            durationMs: status === 'Completed' ? 1240 : null
        }, host);
    });

    // Error and Denied cards.
    new ToolCallPrimitive({
        toolName: 'database_query', status: 'Error', input: INPUT, errorText: 'Connection timeout: Unable to reach database server',
        approval: { approved: true }, allowRetry: true, expanded: true
    }, '#error-call');
    new ToolCallPrimitive({
        toolName: 'database_query', status: 'Denied', input: INPUT, expanded: true,
        approval: { id: 'denied-1', approved: false, reason: 'Query could impact production performance' }
    }, '#denied-call');

    function later(ms, action) {
        timers.push(window.setTimeout(action, ms));
    }

    function startFlow() {
        timers.forEach(function (id) { window.clearTimeout(id); });
        timers = [];
        if (live) {
            live.destroy();
        }
        live = new ToolCallPrimitive({
            toolName: 'database_query',
            serverName: 'mcp-postgres',
            status: 'Pending',
            allowCancel: true,
            approvalResponse: onApprovalResponse,
            cancel: function () {
                live.setProperties({ status: 'Cancelled', durationMs: live.startedAt ? Date.now() - live.startedAt : null });
            }
        }, '#live');
        // The input streams in, then the backend asks for approval.
        later(600, function () { live.setProperties({ input: INPUT }); });
        later(1400, function () { live.setProperties({ status: 'AwaitingApproval', approval: { id: 'live-1', message: MESSAGE } }); });
    }

    function onApprovalResponse(args) {
        if (!args.approved) {
            live.setProperties({ approval: { approved: false, reason: 'Rejected by the user' }, status: 'Denied' });
            return;
        }
        live.setProperties({ approval: { approved: true }, status: 'Responded' });
        later(500, function () { live.setProperties({ status: 'Running', startedAt: Date.now(), progress: 0, progressText: 'Querying users' }); });
        later(1100, function () { live.setProperties({ progress: 45 }); });
        later(1700, function () { live.setProperties({ progress: 90 }); });
        later(2300, function () {
            live.setProperties({
                status: 'Completed', output: ROWS, resultSummary: '3 rows', durationMs: Date.now() - live.startedAt, progress: null, progressText: ''
            });
        });
    }

    document.getElementById('restart').addEventListener('click', startFlow);
    startFlow();
};
