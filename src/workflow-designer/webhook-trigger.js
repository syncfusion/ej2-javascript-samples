/**
 * Webhook Trigger workflow designer sample
 */
this.default = function () {
    var workflow = new ej.workflowdesigner.WorkflowDesigner({
        height: '640px',
        notificationRequested: window.simulatedNotify,
        created: function () {
            workflow.loadWorkflow(window.webhookWorkflow());
        }
    });
    workflow.appendTo('#workflow');

    var payloadBox = new ej.inputs.TextBox({ multiline: true, value: '{\n  "orderId": "ORD-1042",\n  "region": "EU",\n  "total": 129.5\n}' });
    payloadBox.appendTo('#wf-webhook-payload');

    var sendButton = new ej.buttons.Button({ isPrimary: true });
    sendButton.appendTo('#wf-send-webhook');

    document.getElementById('wf-send-webhook').onclick = function () {
        var body;
        var group = payloadBox.element ? payloadBox.element.parentElement : null;
        try {
            body = JSON.parse(String(payloadBox.value || ''));
        } catch (error) {
            if (group) {
                group.classList.add('e-error');
            }
            return;
        }
        if (group) {
            group.classList.remove('e-error');
        }
        // The message stands in for what your backend forwards to the page.
        var message = {
            workflowId: 'order-webhook', triggerId: 'OrderCreated', payload: body, authenticated: true
        };
        workflow.triggerWebhook(message).catch(function () { return undefined; });
    };
};
