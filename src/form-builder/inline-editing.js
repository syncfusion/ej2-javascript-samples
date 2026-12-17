
window.default = function () {
    if (typeof loadCultureFiles === 'function') loadCultureFiles();
    
    ej.formbuilder.FormBuilder.Inject(ej.formbuilder.InlineEditing);

    var formBuilder = new ej.formbuilder.FormBuilder({
        mode: 'Developer',
        enableInlineEditing: true,
        schema: {
            properties: {},
            layout: [],
            settings: {
                name: 'Untitled Form',
                width: '100%'
            }
        }
    });

    formBuilder.appendTo('#form-builder-control');
};