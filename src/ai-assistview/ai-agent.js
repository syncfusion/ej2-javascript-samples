this.default = function () {
    var abortController;
    var planTimer;
    var agentAIAssistView = new ej.interactivechat.AIAssistView({
        showConversationHistory: true,
        conversationStorage: 'Memory',
        bannerTemplate: bannerContent,
        showPlanProgress: true,
        promptSuggestions: [
            'Plan a reply to the quoted answer',
            'Turn this quote into an action plan'
        ],
        promptRequest: onPromptRequest,
        planChanged: onPlanChanged,
        stopRespondingClick: stopAIResponse
    });
    agentAIAssistView.appendTo('#aiAssistView');

    function bannerContent() {
        return '<div class="banner-content">' +
            '<div class="e-icons e-list-unordered"></div>' +
            '<h3>Agent Plans</h3>' +
            '<p>Quote an answer, then approve, edit, or reject the plan before the agent works through it.</p>' +
            '</div>';
    }

    function onPlanChanged(args) {
        if (!args || args.eventName !== 'planDecision' || !args.payload) {
            return;
        }
        if (args.payload.approved) {
            workThroughPlan(args.payload.planId, args.payload.items);
        } else {
            agentAIAssistView.addPromptResponse('Plan rejected' + (args.payload.feedback ? ': ' + args.payload.feedback : '.'));
        }
    }

    async function onPromptRequest(args) {
        abortController = new AbortController();
        clearPlanTimer();
        var quote = args.quote ? String(args.quote).trim() : '';
        var subject = quote || args.prompt;
        var planId = await agentAIAssistView.proposePlan({
            title: quote ? 'Plan for the quoted reply' : 'Agent plan',
            items: [
                'Read the quoted answer',
                'Draft a focused reply',
                'Check the reply against the quote'
            ]
        });
        if (!planId) {
            var result = await window.getOpenAIModelAssistview(args, abortController);
            agentAIAssistView.addPromptResponse(result.response, true);
        }
        agentAIAssistView.promptSuggestions = window.defaultSuggestions;
        return subject;
    }

    function workThroughPlan(planId, items) {
        clearPlanTimer();
        var steps = (items || []).map(function (item, index) {
            return typeof item === 'string' ? { id: 'step-' + (index + 1), text: item } : item;
        });
        var index = 0;
        function advance() {
            if (abortController && abortController.signal.aborted) {
                return;
            }
            if (index > 0) {
                agentAIAssistView.updatePlanItem(planId, steps[index - 1].id, 'complete');
            }
            if (index >= steps.length) {
                agentAIAssistView.addPromptResponse(planSummary(steps));
                return;
            }
            agentAIAssistView.updatePlanItem(planId, steps[index].id, 'in_progress');
            index += 1;
            planTimer = setTimeout(advance, 700);
        }
        advance();
    }

    function planSummary(steps) {
        var list = steps.map(function (step) {
            return step.text;
        }).join('\n');
        return 'The approved plan is complete.\n' + list;
    }

    function stopAIResponse() {
        clearPlanTimer();
        if (abortController) {
            abortController.abort();
        }
    }

    function clearPlanTimer() {
        if (planTimer) {
            clearTimeout(planTimer);
            planTimer = null;
        }
    }
};
