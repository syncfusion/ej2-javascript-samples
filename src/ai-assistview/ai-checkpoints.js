this.default = function () {
    var abortController;
    var readme = 'Welcome to Trailhop\n\nTrailhop helps you find hiking trails near you, plan routes with friends and track your progress.';
    var snapshots = {};
    var snapshotCount = 0;
    var checkpointsAIAssistView = new ej.interactivechat.AIAssistView({
        showConversationHistory: true,
        conversationStorage: 'Memory',
        bannerTemplate: bannerContent,
        showCheckpoints: true,
        promptSuggestions: [
            'Rewrite the title, then add a features list',
            'Make the README friendlier'
        ],
        promptRequest: onPromptRequest,
        checkpointRestore: onCheckpointRestore,
        stopRespondingClick: stopAIResponse
    });
    checkpointsAIAssistView.appendTo('#aiAssistView');

    function bannerContent() {
        return '<div class="banner-content">' +
            '<div class="e-icons e-redo"></div>' +
            '<h3>Checkpoints</h3>' +
            '<p>A restore point is saved before each README edit. Restore puts the document back.</p>' +
            '</div>';
    }

    function saveCheckpoint(label) {
        snapshotCount += 1;
        var id = 'readme-' + snapshotCount;
        snapshots[id] = readme;
        checkpointsAIAssistView.addCheckpoint(label, id);
        return id;
    }

    function applyEdit(change, text) {
        var before = readme;
        var id = saveCheckpoint('Before: ' + change);
        readme = text;
        checkpointsAIAssistView.addDiff({ path: 'README.md', before: before, after: readme });
        return id;
    }

    async function onPromptRequest(args) {
        abortController = new AbortController();
        var prompt = (args.prompt || '').toLowerCase();
        if (prompt.indexOf('title') !== -1 || prompt.indexOf('features') !== -1) {
            applyEdit('rewrite the title', 'Trailhop\n\nFind hiking trails near you, plan routes with friends and track your progress.');
            applyEdit('add a features list', readme + '\n\nFeatures\n- Nearby trail search\n- Shared route planning\n- Progress tracking');
        } else if (prompt.indexOf('friend') !== -1) {
            applyEdit('make the README friendlier', 'Welcome to Trailhop\n\nTrailhop is a friendly way to find hiking trails near you, plan routes with friends and track your progress.');
        }
        var result = await window.getOpenAIModelAssistview(args, abortController);
        if (result && result.response) {
            checkpointsAIAssistView.addCheckpoint('Response ready');
            checkpointsAIAssistView.addPromptResponse(result.response, true);
        }
        checkpointsAIAssistView.promptSuggestions = [
            'Rewrite the title, then add a features list',
            'Make the README friendlier'
        ];
    }

    function onCheckpointRestore(args) {
        if (!args || snapshots[args.checkpointId] === undefined) {
            if (args) {
                args.cancel = true;
            }
            return;
        }
        readme = snapshots[args.checkpointId];
    }

    function stopAIResponse() {
        if (abortController) {
            abortController.abort();
        }
    }
};
