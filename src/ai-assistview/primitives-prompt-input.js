this.default = function () {
    var PromptInputPrimitive = ej.interactivechat.PromptInputPrimitive;

    var SAMPLE_REPLY = 'Here is a short summary. APAC grew fastest this quarter, North America stayed on plan and LATAM ' +
        'fell short of its target. I can break it down by month or by product line if that helps.';

    var replyTimer = 0;
    var prompt;

    function byId(id) {
        return document.getElementById(id);
    }

    function addMessage(role, text, meta) {
        var empty = byId('empty');
        if (empty) {
            empty.parentNode.removeChild(empty);
        }
        var thread = byId('thread');
        var message = document.createElement('div');
        message.className = 'demo-msg';
        message.setAttribute('data-role', role);
        message.textContent = text;
        if (meta) {
            var small = document.createElement('small');
            small.textContent = meta;
            message.appendChild(small);
        }
        thread.appendChild(message);
        thread.scrollTop = thread.scrollHeight;
        return message;
    }

    function streamReply() {
        window.clearInterval(replyTimer);
        var words = SAMPLE_REPLY.split(' ');
        var message = addMessage('assistant', '');
        var shown = 0;
        prompt.status = 'Streaming';
        replyTimer = window.setInterval(function () {
            shown++;
            message.textContent = words.slice(0, shown).join(' ');
            byId('thread').scrollTop = byId('thread').scrollHeight;
            if (shown >= words.length) {
                window.clearInterval(replyTimer);
                prompt.status = 'Ready';
            }
        }, 70);
    }

    prompt = new PromptInputPrimitive({
        placeholder: 'Ask about this quarter\'s numbers',
        mode: 'Multi',
        minRows: 2,
        allowAttachments: true,
        allowedTypes: 'image/*,.pdf,.xlsx,.csv',
        maxAttachments: 5,
        maxFileSize: 5242880,
        showCounter: true,
        maxLength: 400,
        beforeSend: function (args) {
            var names = args.payload.attachments.map(function (item) { return item.name; }).join(', ');
            addMessage('user', args.payload.text, names ? 'Attached: ' + names : '');
            prompt.status = 'Submitted';
            window.setTimeout(streamReply, 400);
        },
        beforeStop: function (args) {
            window.clearInterval(replyTimer);
            prompt.status = 'Ready';
        },
        attachmentAdd: function (args) {
            args.attachment.status = 'Uploading';
            args.attachment.progress = 0;
            var id = args.attachment.id;
            var progress = 0;
            var ticker = window.setInterval(function () {
                progress += 20;
                if (!prompt.attachments.some(function (item) { return item.id === id; })) {
                    window.clearInterval(ticker);
                } else if (progress >= 100) {
                    window.clearInterval(ticker);
                    prompt.updateAttachment(id, { status: 'Ready', progress: 100 });
                } else {
                    prompt.updateAttachment(id, { status: 'Uploading', progress: progress });
                }
            }, 300);
        }
    });
    prompt.appendTo('#prompt');
};
