this.default = function () {
    var ApprovalCardPrimitive = ej.interactivechat.ApprovalCardPrimitive;

    // Simulates the backend: after a short delay, records the decision on the card.
    function backend(card, args) {
        window.setTimeout(function () {
            if (card.isDestroyed) {
                return;
            }
            card.setProperties({
                state: args.decision === 'Reject' ? 'Rejected' : 'Approved',
                resolution: { decision: args.decision, by: 'Ana Trujillo', at: Date.now(), reason: args.reason, edited: args.edited }
            });
        }, 900);
    }

    // 1. Send email: Fields preview and Fields edit, Medium risk, Approve label "Send".
    var email = new ApprovalCardPrimitive({
        title: 'Send email', subtitle: 'Support agent', risk: 'Medium', approveText: 'Send',
        reason: 'The customer asked for a refund confirmation.',
        affectedItems: [{ id: 'ana', label: 'ana@contoso.com', description: 'Recipient' }],
        args: { to: 'ana@contoso.com', subject: 'Your refund', body: 'Hi Ana,\n\nYour refund of $42.00 was issued today.\n\nBest regards' },
        preview: { type: 'Fields', fields: [{ label: 'To', key: 'to' }, { label: 'Subject', key: 'subject' }], bodyKey: 'body' },
        edit: function (args) {
            if (args.action === 'Apply' && !args.cancel && email.affectedItems && email.affectedItems[0]) {
                email.affectedItems[0].label = String(args.args.to);
            }
        },
        editMode: 'Fields',
        editableFields: [
            { key: 'to', label: 'To', required: true, pattern: '^\\S+@\\S+\\.\\S+$' },
            { key: 'subject', label: 'Subject', required: true },
            { key: 'body', label: 'Body', type: 'MultilineText' }
        ],
        resolvedText: { Approved: 'Sent' },
        decision: function (args) { backend(email, args); }
    }, '#email');

};
