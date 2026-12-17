/* jshint esversion: 11 */
this.default = function () {
    const currentUser = { id: 'user1', user: 'You' };
    const charlie = { id: 'user2', user: 'Charlie', avatarUrl: 'src/emoji-picker/images/4.png' };
    const michale = { id: 'user3', user: 'Michale Suyama', avatarUrl: 'src/emoji-picker/images/5.png' };
    const messages = [
        { id: 'message-1', author: charlie, text: "Great idea! Let's discuss it in the next meeting.", timeStamp: new Date(2026, 9, 26, 12, 30) },
        { id: 'message-2', author: currentUser, text: 'Sounds good! This community is so inspiring.', timeStamp: new Date(2026, 10, 28, 13, 55) },
        { id: 'message-3', author: michale, text: "Agreed! Excited to see everyone's ideas.", timeStamp: new Date(2026, 10, 28, 13, 55) },
        { id: 'message-4', author: charlie, text: 'I am looking forward to the design challenge.', timeStamp: new Date(2026, 10, 28, 13, 55) }
    ];
    const reactionState = {
        'message-1': { '👍': { count: 2, mine: false }, '🎉': { count: 1, mine: false } },
        'message-2': {},
        'message-3': { '❤️': { count: 1, mine: true } },
        'message-4': {}
    };

    let nextMessageId = 5;
    let inputStart = 0;
    let inputEnd = 0;
    let activeMessageId = '';
    let chatUI;
    let composerPicker;
    let reactionPicker;

    const chatElement = document.getElementById('chat-ui-reactions');

    chatUI = new ej.interactivechat.ChatUI({
        user: currentUser,
        messages,
        headerText: 'Design Community',
        showTimeStamp: true,
        messageToolbarSettings: {
            items: [
                { type: 'Button', iconCss: 'chat-reaction-icon', cssClass: 'chat-reaction-toolbar-item' },
                { type: 'Button', iconCss: 'e-icons e-chat-copy' },
                { type: 'Button', iconCss: 'e-icons e-chat-reply' },
                { type: 'Button', iconCss: 'e-icons e-chat-pin' },
                { type: 'Button', iconCss: 'e-icons e-chat-trash' }
            ],
            itemClicked: (args) => {
                if (args.item?.cssClass !== 'chat-reaction-toolbar-item' || !args.message) {
                    return;
                }
                activeMessageId = String(args.message.id);
                args.cancel = true;
                openReactionPicker(args.event);
            }
        },
        messageTemplate: ({ message }) => {
            const author = message.author;
            const messageId = String(message.id);
            const isOwn = author.id === currentUser.id;
            const timeStamp = message.timeStamp instanceof Date ? message.timeStamp : new Date(message.timeStamp);
            const timeText = timeStamp.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });

            const avatar = isOwn ? '' :
                `<div class="chat-avatar-wrapper">
                    <img class="chat-message-avatar" src="${escapeHtml(author.avatarUrl || '')}" alt="${escapeHtml(author.user)}">
                    <span class="chat-avatar-status ${author.id === michale.id ? 'online' : 'busy'}"></span>
                </div>`;

            const meta = `
                <div class="chat-message-meta">
                    ${isOwn ? '' : `<span class="chat-message-author">${escapeHtml(author.user)}</span>`}
                    <span class="chat-message-time">${escapeHtml(timeText)}</span>
                </div>`;

            return `
                <div class="chat-message-layout${isOwn ? ' is-own' : ''}">
                    ${avatar}
                    <div class="chat-message-main">
                        ${meta}
                        <div class="chat-message-bubble">
                            <div class="chat-message-text">${escapeHtml(message.text || '')}</div>
                            <div class="chat-reaction-bar" data-message-id="${escapeHtml(messageId)}">
                                ${getReactionMarkup(messageId)}
                            </div>
                        </div>
                    </div>
                </div>`;
        },
        footerTemplate: () => `
            <div class="chat-custom-footer">
                <button id="chat-composer-emoji" class="chat-composer-emoji e-btn" type="button" aria-label="Insert emoji"></button>
                <textarea id="chat-composer-input" class="chat-composer-input e-input" rows="1" placeholder="Type a message" aria-label="Type a message"></textarea>
                <button id="chat-composer-send" class="e-btn e-primary chat-composer-send" type="button" aria-label="Send message">
                    <span class="e-icons e-send"></span>
                </button>
            </div>`
    });
    chatUI.appendTo('#chat-ui-reactions');

    const input = document.getElementById('chat-composer-input');
    const sendButton = document.getElementById('chat-composer-send');

    composerPicker = new ej.emojipicker.EmojiPicker({
        enablePersistence: true,
        select: (args) => {
            insertAtCaret(args.item.value);
            input.focus();
        },
        close: () => input.focus()
    });
    composerPicker.appendTo('#chat-composer-emoji');
    const saveSelection = () => {
        inputStart = input.selectionStart;
        inputEnd = input.selectionEnd;
    };

    input.addEventListener('click', saveSelection);
    input.addEventListener('keyup', saveSelection);
    input.addEventListener('select', saveSelection);
    input.addEventListener('input', saveSelection);
    input.addEventListener('blur', saveSelection);

    const insertAtCaret = (value) => {
        input.setRangeText(value, inputStart, inputEnd, 'end');
        saveSelection();
        input.dispatchEvent(new Event('input', { bubbles: true }));
    };
    const sendMessage = () => {
        const text = input.value.trim();
        if (!text) {
            input.focus();
            return;
        }
        const messageId = 'message-' + nextMessageId++;
        reactionState[messageId] = {};
        chatUI.addMessage({ id: messageId, author: currentUser, text, timeStamp: new Date() });
        input.value = '';
        inputStart = inputEnd = 0;
        input.focus();
    };

    sendButton.addEventListener('click', sendMessage);
    input.addEventListener('keydown', (event) => {
        if (event.key === 'Enter' && !event.shiftKey) {
            event.preventDefault();
            sendMessage();
        }
    });
    const reactionAnchor = document.createElement('div');
    reactionAnchor.className = 'chat-reaction-picker-anchor';
    document.body.appendChild(reactionAnchor);
    reactionPicker = new ej.emojipicker.EmojiPicker({
        showButton: false,
        enableSearch: false,
        showRecent: false,
        popupWidth: 260,
        popupHeight: 250,
        select: (args) => {
            if (activeMessageId) {
                addReaction(activeMessageId, args.item.value);
            }
            reactionPicker.hide();
            activeMessageId = '';
        }
    });
    reactionPicker.appendTo(reactionAnchor);

    const openReactionPicker = (event) => {
        const target = event?.target;
        const toolbarButton = target?.closest('.e-toolbar-item, .e-btn');
        const rect = toolbarButton?.getBoundingClientRect() || chatElement.getBoundingClientRect();
        reactionAnchor.style.left = Math.max(8, Math.min(rect.left, window.innerWidth - 270)) + 'px';
        reactionAnchor.style.top = Math.max(8, Math.min(rect.bottom + 6, window.innerHeight - 100)) + 'px';
        reactionPicker.show();
    };

    const addReaction = (messageId, emoji) => {
        const reactions = reactionState[messageId] || (reactionState[messageId] = {});
        const entry = reactions[emoji] || (reactions[emoji] = { count: 0, mine: false });
        if (entry.mine) {
            return;
        }
        entry.count++;
        entry.mine = true;
        renderReactionBar(messageId);
    };

    const toggleReaction = (messageId, emoji) => {
        const reactions = reactionState[messageId];
        const entry = reactions?.[emoji];
        if (!entry) {
            return;
        }
        if (entry.mine) {
            entry.count--;
        } else {
            entry.count++;
        }
        entry.mine = !entry.mine;
        if (entry.count <= 0) {
            delete reactions[emoji];
        }
        renderReactionBar(messageId);
    };

    const renderReactionBar = (messageId) => {
        const bar = chatElement.querySelector(`.chat-reaction-bar[data-message-id="${messageId}"]`);
        if (bar) {
            bar.innerHTML = getReactionMarkup(messageId);
        }
    };
    function getReactionMarkup(messageId) {
        const reactions = reactionState[messageId] || {};

        return Object.keys(reactions).map((emoji) => {
            const { count, mine } = reactions[emoji];

            return `<button type="button" class="chat-reaction-chip${mine ? ' e-pressed' : ''}"
                data-emoji="${escapeHtml(emoji)}" aria-pressed="${mine}"
                aria-label="${escapeHtml(emoji)}, ${count} reactions${mine ? ', you reacted' : ''}">
                <span class="chat-reaction-emoji">${escapeHtml(emoji)}</span>
                <span class="chat-reaction-count">${count}</span>
            </button>`;
        }).join('');
    }
    chatElement.addEventListener('click', (event) => {
        const chip = event.target.closest('.chat-reaction-chip');
        if (!chip) {
            return;
        }
        const bar = chip.closest('.chat-reaction-bar');
        const messageId = bar?.getAttribute('data-message-id');
        const emoji = chip.getAttribute('data-emoji');
        if (messageId && emoji) {
            toggleReaction(messageId, emoji);
        }
    });
    function escapeHtml(value) {
        return value.replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    }
};
