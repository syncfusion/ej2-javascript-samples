this.default = function () {
    var hostUrl = 'https://services.syncfusion.com/js/production/';

    var editor = new ej.richtexteditorui.RichTextEditorUI({
        toolbarSettings: {
            items: [
                'Undo', 'Redo', '|', 'Bold', 'Italic', 'Underline', 'Strikethrough', 'InlineCode', '|',
                'Link', 'Image', 'Video', 'Audio', 'Table', 'CodeBlock', 'HorizontalLine', 'Quote', '|',
                'Formats', 'Alignment', 'LineHeight', 'Callout', '|',
                'BulletFormatList', 'NumberFormatList', 'Checklist', '|', 'Outdent', 'Indent', '|',
                'FontColor', 'BackgroundColor', 'FontName', 'FontSize', '|', 'LowerCase', 'UpperCase', '|',
                'Superscript', 'Subscript', '|', 'ClearFormat'],
            itemClicked: itemClick
        },
        slashCommandSettings: {
            itemSelect: slashCommandItemSelect
        },
        created: create,
        destroyed: destroyed,
        focus: focus,
        blur: blur,
        beforeCommandExecute: beforeCommandExecute,
        commandExecuted: commandExecuted,
        beforeKeyAction: beforeKeyAction,
        change: change,
        beforeDialogOpen: beforeDialogOpen,
        beforeDialogClose: beforeDialogClose,
        beforeFileUpload: beforeFileUpload,
        beforeFileDrop: beforeFileDrop,
        resizeStart: resizeStart,
        resizing: resizing,
        resizeStop: resizeStop,
        fileSelected: fileSelected,
        fileUploading: fileUploading,
        fileUploadSuccess: fileUploadSuccess,
        fileUploadFailed: fileUploadFailed,
        fileRemoving: fileRemoving,
        beforePasteCleanup: beforePasteCleanup,
        afterPasteCleanup: afterPasteCleanup,
        imageSettings: {
            uploadUrl: hostUrl + 'api/RichTextEditor/SaveFile',
            removeUrl: hostUrl + 'api/RichTextEditor/DeleteFile',
            imageUrl: hostUrl + 'RichTextEditor/'
        },
        extensions: [ej.richtexteditorui.standardExtension]
    });

    editor.appendTo('#editor');

    var clear = new ej.buttons.Button();
    clear.appendTo('#clear');
    document.getElementById('clear').onclick = function () {
        document.getElementById('EventLog').innerHTML = '';
    };

    function appendElement(html) {
        var span = document.createElement('span');
        span.innerHTML = html;
        var log = document.getElementById('EventLog');
        log.insertBefore(span, log.firstChild);
    }
    function create() { 
        appendElement('Rich Text Editor UI <b>create</b> event called<hr>'); 
    }
    function destroyed() { 
        appendElement('Rich Text Editor UI <b>destroyed</b> event called<hr>'); 
    }
    function focus() { 
        appendElement('Rich Text Editor UI <b>focus</b> event called<hr>'); 
    }
    function blur() { 
        appendElement('Rich Text Editor UI <b>blur</b> event called<hr>'); 
    }
    function beforeCommandExecute(args) { 
        appendElement('<b>' + args.command + '</b> command is about to execute<hr>'); 
    }

    function commandExecuted(args) { 
        appendElement('<b>' + args.command + '</b> command is executed with status <b>' + args.status + '</b><hr>'); 
    }

    function beforeKeyAction(args) { 
        appendElement('<b>' + args.key + '</b> key action is about to run<hr>'); 
    }

    function change() { 
        appendElement('Rich Text Editor UI <b>change</b> event called<hr>'); 
    }
    function itemClick(args) { 
        appendElement('Rich Text Editor UI <b>toolbar click</b> event called (itemId: ' + args.itemId + ')<hr>'); 
    }
    function beforeDialogOpen() { 
        appendElement('Rich Text Editor UI <b>beforeDialogOpen</b> event called<hr>'); 
    }
    function beforeDialogClose() { 
        appendElement('Rich Text Editor UI <b>beforeDialogClose</b> event called<hr>'); 
    }
    function beforeFileUpload() { 
        appendElement('Rich Text Editor UI <b>beforeFileUpload</b> event called<hr>'); 
    }
    function beforeFileDrop() { 
        appendElement('Rich Text Editor UI <b>beforeFileDrop</b> event called<hr>'); 
    }
    function slashCommandItemSelect() { 
        appendElement('Rich Text Editor UI <b>slashCommandItemSelect</b> event called<hr>'); 
    }
    function fileSelected() { 
        appendElement('Rich Text Editor UI <b>fileSelected</b> event called<hr>'); 
    }
    function fileUploading() { 
        appendElement('Rich Text Editor UI <b>fileUploading</b> event called<hr>'); 
    }
    function fileUploadSuccess() { 
        appendElement('Rich Text Editor UI <b>fileUploadSuccess</b> event called<hr>'); 
    }
    function fileUploadFailed() { 
        appendElement('Rich Text Editor UI <b>fileUploadFailed</b> event called<hr>'); 
    }
    function fileRemoving() { 
        appendElement('Rich Text Editor UI <b>fileRemoving</b> event called<hr>'); 
    }
    function resizeStart() { 
        appendElement('Rich Text Editor UI <b>resizeStart</b> event called<hr>'); 
    }
    function resizing() { 
        appendElement('Rich Text Editor UI <b>resizing</b> event called<hr>'); 
    }
    function resizeStop() { 
        appendElement('Rich Text Editor UI <b>resizeStop</b> event called<hr>'); 
    }
    function beforePasteCleanup() {
        appendElement('Rich Text Editor UI <b>beforePasteCleanup</b> event called<hr>');
    }
    function afterPasteCleanup() {
        appendElement('Rich Text Editor UI <b>afterPasteCleanup</b> event called<hr>');
    }
};
