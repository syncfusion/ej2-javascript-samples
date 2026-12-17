this.default = function () {
    var AgentActivityPrimitive = ej.interactivechat.AgentActivityPrimitive;
    var ApprovalCardPrimitive = ej.interactivechat.ApprovalCardPrimitive;

    var SCRIPT = [
        { label: 'Search', status: 'Pending' },
        { label: 'Check order history', status: 'Pending' },
        { label: 'Draft the reply', status: 'Pending' }
    ];
    var live = new AgentActivityPrimitive({
        agentName: 'Support agent', status: 'Queued', runId: 'live',
        queuePosition: 2, queueLength: 3, allowPause: true, allowStop: true, allowRetry: true,
        showSteps: true, showProgress: false, steps: SCRIPT.slice(),
        pause: function () { pauseRun(); },
        resume: function () { resumeRun(); },
        stop: function () { finish('Cancelled'); },
        retry: function () { startFailure(); },
        review: function () { openApproval(live, '#approval'); }
    }, '#live');

    var approvalHost = document.getElementById('approval');
    var approval = null;
    var timer = 0;
    var failing = false;

    document.getElementById('restart').addEventListener('click', function () { startRun(false); });
    document.getElementById('fail').addEventListener('click', function () { startFailure(); });

    startRun(false);

    function startRun(fail) {
        failing = fail;
        window.clearTimeout(timer);
        closeApproval();
        live.setProperties({
            status: 'Queued', queuePosition: 2, queueLength: 3, steps: SCRIPT.slice(),
            startedAt: null, pausedAt: null, pausedTotalMs: 0, durationMs: null, errorText: ''
        });
        timer = window.setTimeout(function () { enterRunning(0); }, 1500);
    }

    function startFailure() {
        startRun(true);
    }

    function enterRunning(index) {
        live.setProperties({
            status: 'Running', startedAt: live.startedAt || Date.now(), pausedAt: null,
            steps: mark(index, 'Active')
        });
        if (failing && index === 1) {
            timer = window.setTimeout(function () { finish('Failed'); }, 1500);
            return;
        }
        if (index === 1) {
            timer = window.setTimeout(waitForApproval, 1500);
            return;
        }
        timer = window.setTimeout(function () { advance(index); }, 1500);
    }

    function advance(index) {
        var next = mark(index, 'Completed');
        if (index + 1 < next.length) {
            live.steps = next;
            live.dataBind();
            enterRunning(index + 1);
            return;
        }
        live.steps = next;
        finish('Completed');
    }

    function waitForApproval() {
        live.setProperties({
            status: 'Waiting', waitReason: 'Approval', steps: mark(1, 'Active'),
            waitMessage: 'The agent needs your approval to send the reply.'
        });
        openApproval(live, '#approval');
    }

    function pauseRun() {
        window.clearTimeout(timer);
        live.setProperties({ status: 'Paused', pausedAt: Date.now() });
    }

    function resumeRun() {
        var pausedAt = live.pausedAt;
        var extra = pausedAt ? Date.now() - pausedAt : 0;
        live.setProperties({ status: 'Running', pausedAt: null, pausedTotalMs: (live.pausedTotalMs || 0) + extra });
        timer = window.setTimeout(function () { advance(1); }, 1500);
    }

    function finish(status) {
        window.clearTimeout(timer);
        closeApproval();
        var stepsNow = status === 'Failed' ? mark(1, 'Failed') : mark(-1, null);
        live.setProperties({
            status: status, steps: stepsNow, pausedAt: null,
            durationMs: live.elapsedMs() || 1000,
            errorText: status === 'Failed' ? 'order service timed out' : ''
        });
    }

    function mark(index, status) {
        var copy = [];
        var current = live.steps || [];
        for (var i = 0; i < current.length; i++) {
            copy.push({ label: current[i].label, status: i === index ? status : current[i].status });
        }
        return copy;
    }

    function openApproval(owner, selector) {
        closeApproval();
        var host = document.querySelector(selector);
        approval = new ApprovalCardPrimitive({
            title: 'Send the reply', risk: 'Medium', reason: 'The agent needs your approval to send the reply.',
            args: { to: 'customer@contoso.com', subject: 'Your order' },
            preview: { type: 'Command', command: 'send-reply --order 1042' },
            decision: function (args) { resolve(owner, args); }
        }, host);
        host.hidden = false;
    }

    function resolve(owner, args) {
        if (approval && !approval.isDestroyed) {
            approval.setProperties({
                state: args.decision === 'Reject' ? 'Rejected' : 'Approved',
                resolution: { decision: args.decision, by: 'Demo user', at: Date.now(), reason: args.reason }
            });
        }
        window.setTimeout(function () {
            closeApproval();
            if (owner === live) {
                if (args.decision === 'Reject') {
                    live.errorText = args.reason || 'The reply was rejected.';
                    finish('Cancelled');
                    return;
                }
                live.steps = mark(1, 'Completed');
                enterRunning(2);
            } else {
                owner.status = args.decision === 'Reject' ? 'Cancelled' : 'Running';
                owner.errorText = args.decision === 'Reject' ? (args.reason || 'Rejected') : '';
                owner.dataBind();
            }
        }, 600);
    }

    function closeApproval() {
        if (approval && !approval.isDestroyed) {
            approval.destroy();
        }
        approval = null;
        approvalHost.hidden = true;
        var galleryHost = document.getElementById('gallery-approval');
        if (galleryHost) {
            galleryHost.hidden = true;
        }
    }
};
