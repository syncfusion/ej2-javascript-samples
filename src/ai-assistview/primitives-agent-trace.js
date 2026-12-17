this.default = function () {
    var AgentTracePrimitive = ej.interactivechat.AgentTracePrimitive;

    // Sample traces. Times are milliseconds from the start of the trace.
    // (Inlined here because a per-sample data script cannot be loaded through dataSourcePath.)
    function supportTrace() {
        return [
            { id: 'run', name: 'Support agent', kind: 'Agent', agentName: 'Support', startTime: 0, endTime: 9200, status: 'Completed' },
            { id: 'plan', parentId: 'run', name: 'ChatCompletion', kind: 'Model', model: 'gpt-4o', provider: 'openai', startTime: 40, endTime: 1100,
                inputTokens: 812, outputTokens: 164, cost: 0.0042, input: { messages: [{ role: 'user', content: 'Where is order 1042?' }] },
                output: { content: 'I will look the order up.' } },
            { id: 'docs', parentId: 'run', name: 'search_help_center', kind: 'Retrieval', startTime: 1150, endTime: 1900,
                input: { query: 'order status', topK: 3 }, output: { hits: 3 }, attributes: { index: 'help-center' } },
            { id: 'lookup', parentId: 'run', name: 'lookup_order', kind: 'Tool', startTime: 1950, endTime: 3100,
                input: { orderId: 1042, apiKey: 'sk-demo-1234567890abcdef' }, output: { status: 'delayed', carrier: 'DHL' } },
            { id: 'approve', parentId: 'run', name: 'Approve refund', kind: 'Approval', startTime: 3200, endTime: 6200, approval: 'Approved',
                approvedBy: 'Dana Ortiz' },
            { id: 'handoff', parentId: 'run', name: 'Hand off to billing', kind: 'Handoff', agentName: 'Support', targetAgentName: 'Billing',
                startTime: 6250, endTime: 6350 },
            { id: 'billing', parentId: 'run', name: 'Billing agent', kind: 'Agent', agentName: 'Billing', startTime: 6400, endTime: 9100 },
            { id: 'reply', parentId: 'billing', name: 'ChatCompletion', kind: 'Model', model: 'gpt-4o-mini', provider: 'openai', startTime: 6450,
                endTime: 9000, inputTokens: 1200, outputTokens: 310, cost: 0.0031, output: { content: 'Your refund has been issued.' } }
        ];
    }

    function failedTrace() {
        return [
            { id: 'run', name: 'Order agent', kind: 'Agent', startTime: 0, endTime: 7000, status: 'Failed' },
            { id: 'm1', parentId: 'run', name: 'ChatCompletion', kind: 'Model', model: 'gpt-4o', startTime: 20, endTime: 900,
                inputTokens: 400, outputTokens: 60, cost: 0.002 },
            { id: 'sub', parentId: 'run', name: 'Fulfilment', kind: 'Agent', startTime: 950, endTime: 6900, status: 'Failed' },
            { id: 't1', parentId: 'sub', name: 'ship_order', kind: 'Tool', startTime: 1000, endTime: 3000, status: 'Failed',
                errorText: 'Timeout after 30s\nconnect ETIMEDOUT carrier.example', input: { orderId: 77 } },
            { id: 't2', parentId: 'sub', name: 'ship_order (retry)', kind: 'Tool', startTime: 3100, endTime: 6800, status: 'Failed',
                errorText: 'Carrier returned 503', input: { orderId: 77 } }
        ];
    }

    new AgentTracePrimitive({ traceId: 'support-1', title: 'Support agent run', spans: supportTrace() }, '#completed');
};
