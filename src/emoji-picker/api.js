/* jshint esversion: 11 */
this.default = function () {
    const log = document.getElementById('api-events');
    const selected = document.getElementById('api-selection');
    const lifecycle = document.getElementById('api-lifecycle');
    const state = {
        enableSearch: true,
        showRecent: true,
        disabled: false,
        enableRtl: false,
        enablePersistence: false,
        items: [],
        iconCss: 'e-icons e-emoji',
        popupWidth: 'auto',
        popupHeight: 'auto'
    };
    let picker;
    let destroyed = false;
    // Event logging
    function logEvent(name, description, detail) {
        const entry = document.createElement('li');
        const eventName = document.createElement('strong');
        const eventDescription = document.createElement('span');
        eventName.className = 'api-event-name';
        eventName.textContent = name;
        eventDescription.className = 'api-event-description';
        eventDescription.textContent = ' ' + description;
        entry.appendChild(eventName);
        entry.appendChild(eventDescription);
        if (detail) {
            const eventDetail = document.createElement('span');
            eventDetail.className = 'api-event-detail';
            eventDetail.textContent = ' — ' + detail;
            entry.appendChild(eventDetail);
        }
        entry.title = new Date().toLocaleTimeString();
        log.insertBefore(entry, log.firstChild);
        while (log.children.length > 20) {
            log.removeChild(log.lastElementChild);
        }
    }
    // Update picker properties
    function update(properties) {
        Object.assign(state, properties);
        if (!destroyed) {
            picker.setProperties(properties);
            picker.dataBind();
        }
    }
    // Create picker
    function createPicker() {
        destroyed = false;
        picker = new ej.emojipicker.EmojiPicker({
            ...state,
            created: () => {
                logEvent('created', 'event is called');
            },
            beforeOpen: () => {
                logEvent('beforeOpen', 'event is called');
            },
            open: () => {
                logEvent('open', 'event is called');
            },
            search: (args) => {
                logEvent('search', 'event is called', '"' + args.query + '", ' + args.items.length + ' results');
            },
            select: (args) => {
                selected.textContent = args.item.value + ' ' + args.item.name;
                logEvent('select', 'event is called', args.item.value + ', ' + args.item.name + ', source: ' + args.source);
            },
            beforeClose: (args) => {
                const target = args.event && args.event.target;
                args.cancel = target instanceof Element &&
                    !!ej.base.closest(target, '.api-sidebar');
                logEvent('beforeClose', 'event is called');
            },
            close: () => {
                logEvent('close', 'event is called');
            },
            destroyed: () => {
                logEvent('destroyed', 'event is called');
            }
        }, '#api-picker');
    }
    createPicker();
    // Native checkbox property controls
    const checkboxProperties = [
        'enableSearch',
        'showRecent',
        'disabled',
        'enableRtl',
        'enablePersistence'
    ];
    checkboxProperties.forEach((property) => {
        const control = document.getElementById('api-' + property);
        control.checked = state[property];
        control.addEventListener('change', () => {
            const properties = {};
            properties[property] = control.checked;
            update(properties);
        });
    });
    // Picker icon
    new ej.dropdowns.DropDownList({
        cssClass: 'emoji-api-options',
        dataSource: ['Smile', 'Heart', 'Star'],
        value: 'Smile',
        change: (args) => {
            update({
                iconCss: args.value === 'Heart' ? 'e-icons e-api-heart' :
                    args.value === 'Star' ? 'e-icons e-api-star' :
                        'e-icons e-emoji'
            });
        }
    }, '#api-icon');
    // Popup width
    new ej.inputs.NumericTextBox({
        min: 240,
        max: 480,
        format: 'n0',
        decimals: 0,
        validateDecimalOnType: true,
        placeholder: 'auto',
        showClearButton: true,
        change: (args) => {
            update({
                popupWidth: args.value == null ? 'auto' : args.value + 'px'
            });
        }
    }, '#api-popupWidth');
    // Popup height
    new ej.inputs.NumericTextBox({
        min: 200,
        max: 400,
        format: 'n0',
        decimals: 0,
        validateDecimalOnType: true,
        placeholder: 'auto',
        showClearButton: true,
        change: (args) => {
            update({
                popupHeight: args.value == null ? 'auto' : args.value + 'px'
            });
        }
    }, '#api-popupHeight');
    // Picker methods
    ['show', 'hide', 'toggle', 'focusIn'].forEach((method) => {
        document.getElementById('api-' + method).onclick = () => {
            if (destroyed) {
                return;
            }
            logEvent(method, 'action is called');
            switch (method) {
                case 'show':
                    picker.show();
                    break;
                case 'hide':
                    picker.hide();
                    break;
                case 'toggle':
                    picker.toggle();
                    break;
                case 'focusIn':
                    picker.focusIn();
                    break;
            }
            logEvent(method, 'action is completed');
        };
    });
    // Destroy and recreate
    lifecycle.onclick = () => {
        if (destroyed) {
            createPicker();
            lifecycle.textContent = 'Destroy';
            logEvent('create', 'action is completed');
        }
        else {
            logEvent('destroy', 'action is called');
            picker.destroy();
            destroyed = true;
            lifecycle.textContent = 'Re-create';
            logEvent('destroy', 'action is completed');
        }
        ['show', 'hide', 'toggle', 'focusIn'].forEach((method) => {
            document.getElementById('api-' + method).disabled = destroyed;
        });
    };
    document.getElementById('api-clear').onclick = () => {
        log.textContent = '';
    };
};
