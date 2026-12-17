/**
 * File Manager full functionalities sample
 */
 this.default = function() {
     var hostUrl = 'https://physical-service.syncfusion.com/';
     var fileObject = new ej.filemanager.FileManager({
            ajaxSettings: {
                url: hostUrl + 'api/FileManager/FileOperations',
                getImageUrl: hostUrl + 'api/FileManager/GetImage',
                uploadUrl: hostUrl + 'api/FileManager/Upload',
                downloadUrl: hostUrl + 'api/FileManager/Download'    
            },
            toolbarSettings: { items: ['NewFolder', 'SortBy', 'Refresh', 'Cut', 'Copy', 'Paste', 'Move', 'Delete', 'Download', 'Rename', 'Selection', 'View', 'Details'] },
            view: 'Details',
            contextMenuSettings: {
                file: [ "Cut", "Copy", "Move", "|", "Delete", "Download", "Rename", "|", "Details"],
                folder: [ "Cut", "Copy", "Paste", "Move", "|", "Delete", "Download", "Rename", "|", "Details"],
                layout: ["SortBy", "View", "Refresh", "|", "Paste", "|", "NewFolder", "|", "Details", "|", "SelectAll"],
                visible: true
            },
            detailsViewSettings: {
                columns: [
                    {
                        field: 'name', headerText: 'Name', customAttributes: { class: 'e-fe-grid-name' }
                    },
                    {
                        field: '_fm_modified', headerText: 'DateModified', format: 'MM/dd/yyyy hh:mm a'
                    },
                    {
                        field: 'size', headerText: 'Size', template: '<span class="e-fe-size">${size}</span>', format: 'n2'
                    }
                ]
            }
        });
    fileObject.appendTo('#filemanager');
};