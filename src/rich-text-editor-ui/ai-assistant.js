this.default = function () {
    var activeAbortController = null;
    var backendProvider = {
        start: function (request, handlers) {
            var controller = new AbortController();
            if (activeAbortController) {
                activeAbortController.abort();
            }
            activeAbortController = controller;
            var eventId = 0;
            var emitEvent = function (event, data) {
                handlers.onEvent({
                    id: ++eventId,
                    event: event,
                    data: data
                });
            };
            var processRequest = function () {
                return Promise.resolve(window.getUserID()).then(function (userID) {
                    var turns = Array.isArray(request.history) ? request.history.slice() : [];
                    var message = '';
                    if (turns.length && turns[turns.length - 1].role === 'user') {
                        message = String(turns[turns.length - 1].content || '');
                    } else if (request.userMessage && Array.isArray(request.userMessage.segments)) {
                        message = request.userMessage.segments
                            .map(function (s) { return s.type === 'text' ? (s.text || '') : ''; }).join('').trim();
                    }
                    return fetch(window.AI_SERVICE_URL + '/api/stream', {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json',
                            'Authorization': userID
                        },
                        body: JSON.stringify({
                            message: message
                        }),
                        signal: controller.signal
                    }).then(function (response) {
                        if (!response.ok) {
                            return response.text().then(function (errorText) {
                                throw new Error(errorText || 'HTTP Error ' + response.status);
                            });
                        }

                        if (!response.body) {
                            throw new Error('AI response stream is unavailable.');
                        }

                        var reader = response.body
                            .pipeThrough(new TextDecoderStream())
                            .getReader();

                        var readChunk = function () {
                            return reader.read().then(function (result) {
                                if (result.done) {
                                    return;
                                }
                                if (result.value) {
                                    emitEvent('text.delta', {
                                        text: result.value
                                    });
                                }
                                return readChunk();
                            });
                        };

                        return readChunk().then(function () {
                            reader.releaseLock();
                        }, function (error) {
                            reader.releaseLock();
                            throw error;
                        });
                    });
                }).then(function () {
                    emitEvent('run.finished', {
                        status: 'complete',
                        canContinue: false
                    });
                }).catch(function (error) {
                    if (error.name !== 'AbortError') {
                        handlers.onError({
                            code: 'ai_request_error',
                            message: error.message,
                            retryable: true
                        });
                    }
                }).then(function () {
                    handlers.onClose();
                    if (activeAbortController === controller) {
                        activeAbortController = null;
                    }
                });
            };
            processRequest();
            return {
                abort: function () {
                    controller.abort();
                }
            };
        },
        cancel: function (_runId) {
            if (activeAbortController) {
                activeAbortController.abort();
                activeAbortController = null;
            }
        }
    };
    var editor = new ej.richtexteditorui.RichTextEditorUI({
        value: '<h3>AI Assistant in the Modern Rich Text Editor</h3><p>The Modern Rich Text Editor AI Assistant helps users create, improve, and manage content directly within the editor. Users can chat with AI, run commands on selected text or the document, ask questions, and insert or replace content with AI responses.</p><h4>Key Features</h4><ul><li><strong>Chat with AI:</strong> Ask questions and get writing assistance.</li><li><strong>AI Commands:</strong> Rewrite, summarize, expand, or proofread content.</li><li><strong>AI Query:</strong> Ask questions about the document or selected text.</li><li><strong>Insert or Replace:</strong> Add AI responses to the document or replace existing content.</li></ul><h4>Getting Started</h4><p>Select text or place the cursor in the document, choose an AI command or open the AI Assistant, enter a prompt, and review the response. You can then insert the response or use it to replace existing content.</p><blockquote><p>AI supports the writing process while users remain in control of the final content.</p></blockquote>',
        valueFormat: 'html',
        extensions: [ej.richtexteditorui.basicExtension, ej.richtexteditorui.aiAssistExtension, ej.richtexteditorui.markdownExtension, ej.richtexteditorui.linkExtension, ej.richtexteditorui.imageExtension, ej.richtexteditorui.tableExtension],
        toolbarSettings: {
            items: ['AIQuickActions', 'AIAssist', '|', 'Undo', 'Redo', '|', 'Bold', 'Italic', 'Underline', '|', 'Formats', 'Alignment', '|', 'BulletFormatList', 'NumberFormatList', '|', 'Link', 'Image', 'Table']
        },
        aiAssistSettings: {
            provider: backendProvider,
            enableHistory: true,
            promptPlaceholder: 'Ask AI anything...',
            promptSuggestions: [
                'Improve this content',
                'Summarize this document',
                'Fix grammar and spelling'
            ],
            skills: [
                { id: 'proofread', name: 'Proofread', description: 'Fix spelling and grammar', sample: 'Proofread the selection' },
                { id: 'outline', name: 'Outline', description: 'Turn notes into an outline', sample: 'Outline this document' }
            ],
            connectors: [
                { id: 'web', name: 'Web search', description: 'Search the public web', tools: [{ id: 'search' }] },
                {
                    id: 'gdrive', name: 'Google Drive', serverUrl: 'https://mcp.example.com/drive', status: 'connected',
                    tools: [{ id: 'search_files' }, { id: 'read_file' }, { id: 'list_folders' }]
                }
            ],
            allowCustomConnectors: true
        }
    });
    editor.appendTo('#editor');
};
