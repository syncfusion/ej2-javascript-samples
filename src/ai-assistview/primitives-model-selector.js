this.default = function () {
    var ModelSelectorPrimitive = ej.interactivechat.ModelSelectorPrimitive;

    new ModelSelectorPrimitive({
        models: [
            { id: 'sonnet', name: 'Claude Sonnet', info: 'Balanced', thinkingLevels: ['Low', 'Med', 'High'], defaultThinking: 'Med' },
            { id: 'opus', name: 'Claude Opus', info: 'Most capable', thinkingLevels: ['Low', 'High'] }
        ],
        value: 'sonnet',
        thinking: 'Med'
    }).appendTo('#model');

    document.getElementById('send').onclick = function () {
        var prompt = document.getElementById('prompt');
        prompt.value = '';
    };
};
