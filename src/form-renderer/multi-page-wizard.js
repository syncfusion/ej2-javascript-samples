this.default = function () {
    
    if (typeof loadCultureFiles === 'function') loadCultureFiles();
    
    var formRenderer = new ej.formrenderer.FormRenderer({
        schema: window.pagingSchema
    });
    formRenderer.appendTo('#form-renderer-control');
};