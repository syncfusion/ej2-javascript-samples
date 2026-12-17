/* jshint esversion: 6 */

/**
 * BPMN editor: open a BPMN 2.0 file from another modeler, edit it, and save it back as BPMN.
 */
ej.diagrams.Diagram.Inject(ej.diagrams.BpmnDiagrams, ej.diagrams.UndoRedo, ej.diagrams.DiagramContextMenu, ej.diagrams.ImportAndExportBPMN, ej.diagrams.PrintAndExport);

this.default = function () {

    // ---------- Palette ----------

    // Symbol ids are used as CSS selectors by the palette, so they have no spaces; the label is what people see.
    function flowNode(id, label, width, height, shape) {
        return { id: id, width: width, height: height, shape: shape, tooltip: { content: label }, addInfo: { label: label } };
    }

    function flow(id, label, shape) {
        return {
            id: id, type: 'Orthogonal', sourcePoint: { x: 0, y: 0 }, targetPoint: { x: 50, y: 50 }, shape: shape,
            tooltip: { content: label }, addInfo: { label: label }
        };
    }

    var palettes = [
        {
            id: 'events', title: 'Events', expanded: true, symbols: [
                flowNode('StartEvent', 'Start', 40, 40, { type: 'Bpmn', shape: 'Event', event: { event: 'Start' } }),
                flowNode('IntermediateEvent', 'Intermediate', 40, 40, { type: 'Bpmn', shape: 'Event', event: { event: 'Intermediate' } }),
                flowNode('EndEvent', 'End', 40, 40, { type: 'Bpmn', shape: 'Event', event: { event: 'End' } }),
                flowNode('NonInterruptingStartEvent', 'NonInterruptingStart', 40, 40, { type: 'Bpmn', shape: 'Event',
                    event: { event: 'NonInterruptingStart' } })
            ]
        },
        {
            id: 'activities', title: 'Activities', expanded: true, symbols: [
                flowNode('Task', 'Task', 96, 64, { type: 'Bpmn', shape: 'Activity', activity: { activity: 'Task' } }),
                flowNode('SubProcess', 'Sub-process', 96, 64, {
                    type: 'Bpmn', shape: 'Activity', activity: { activity: 'SubProcess', subProcess: { collapsed: true } }
                }),
                flowNode('CallActivity', 'Call activity', 96, 64, { type: 'Bpmn', shape: 'Activity', activity: { activity: 'Task', task: { call: true } } }),
                flowNode('UserTask', 'User task', 96, 64, { type: 'Bpmn', shape: 'Activity',
                    activity: { activity: 'Task', task: { type: 'User' } } })
            ]
        },
        {
            id: 'gateways', title: 'Gateways', expanded: true, symbols: [
                flowNode('ExclusiveGateway', 'Exclusive', 50, 50, { type: 'Bpmn', shape: 'Gateway', gateway: { type: 'Exclusive' } }),
                flowNode('ParallelGateway', 'Parallel', 50, 50, { type: 'Bpmn', shape: 'Gateway', gateway: { type: 'Parallel' } }),
                flowNode('InclusiveGateway', 'Inclusive', 50, 50, { type: 'Bpmn', shape: 'Gateway', gateway: { type: 'Inclusive' } }),
                flowNode('EventBasedGateway', 'Event-based', 50, 50, { type: 'Bpmn', shape: 'Gateway', gateway: { type: 'EventBased' } })
            ]
        },
        {
            id: 'data', title: 'Data and artifacts', expanded: true, symbols: [
                flowNode('DataObject', 'Data object', 40, 50, { type: 'Bpmn', shape: 'DataObject', dataObject: { type: 'None' } }),
                flowNode('DataStore', 'Data store', 50, 50, { type: 'Bpmn', shape: 'DataSource' }),
                flowNode('TextAnnotation', 'Annotation', 90, 50, { type: 'Bpmn', shape: 'TextAnnotation' })
            ]
        },
        {
            id: 'flows', title: 'Flows', expanded: true, symbols: [
                flow('SequenceFlow', 'Sequence', { type: 'Bpmn', flow: 'Sequence', sequence: 'Normal' }),
                flow('MessageFlow', 'Message', { type: 'Bpmn', flow: 'Message', message: 'Default' }),
                flow('AssociationFlow', 'Association', { type: 'Bpmn', flow: 'Association', association: 'Directional' })
            ]
        }
    ];

    //Initializes the context menu for shapes.
    var contextMenu = {
      show: true, items: [
        {
          text: 'Ad-Hoc', id: 'Adhoc',
          items: [{ text: 'None', iconCss: 'e-adhocs e-bpmn-event e-bpmn-icons e-None', id: 'AdhocNone' },
          { iconCss: 'e-adhocs e-bpmn-icons e-adhoc', text: 'Ad-Hoc', id: 'AdhocAdhoc' }]
        }, {
          text: 'Loop', id: 'Loop',
          items: [{ text: 'None', iconCss: 'e-loop e-bpmn-icons e-None', id: 'LoopNone' },
          { text: 'Standard', iconCss: 'e-loop e-bpmn-icons e-Loop', id: 'Standard' },
          { text: 'Parallel Multi-Instance', iconCss: 'e-loop e-bpmn-icons e-ParallelMI', id: 'ParallelMultiInstance' },
          { text: 'Sequence Multi-Instance', iconCss: 'e-loop e-bpmn-icons e-SequentialMI', id: 'SequenceMultiInstance' }]
        }, {
          text: 'Compensation', id: 'taskCompensation',
          items: [{ text: 'None', iconCss: 'e-compensation e-bpmn-icons e-None', id: 'CompensationNone' },
          { iconCss: 'e-compensation e-bpmn-icons e-Compensation', text: 'Compensation', id: 'CompensationCompensation' }]
        }, {
          text: 'Activity-Type', id: 'Activity-Type',
          items: [{ text: 'Collapsed sub-process', iconCss: 'e-bpmn-icons e-SubProcess', id: 'CollapsedSubProcess' },
          { iconCss: 'e-bpmn-icons e-Task', text: 'Expanded sub-process', id: 'ExpandedSubProcess' }]
        }, {
          text: 'Boundry', id: 'Boundry',
          items: [{ text: 'Default', iconCss: 'e-boundry e-bpmn-icons e-Default', id: 'Default' },
          { text: 'Call', iconCss: 'e-boundry e-bpmn-icons e-Call', id: 'BoundryCall' },
          { text: 'Event', iconCss: 'e-boundry e-bpmn-icons e-Event', id: 'BoundryEvent' }]
        }, {
          text: 'Data Object', id: 'DataObject',
          items: [{ text: 'None', iconCss: 'e-data e-bpmn-icons e-None', id: 'DataObjectNone' },
          { text: 'Input', iconCss: 'e-data e-bpmn-icons e-DataInput', id: 'Input' },
          { text: 'Output', iconCss: 'e-data e-bpmn-icons e-DataOutput', id: 'Output' }]
        }, {
          text: 'Collection', id: 'collection',
          items: [{ text: 'None', iconCss: 'e-collection e-bpmn-icons e-None', id: 'collectionNone' },
          { text: 'Collection', iconCss: 'e-collection e-bpmn-icons e-ParallelMI', id: 'Collectioncollection' }]
        }, {
          text: 'Call', id: 'DeftCall',
          items: [{ text: 'None', iconCss: 'e-call e-bpmn-icons e-None', id: 'CallNone' },
          { text: 'Call', iconCss: 'e-call e-bpmn-icons e-CallActivity', id: 'CallCall' }]
        }, {
          text: 'Trigger Result', id: 'TriggerResult',
          items: [{ text: 'None', id: 'TriggerNone', iconCss: 'e-trigger e-bpmn-icons e-None' },
          { text: 'Message', id: 'Message', iconCss: 'e-trigger e-bpmn-icons e-InMessage' },
          { text: 'Multiple', id: 'Multiple', iconCss: 'e-trigger e-bpmn-icons e-InMultiple' },
          { text: 'Parallel', id: 'Parallel', iconCss: 'e-trigger e-bpmn-icons e-InParallelMultiple' },
          { text: 'Signal', id: 'Signal', iconCss: 'e-trigger e-bpmn-icons e-InSignal' },
          { text: 'Timer', id: 'Timer', iconCss: 'e-trigger e-bpmn-icons e-InTimer' },
          { text: 'Cancel', id: 'Cancel', iconCss: 'e-trigger e-bpmn-icons e-CancelEnd' },
          { text: 'Escalation', id: 'Escalation', iconCss: 'e-trigger e-bpmn-icons e-InEscalation' },
          { text: 'Error', id: 'Error', iconCss: 'e-trigger e-bpmn-icons e-InError' },
          { text: 'Compensation', id: 'triggerCompensation', iconCss: 'e-trigger e-bpmn-icons e-InCompensation' },
          { text: 'Terminate', id: 'Terminate', iconCss: 'e-trigger e-bpmn-icons e-TerminateEnd' },
          { text: 'Conditional', id: 'Conditional', iconCss: 'e-trigger e-bpmn-icons e-InConditional' },
          { text: 'Link', id: 'Link', iconCss: 'e-trigger e-bpmn-icons e-ThrowLinkin' }
          ]
        },
        {
          text: 'Event Type', id: 'EventType',
          items: [{ text: 'Start', id: 'Start', iconCss: 'e-event e-bpmn-icons e-NoneStart', },
          { text: 'Intermediate', id: 'Intermediate', iconCss: 'e-event e-bpmn-icons e-InterruptingNone' },
          { text: 'NonInterruptingStart', id: 'NonInterruptingStart', iconCss: 'e-event e-bpmn-icons e-Noninterruptingstart' },
          { text: 'ThrowingIntermediate', id: 'ThrowingIntermediate', iconCss: 'e-event e-bpmn-icons e-ThrowingIntermediate' },
          {
            text: 'NonInterruptingIntermediate', id: 'NonInterruptingIntermediate',
            iconCss: 'e-event e-bpmn-icons e-NoninterruptingIntermediate'
          },
          { text: 'End', id: 'End', iconCss: 'e-event e-bpmn-icons e-NoneEnd' }]
        }, {
          text: 'Task Type', id: 'TaskType',
          items: [
            { text: 'None', id: 'TaskNone', iconCss: 'e-task e-bpmn-icons e-None' },
            { text: 'Service', id: 'Service', iconCss: 'e-task e-bpmn-icons e-ServiceTask' },
            { text: 'BusinessRule', id: 'BusinessRule', iconCss: 'e-task e-bpmn-icons e-BusinessRule' },
            { text: 'InstantiatingReceive', id: 'InstantiatingReceive', iconCss: 'e-task e-bpmn-icons e-InstantiatingReceive' },
            { text: 'Manual', id: 'Manual', iconCss: 'e-task e-bpmn-icons e-ManualCall' },
            { text: 'Receive', id: 'Receive', iconCss: 'e-task e-bpmn-icons e-InMessage' },
            { text: 'Script', id: 'Script', iconCss: 'e-task e-bpmn-icons e-ScriptCall' },
            { text: 'Send', id: 'Send', iconCss: 'e-task e-bpmn-icons e-OutMessage' },
            { text: 'User', id: 'User', iconCss: 'e-task e-bpmn-icons e-UserCall' },
          ]
        }, {
          text: 'GateWay', id: 'GateWay',
          iconCss: 'e-bpmn-icons e-Gateway', items: [
            { text: 'None', id: 'GatewayNone', iconCss: 'e-gate e-bpmn-icons e-None' },
            { text: 'Exclusive', iconCss: 'e-gate e-bpmn-icons e-ExclusiveGatewayWithMarker', id: 'Exclusive' },
            { text: 'Inclusive', iconCss: 'e-gate e-bpmn-icons e-InclusiveGateway', id: 'Inclusive' },
            { text: 'Parallel', iconCss: 'e-gate e-bpmn-icons e-ParallelGateway', id: 'GatewayParallel' },
            { text: 'Complex', iconCss: 'e-gate e-bpmn-icons e-ComplexGateway', id: 'Complex' },
            { text: 'EventBased', iconCss: 'e-gate e-bpmn-icons e-EventBasedGateway', id: 'EventBased' },
            { text: 'ExclusiveEventBased', iconCss: 'e-gate e-bpmn-icons e-ExclusiveEventBased', id: 'ExclusiveEventBased' },
            { text: 'ParallelEventBased', iconCss: 'e-gate e-bpmn-icons e-ParallelEventBasedGatewaytostart', id: 'ParallelEventBased' }
          ]
        },
      ],
      showCustomMenuOnly: true,
    };

    //function context menu click
    function contextMenuClick(args) {
      if (diagram.selectedItems.nodes.length > 0) {
        var bpmnShape = diagram.selectedItems.nodes[0].shape;
        if (args.item.iconCss) {
          if (args.item.iconCss.indexOf('e-adhocs') > -1) {
            bpmnShape.activity.subProcess.adhoc = args.item.id === 'AdhocNone' ? false : true;
          }
          if (args.item.iconCss.indexOf('e-event') > -1) {
            bpmnShape.event.event = (args.item.id);
          }
          if (args.item.iconCss.indexOf('e-trigger') > -1) {
            bpmnShape.event.trigger = (args.item.text);
          }
          if (args.item.iconCss.indexOf('e-loop') > -1) {
            var loop = (args.item.id === 'LoopNone') ? 'None' : args.item.id;
            if (bpmnShape.activity.activity === 'Task') {
              bpmnShape.activity.task.loop = loop;
            }
            if (bpmnShape.activity.activity === 'SubProcess') {
              bpmnShape.activity.subProcess.loop = loop;
            }
          }
          if (args.item.iconCss.indexOf('e-compensation') > -1) {
            var compensation = (args.item.id === 'CompensationNone') ? false : true;
            if (bpmnShape.activity.activity === 'Task') {
              bpmnShape.activity.task.compensation = compensation;
            }
            if (bpmnShape.activity.activity === 'SubProcess') {
              bpmnShape.activity.subProcess.compensation = compensation;
            }
          }
          if (args.item.iconCss.indexOf('e-call') > -1) {
            var isCallActivity = (args.item.id === 'CallNone') ? false : true;
            if (bpmnShape.activity.activity === 'Task') {
              bpmnShape.activity.task.call = isCallActivity;
            }
          }
          if (args.item.iconCss.indexOf('e-boundry') > -1) {
            var boundaryType = args.item.id;
            if (args.item.id !== 'Default') {
              boundaryType = (args.item.id === 'BoundryEvent') ? 'Event' : 'Call';
            }
            bpmnShape.activity.subProcess.boundary = boundaryType;
          }
          if (args.item.iconCss.indexOf('e-data') > -1) {
            var dataObjectType = args.item.id === 'DataObjectNone' ? 'None' : args.item.id;
            bpmnShape.dataObject.type = dataObjectType;
          }
          if (args.item.iconCss.indexOf('e-collection') > -1) {
            var isCollection = (args.item.id === 'Collectioncollection') ? true : false;
            bpmnShape.dataObject.collection = isCollection;
          }
          if (args.item.iconCss.indexOf('e-task') > -1) {
            var taskType = args.item.id === 'TaskNone' ? 'None' : args.item.id;
            if (bpmnShape.activity.activity === 'Task') {
              bpmnShape.activity.task.type = taskType;
            }
          }
          if (args.item.iconCss.indexOf('e-gate') > -1) {
            var gatewayType = args.item.id.replace('Gateway', '');
            if (bpmnShape.shape === 'Gateway') {
              bpmnShape.gateway.type = gatewayType;
            }
          }
        }
        if (args.item.id === 'CollapsedSubProcess' || args.item.id === 'ExpandedSubProcess') {
          if (args.item.id === 'ExpandedSubProcess') {
            bpmnShape.activity.activity = 'SubProcess';
            bpmnShape.activity.subProcess.collapsed = false;
          } else {
            bpmnShape.activity.activity = 'SubProcess';
            bpmnShape.activity.subProcess.collapsed = true;
          }
        }
        diagram.dataBind();
      }
    }

    // Define a function to handle opening the context menu
    function contextMenuOpen(args) {
      var hiddenId = [];
      if (args.element.className !== 'e-menu-parent e-ul ') {
        hiddenId = ['Adhoc', 'Loop', 'taskCompensation', 'Activity-Type', 'Boundry', 'DataObject',
          'collection', 'DeftCall', 'TriggerResult', 'EventType', 'TaskType', 'GateWay'];
      }

      // Check if nodes are selected
      if (diagram.selectedItems.nodes.length) {
        for (var item of args.items) {
          var bpmnShape = diagram.selectedItems.nodes[0].shape;
          if (bpmnShape.shape !== 'DataObject' && bpmnShape.shape !== 'Gateway') {
            if (item.text === 'Ad-Hoc') {
              if (bpmnShape.activity.activity === 'SubProcess') {
                hiddenId.splice(hiddenId.indexOf(item.id), 1);
              }
            }
            if (item.text === 'Loop' || item.text === 'Compensation' || item.text === 'Activity-Type') {
              if (bpmnShape.shape === 'Activity') {
                hiddenId.splice(hiddenId.indexOf(item.id), 1);
              }
            }
            if (item.text === 'Boundry') {
              if (bpmnShape.activity.activity === 'SubProcess') {
                hiddenId.splice(hiddenId.indexOf(item.id), 1);
              }
            }
          }
          if (item.text === 'Data Object') {
            if (bpmnShape.shape === 'DataObject') {
              hiddenId.splice(hiddenId.indexOf(item.id), 1);
            }
          }
          if (item.text === 'Collection') {
            if (bpmnShape.shape === 'DataObject') {
              hiddenId.splice(hiddenId.indexOf(item.id), 1);
            }
          }
          if (item.text === 'Call') {
            if (bpmnShape.shape === 'Activity' && bpmnShape.activity.activity === 'Task') {
              hiddenId.splice(hiddenId.indexOf(item.id), 1);
            }
          }
          if (item.text === 'Trigger Result') {
            if ((bpmnShape.shape === 'Event')) {
              hiddenId.splice(hiddenId.indexOf(item.id), 1);
            }
          }
          if (item.text === 'Event Type') {
            if ((bpmnShape.shape === 'Event')) {
              hiddenId.splice(hiddenId.indexOf(item.id), 1);
            }
          }
          if (item.text === 'Task Type') {
            if ((bpmnShape.shape === 'Activity') &&
              (bpmnShape.activity.activity === 'Task')) {
              hiddenId.splice(hiddenId.indexOf(item.id), 1);
            }
          }
          if (item.text === 'GateWay') {
            if ((bpmnShape.shape === 'Gateway')) {
              hiddenId.splice(hiddenId.indexOf(item.id), 1);
            }
          }
          if (args.parentItem && args.parentItem.id === 'TriggerResult' && bpmnShape.shape === 'Event') {

            if (item.text !== 'None' && (item.text === bpmnShape.event.event || item.text === bpmnShape.event.trigger)) {
              hiddenId.push(item.id);
            }
            if (bpmnShape.event.event === 'Start') {
              if (item.text === 'Cancel' || item.text === 'Terminate' || item.text === 'Link') {
                hiddenId.push(item.id);
              }
            }
            if (bpmnShape.event.event === 'NonInterruptingStart' || item.text === 'Link') {
              if (item.text === 'Cancel' || item.text === 'Terminate' || item.text === 'Compensation' ||
                item.text === 'Error' || item.text === 'None') {
                hiddenId.push(item.id);
              }
            }
            if (bpmnShape.event.event === 'Intermediate') {
              if (item.text === 'Terminate') {
                hiddenId.push(item.id);
              }
            }
            if (bpmnShape.event.event === 'NonInterruptingIntermediate') {
              if (item.text === 'Cancel' || item.text === 'Terminate' || item.text === 'Compensation' ||
                item.text === 'Error' || item.text === 'None' || item.text === 'Link') {
                hiddenId.push(item.id);
              }
            }
            if (bpmnShape.event.event === 'ThrowingIntermediate') {
              if (item.text === 'Cancel' || item.text === 'Terminate' || item.text === 'Timer' || item.text === 'Error' ||
                item.text === 'None' || item.text === 'Pareller' || item.text === 'Conditional') {
                hiddenId.push(item.id);
              }
            }
            if (bpmnShape.event.event === 'End') {
              if (item.text === 'Parallel' || item.text === 'Timer' || item.text === 'Conditional' || item.text === 'Link') {
                hiddenId.push(item.id);
              }
            }
          }
          if (args.parentItem && args.parentItem.id === 'EventType' && bpmnShape.shape === 'Event') {
            if (item.text === bpmnShape.event.event) {
              hiddenId.push(item.id);
            }
          }
        }
      }
      args.hiddenItems = hiddenId;
    }

    // ---------- Import and export notes ----------

    function plural(count, singularText, pluralText) {
        return count + ' ' + (count === 1 ? singularText : pluralText);
    }

    // Plain-language text for the import codes; codes not listed use the library's own message.
    var importNotes = {
        BoundaryEventNotAttached: {
            kind: 'Check', text: function (count) {
                return plural(count, 'boundary event is', 'boundary events are') +
                    ' drawn in place but won’t move with the activity they’re attached to.';
            }
        },
        NodeRepositioned: {
            kind: 'Check', text: function (count) {
                return plural(count, 'shape was', 'shapes were') + ' moved slightly to fit inside its lane.';
            }
        },
        LaneMembershipConflict: {
            kind: 'Check', text: function (count) {
                return plural(count, 'shape is', 'shapes are') + ' drawn in a different lane from the one the file lists.';
            }
        },
        DanglingReference: {
            kind: 'Check', text: function (count) {
                return plural(count, 'connection points', 'connections point') + ' to something that isn’t in the file, so it wasn’t drawn.';
            }
        },
        FlattenedLane: {
            kind: 'Check', text: function (count) {
                return plural(count, 'nested lane is', 'nested lanes are') + ' shown as a top-level lane. The nesting is saved back.';
            }
        },
        MissingDiagramInfo: {
            kind: 'Kept', text: function (count) {
                return plural(count, 'element belongs', 'elements belong') + ' to another diagram in the file. It isn’t shown here and is saved back unchanged.';
            }
        },
        UnsupportedElement: {
            kind: 'Kept', text: function (count) {
                return plural(count, 'element has', 'elements have') + ' no Syncfusion shape. It’s kept and saved back unchanged.';
            }
        },
        UnsupportedAttribute: {
            kind: 'Kept', text: function (count) {
                return plural(count, 'setting isn’t', 'settings aren’t') + ' editable here. They’re saved back unchanged.';
            }
        },
        UnsupportedExtension: {
            kind: 'Kept', text: function (count) {
                return 'Vendor settings (' + plural(count, 'namespace', 'namespaces') + ') aren’t editable here. They’re saved back unchanged.';
            }
        }
    };

    function groupNotes(diagnostics, forImport) {
        var rows = {};
        diagnostics.forEach(function (diagnostic) {
            var known = forImport ? importNotes[diagnostic.code] : undefined;
            var kind = diagnostic.severity === 'Error' ? 'Error' : known ? known.kind : 'Check';
            var row = rows[diagnostic.code] || (rows[diagnostic.code] = { kind: kind, code: diagnostic.code, text: diagnostic.message, ids: [] });
            if (diagnostic.elementId && row.ids.indexOf(diagnostic.elementId) < 0) { row.ids.push(diagnostic.elementId); }
            var extension = diagnostic.namespace;
            if (extension && row.ids.indexOf(extension) < 0) { row.ids.push(extension); }
        });
        var order = ['Error', 'Check', 'Kept'];
        return Object.keys(rows).map(function (code) {
            var row = rows[code];
            var known = forImport ? importNotes[code] : undefined;
            if (known) { row.text = known.text(Math.max(1, row.ids.length)); }
            return row;
        }).sort(function (first, second) { return order.indexOf(first.kind) - order.indexOf(second.kind); });
    }

    // The tool a file came from, read from its exporter attribute or its namespaces.
    function sourceOf(xml) {
        var exporter = /\bexporter\s*=\s*"([^"]+)"/.exec(xml);
        if (exporter) { return exporter[1]; }
        var hints = [[/camunda\.org\/schema/, 'Camunda'], [/signavio\.com/, 'Signavio'], [/bizagi/i, 'Bizagi'],
            [/trisotech\.com/, 'Trisotech'], [/softwareag\.com|aris/i, 'ARIS'], [/boc-group\.com/, 'ADONIS']];
        var hit = hints.filter(function (hint) { return hint[0].test(xml); })[0];
        return hit ? hit[1] : 'BPMN 2.0';
    }

    // ---------- What the properties panel shows ----------

    var taskTypes = ['None', 'User', 'Service', 'Manual', 'Script', 'BusinessRule', 'Send', 'Receive', 'InstantiatingReceive'];
    var loopTypes = [{ text: 'None', value: 'None' }, { text: 'Standard', value: 'Standard' },
        { text: 'Parallel multi-instance', value: 'ParallelMultiInstance' }, { text: 'Sequential multi-instance', value: 'SequenceMultiInstance' }];
    var eventTypes = [{ text: 'Start', value: 'Start' },
        { text: 'Start (non-interrupting)', value: 'NonInterruptingStart' }, { text: 'Intermediate catch', value: 'Intermediate' },
        { text: 'Intermediate (non-interrupting)', value: 'NonInterruptingIntermediate' },
        { text: 'Intermediate throw', value: 'ThrowingIntermediate' }, { text: 'End', value: 'End' }];
    var triggers = ['None', 'Message', 'Timer', 'Conditional', 'Signal', 'Error', 'Escalation', 'Compensation', 'Cancel', 'Link',
        'Multiple', 'Parallel', 'Terminate'];
    var gatewayTypes = [{ text: 'Exclusive', value: 'Exclusive' }, { text: 'Parallel', value: 'Parallel' },
        { text: 'Inclusive', value: 'Inclusive' }, { text: 'Complex', value: 'Complex' }, { text: 'Event-based', value: 'EventBased' },
        { text: 'Exclusive event-based', value: 'ExclusiveEventBased' }, { text: 'Parallel event-based', value: 'ParallelEventBased' }];
    var sequenceTypes = [{ text: 'Normal', value: 'Normal' }, { text: 'Default', value: 'Default' },
        { text: 'Conditional', value: 'Conditional' }];

    // Short property names (k, ln, p, v, a, c) are the keys of the preserved-node structure produced by the BPMN import, so they are kept as is.
    // Lists what the import kept for an element that the diagram can't show: vendor attributes, documentation, conditions and extensions.
    function keptFromImport(info) {
        var lines = [];
        var preserved = info && info.preserved;
        if (!preserved) { return lines; }
        function textOf(node) {
            return (node.c || []).map(function (child) { return child.k === 't' ? child.v : textOf(child); }).join('').trim();
        }
        (preserved.a || []).forEach(function (attribute) {
            lines.push((attribute[3] ? attribute[3] + ':' : '') + attribute[1] + ' = ' + attribute[2]);
        });
        (preserved.c || []).forEach(function (child) {
            if (child.k !== 'e') { return; }
            if (child.ln === 'documentation') {
                lines.push('Documentation: ' + textOf(child));
            } else if (child.ln === 'conditionExpression') {
                lines.push('Condition: ' + textOf(child));
            } else if (child.ln === 'extensionElements') {
                (child.c || []).filter(function (extensionNode) { return extensionNode.k === 'e'; }).forEach(function (extensionNode) {
                    var readAttribute = function (name) {
                        return ((extensionNode.a || []).filter(function (attribute) { return attribute[1] === name; })[0] || [])[2];
                    };
                    var key = readAttribute('metaKey') || readAttribute('name');
                    var value = readAttribute('metaValue') || readAttribute('value') || textOf(extensionNode);
                    lines.push((extensionNode.p ? extensionNode.p + ':' : '') + extensionNode.ln + (key ? ' ' + key : '') + (value ? ' = ' + value : ''));
                });
            } else if (child.ln !== 'property') {
                lines.push((child.p ? child.p + ':' : 'bpmn:') + child.ln);
            }
        });
        return lines.slice(0, 8);
    }

    function describe(element) {
        var info = ((element.addInfo || {}).bpmn) || {};
        var base = {
            id: info.semanticId || element.id, isConnector: element instanceof ej.diagrams.Connector, kind: '', label: '',
            name: element.annotations && element.annotations.length ? element.annotations[0].content : '', kept: keptFromImport(info)
        };
        function extend(extra) { return Object.assign({}, base, extra); }
        if (element instanceof ej.diagrams.Connector) {
            var connectorShape = element.shape || {};
            return extend({
                kind: 'Flow', label: (connectorShape.flow || 'Sequence') + ' flow', flow: connectorShape.flow || 'Sequence',
                sequence: connectorShape.sequence || 'Normal'
            });
        }
        if (element.shape.type === 'SwimLane') {
            var header = element.shape.header || {};
            return extend({ kind: 'Pool', label: 'Pool', name: header.annotation ? header.annotation.content : '' });
        }
        var shape = element.shape;
        var isTask, task;
        switch (shape.shape) {
        case 'Activity':
            isTask = shape.activity.activity === 'Task';
            task = (isTask ? shape.activity.task : shape.activity.subProcess) || {};
            return extend({
                kind: isTask ? 'Task' : 'SubProcess',
                label: isTask ? (task.type && task.type !== 'None' ? task.type + ' task' : 'Task') : 'Sub-process',
                taskType: isTask ? task.type || 'None' : undefined, loop: task.loop || 'None', compensation: !!task.compensation
            });
        case 'Event':
            return extend({ kind: 'Event', label: 'Event', eventType: shape.event.event, trigger: shape.event.trigger || 'None' });
        case 'Gateway':
            return extend({ kind: 'Gateway', label: 'Gateway', gatewayType: shape.gateway.type });
        case 'DataObject':
            return extend({ kind: 'Data', label: 'Data object', collection: !!(shape.dataObject && shape.dataObject.collection) });
        case 'DataSource':
            return extend({ kind: 'Data', label: 'Data store' });
        case 'TextAnnotation':
            return extend({ kind: 'Artifact', label: 'Text annotation' });
        default:
            return extend({ kind: 'Artifact', label: shape.shape || 'Shape' });
        }
    }

    // A typed task draws its icon in the top-left corner; a centred two-line name would run into it, so the name sits a little lower.
    function taskLabelBelowIcon(node) {
        var shape = node.shape;
        var typed = !!shape && shape.type === 'Bpmn' && shape.shape === 'Activity' && shape.activity && shape.activity.activity === 'Task' &&
            !!shape.activity.task && !!shape.activity.task.type && shape.activity.task.type !== 'None';
        var offset = typed && node.annotations && node.annotations.length ? node.annotations[0].offset || {} : null;
        if (offset && (offset.x === undefined || offset.x === 0.5) && (offset.y === undefined || offset.y === 0.5)) {
            node.annotations[0].offset = { x: 0.5, y: 0.6 };
        }
    }

    // Hotel booking template: declare the BPMN nodes and connectors directly in this sample.
    var hotelBookingNodes = [
        { id: 'Start_BookingRequested', width: 40, height: 40, offsetX: 35, offsetY: 230,
            shape: { type: 'Bpmn', shape: 'Event', event: { event: 'Start' } } },
        { id: 'HazardEnd', width: 40, height: 40, offsetX: 305, offsetY: 420,
            annotations: [{ content: 'Hazard', verticalAlignment: 'Top', margin: { top: 20 } }],
            shape: { type: 'Bpmn', shape: 'Event', event: { event: 'End' } } },
        { id: 'CancelledEnd', width: 40, height: 40, offsetX: 545, offsetY: 420,
            annotations: [{ content: 'Cancelled', verticalAlignment: 'Top', margin: { top: 20 } }],
            shape: { type: 'Bpmn', shape: 'Event', event: { event: 'End', trigger: 'Cancel' } } },
        { id: 'End_TripBooked', width: 40, height: 40, offsetX: 665, offsetY: 230,
            annotations: [{ content: 'Trip booked', verticalAlignment: 'Top', margin: { top: 20 } }],
            shape: { type: 'Bpmn', shape: 'Event', event: { event: 'End' } } },
        { id: 'Start_Tx', width: 30, height: 30, margin: { left: 40, top: 80 },
            shape: { type: 'Bpmn', shape: 'Event', event: { event: 'Start' } } },
        { id: 'Task_BookHotel', width: 95, height: 70, margin: { left: 110, top: 20 },
            annotations: [{ content: 'Book hotel', offset: { x: 0.5, y: 0.6 } }],
            shape: { type: 'Bpmn', shape: 'Activity',
                activity: { activity: 'Task', task: { type: 'Service', loop: 'ParallelMultiInstance' } } } },
        { id: 'Boundary_Compensate', width: 30, height: 30, margin: { left: 170, top: 100 },
            shape: { type: 'Bpmn', shape: 'Event', event: { event: 'Intermediate', trigger: 'Compensation' } } },
        { id: 'Task_ChargeCard', width: 95, height: 70, margin: { left: 290, top: 20 },
            annotations: [{ content: 'Charge credit card', offset: { x: 0.5, y: 0.6 } }],
            shape: { type: 'Bpmn', shape: 'Activity',
                activity: { activity: 'Task', task: { type: 'Service' } } } },
        { id: 'Boundary_CardDeclined', width: 30, height: 30, margin: { left: 350, top: 100 },
            shape: { type: 'Bpmn', shape: 'Event', event: { event: 'Intermediate', trigger: 'Error' } } },
        { id: 'End_TxDone', width: 30, height: 30, margin: { left: 440, top: 80 },
            shape: { type: 'Bpmn', shape: 'Event', event: { event: 'End' } } },
        { id: 'Task_CancelHotel', width: 90, height: 80, margin: { left: 240, top: 160 },
            annotations: [{ content: 'Cancel hotel reservation', offset: { x: 0.5, y: 0.6 } }],
            shape: { type: 'Bpmn', shape: 'Activity',
                activity: { activity: 'Task', task: { type: 'User', compensation: true } } } },
        { id: 'End_PaymentFailed', width: 30, height: 30, margin: { left: 440, top: 210 },
            shape: { type: 'Bpmn', shape: 'Event', event: { event: 'End', trigger: 'Cancel' } } },
        { id: 'Tx_BookTrip', width: 520, height: 250, offsetX: 355, offsetY: 230,
            constraints: ej.diagrams.NodeConstraints.Default | ej.diagrams.NodeConstraints.AllowDrop,
            shape: { type: 'Bpmn', shape: 'Activity', activity: { activity: 'SubProcess',
                subProcess: { type: 'Transaction', collapsed: false,
                    processes: ['Start_Tx', 'Task_BookHotel', 'Boundary_Compensate', 'Task_ChargeCard',
                        'Boundary_CardDeclined', 'End_TxDone', 'Task_CancelHotel', 'End_PaymentFailed'] } } } }
    ];

    var hotelBookingConnectors = [
        { id: 'Flow_ToTransaction', type: 'Orthogonal', sourceID: 'Start_BookingRequested', targetID: 'Tx_BookTrip',
            shape: { type: 'Bpmn', flow: 'Sequence', sequence: 'Normal' } },
        { id: 'Flow_ToTripBooked', type: 'Orthogonal', sourceID: 'Tx_BookTrip', targetID: 'End_TripBooked',
            sourcePortID: 'success', shape: { type: 'Bpmn', flow: 'Sequence', sequence: 'Normal' } },
        { id: 'Flow_FailureToHazard', type: 'Orthogonal', sourceID: 'Tx_BookTrip', targetID: 'HazardEnd',
            sourcePortID: 'failure', annotations: [{ content: 'Booking system failure', offset: 0.5 }],
            segments: [{ type: 'Orthogonal', length: 50, direction: 'Bottom' }],
            shape: { type: 'Bpmn', flow: 'Sequence', sequence: 'Normal' } },
        { id: 'Flow_CancelToCancelled', type: 'Orthogonal', sourceID: 'Tx_BookTrip', targetID: 'CancelledEnd',
            sourcePortID: 'cancel', segments: [{ type: 'Orthogonal', length: 50, direction: 'Bottom' }],
            shape: { type: 'Bpmn', flow: 'Sequence', sequence: 'Normal' } },
        { id: 'Flow_TxToBook', type: 'Orthogonal', sourceID: 'Start_Tx', targetID: 'Task_BookHotel',
            shape: { type: 'Bpmn', flow: 'Sequence', sequence: 'Normal' } },
        { id: 'Flow_BookToCharge', type: 'Orthogonal', sourceID: 'Task_BookHotel', targetID: 'Task_ChargeCard',
            shape: { type: 'Bpmn', flow: 'Sequence', sequence: 'Normal' } },
        { id: 'Flow_ChargeToDone', type: 'Orthogonal', sourceID: 'Task_ChargeCard', targetID: 'End_TxDone',
            shape: { type: 'Bpmn', flow: 'Sequence', sequence: 'Normal' } },
        { id: 'Assoc_Compensate', type: 'Orthogonal', sourceID: 'Boundary_Compensate', targetID: 'Task_CancelHotel',
            shape: { type: 'Bpmn', flow: 'Association', association: 'Directional' },
            style: { strokeDashArray: '2,2' },
            segments: [{ type: 'Orthogonal', length: 30, direction: 'Bottom' }, { type: 'Orthogonal', length: 80, direction: 'Right' }] },
        { id: 'Flow_CannotChargeCard', type: 'Orthogonal', sourceID: 'Boundary_CardDeclined', targetID: 'End_PaymentFailed',
            annotations: [{ content: 'Cannot charge card', offset: 0.5 }],
            segments: [{ type: 'Orthogonal', length: 50, direction: 'Bottom' }],
            shape: { type: 'Bpmn', flow: 'Sequence', sequence: 'Normal' } }
    ];

    // ---------- The sample ----------

    var diagram;
    var palette;
    var reportDialog;
    var exampleList;
    var undoButton;
    var redoButton;
    var selectToolButton;
    var panToolButton;
    var propertyControls = [];
    var renderedSelectionId = null;
    var headingLabel = null;
    var state = {
        selection: null,
        report: null,
        status: { tone: 'info', text: 'Opening example…' },
        zoom: 100,
        tool: 'select',
        fileName: 'hotel-booking.bpmn',
        dirty: false
    };

    function createElementWith(tagName, className, text) {
        var created = document.createElement(tagName);
        if (className) { created.className = className; }
        if (text !== undefined) { created.textContent = text; }
        return created;
    }

    function refreshChrome() {
        state.zoom = Math.round(diagram.scrollSettings.currentZoom * 100);
        document.getElementById('bpmn-zoom').textContent = state.zoom + '%';
        undoButton.disabled = !diagram.historyManager.canUndo;
        redoButton.disabled = !diagram.historyManager.canRedo;
    }

    function countShapes() {
        var shapes = diagram.nodes.filter(function (node) {
            return !node.isLane && !node.isPhase && !node.isHeader && !node.isLaneHeader;
        }).length;
        var flows = diagram.connectors.filter(function (connector) { return !connector.isBpmnAnnotationConnector; }).length;
        return { shapes: shapes, flows: flows };
    }

    // ----- status bar -----

    function setStatus(status) {
        state.status = status;
        renderStatus();
    }

    function renderStatus() {
        var statusBar = document.getElementById('bpmn-status');
        statusBar.innerHTML = '';
        var tone = createElementWith('span', 'bpmn-status-tone bpmn-' + state.status.tone);
        var iconName = state.status.tone === 'ok' ? 'e-circle-check' : state.status.tone === 'error' ? 'e-warning' : 'e-circle-info';
        var icon = createElementWith('span', 'e-icons ' + iconName);
        icon.setAttribute('aria-hidden', 'true');
        tone.appendChild(icon);
        tone.appendChild(document.createTextNode(state.status.text));
        statusBar.appendChild(tone);
        if (state.status.file) { statusBar.appendChild(createElementWith('span', 'bpmn-file', state.status.file)); }
        if (state.report && state.report.title === 'Import report' && state.status.tone !== 'error') {
            statusBar.appendChild(createElementWith('span', 'bpmn-muted', 'from ' + state.report.source));
        }
        if (state.report) {
            var reportLink = createElementWith('button', 'bpmn-link', 'View ' + state.report.title.toLowerCase());
            reportLink.type = 'button';
            reportLink.addEventListener('click', openReport);
            statusBar.appendChild(reportLink);
        }
        statusBar.appendChild(createElementWith('span', 'bpmn-toolbar-spacer'));
        if (state.dirty) { statusBar.appendChild(createElementWith('span', 'bpmn-muted', 'Unsaved changes')); }
        statusBar.appendChild(createElementWith('span', 'bpmn-muted', 'Drop a .bpmn file here to open it'));
    }

    // ----- report dialog -----

    function openReport() {
        if (!state.report) { return; }
        reportDialog.header = state.report.title;
        reportDialog.content = buildReport(state.report);
        reportDialog.show();
    }

    function buildReport(report) {
        var hasError = report.rows.some(function (row) { return row.kind === 'Error'; });
        var container = createElementWith('div', 'bpmn-report');
        var fileLine = createElementWith('p', 'bpmn-report-file');
        fileLine.appendChild(createElementWith('span', 'bpmn-file', report.fileName));
        fileLine.appendChild(document.createTextNode(' '));
        fileLine.appendChild(createElementWith('span', 'bpmn-muted', report.source));
        container.appendChild(fileLine);
        var summaryText = report.status === 'Partial' ? 'Some content couldn’t be brought in. It’s listed below.' :
            hasError ? 'This didn’t complete.' :
                report.title === 'Import report' ? 'Nothing in the file was dropped.' : 'The file was written.';
        container.appendChild(createElementWith('p', 'bpmn-report-summary bpmn-' + (hasError ? 'error' : report.status === 'Partial' ? 'check' : 'ok'),
            summaryText + ' ' + report.shapes + ' shapes and ' + report.flows + ' flows.'));
        if (!report.rows.length) {
            container.appendChild(createElementWith('p', 'bpmn-muted', 'No notes.'));
            return container;
        }
        var list = createElementWith('ul', 'bpmn-report-rows');
        report.rows.forEach(function (row) {
            var item = createElementWith('li');
            item.appendChild(createElementWith('span', 'bpmn-chip bpmn-chip-' + row.kind.toLowerCase(),
                row.kind === 'Kept' ? 'Kept' : row.kind === 'Error' ? 'Error' : 'Check'));
            var details = createElementWith('div');
            details.appendChild(createElementWith('p', '', row.text));
            details.appendChild(createElementWith('p', 'bpmn-code',
                row.code + (row.ids.length ? ' · ' + row.ids.slice(0, 3).join(', ') + (row.ids.length > 3 ? ' …' : '') : '')));
            item.appendChild(details);
            if (row.kind === 'Check' && row.ids.length && report.title === 'Import report') {
                var showLink = createElementWith('button', 'bpmn-link', 'Show');
                showLink.type = 'button';
                showLink.addEventListener('click', function () { showElement(row.ids[0]); });
                item.appendChild(showLink);
            }
            list.appendChild(item);
        });
        container.appendChild(list);
        return container;
    }

    function showElement(semanticId) {
        var info = ((diagram.addInfo || {}).bpmn) || {};
        var target = diagram.nameTable[(info.idMap && info.idMap[semanticId]) || 'bpmnI_' + semanticId] || diagram.nameTable[semanticId];
        if (!target) { return; }
        reportDialog.hide();
        diagram.select([target]);
        diagram.bringIntoView(target.wrapper.bounds);
    }

    // ----- open, save and export -----

    function openBpmn(source, name, xmlText) {
        setStatus({ tone: 'info', text: 'Opening ' + name + '…' });
        return diagram.importFromBpmn(source).then(function (result) {
            var textPromise = xmlText !== undefined ? Promise.resolve(xmlText) :
                typeof source === 'string' ? Promise.resolve(source) : source.text();
            return textPromise.then(function (text) {
                var rows = groupNotes(result.diagnostics, true);
                var counts = countShapes();
                var checks = rows.filter(function (row) { return row.kind !== 'Kept'; }).length;
                state.report = {
                    title: 'Import report', fileName: name, source: sourceOf(text), status: result.status, rows: rows,
                    shapes: counts.shapes, flows: counts.flows
                };
                if (result.status === 'Failed' || result.status === 'Rejected') {
                    var error = rows.filter(function (row) { return row.kind === 'Error'; })[0];
                    setStatus({ tone: 'error', text: 'Couldn’t open ' + name + (error ? ': ' + error.text : '.'), file: name });
                    return;
                }
                // Imported shapes skip getNodeDefaults, so the same label adjustment is applied here; it isn't an edit the user should undo.
                diagram.nodes.forEach(function (node) { taskLabelBelowIcon(node); });
                diagram.dataBind();
                diagram.clearHistory();
                state.fileName = name;
                state.dirty = false;
                setSelection(null);
                diagram.fitToPage({ mode: 'Page', region: 'Content', margin: { left: 40, right: 40, top: 40, bottom: 40 }, canZoomIn: false });
                refreshChrome();
                var lost = result.status === 'Partial';
                setStatus({
                    tone: checks ? 'check' : 'ok', file: name,
                    text: (lost ? 'Opened with gaps' : 'Opened, nothing lost') + (checks ? ' · ' + plural(checks, 'thing', 'things') + ' to check' : '')
                });
                if (lost || rows.some(function (row) { return row.kind === 'Error'; })) { openReport(); }
            });
        });
    }

    function loadExample(exampleId) {
        exampleList.value = exampleId;
        if (exampleId === 'blank') {
            diagram.clear();
            state.fileName = 'diagram.bpmn';
            state.report = null;
            setSelection(null);
            setStatus({ tone: 'info', text: 'New diagram' });
            refreshChrome();
            return;
        }
        var selectedExample = window.bpmnExamples.filter(function (candidate) { return candidate.id === exampleId; })[0];
        if (exampleId === 'hotel') {
            diagram.clear();
            diagram.addElements(hotelBookingNodes);
            diagram.addElements(hotelBookingConnectors);
            diagram.nodes.forEach(function (node) { taskLabelBelowIcon(node); });
            diagram.dataBind();
            diagram.clearHistory();
            state.fileName = selectedExample.fileName;
            state.report = {
                title: 'Diagram data',
                fileName: selectedExample.fileName,
                source: 'Syncfusion nodes and connectors',
                status: 'Full',
                rows: [],
                shapes: hotelBookingNodes.length,
                flows: hotelBookingConnectors.length
            };
            state.dirty = false;
            setSelection(null);
            diagram.fitToPage({ mode: 'Page', region: 'Content', margin: { left: 40, right: 40, top: 40, bottom: 40 }, canZoomIn: false });
            refreshChrome();
            setStatus({ tone: 'ok', text: 'Loaded ' + selectedExample.text, file: selectedExample.fileName });
            return;
        }
        openBpmn(selectedExample.xml, selectedExample.fileName, selectedExample.xml);
    }

    // The Open button is the only file picker; the input behind it is created on demand and never added to the page.
    function chooseBpmnFile() {
        var filePicker = document.createElement('input');
        filePicker.type = 'file';
        filePicker.accept = '.bpmn,.xml';
        filePicker.onchange = function () { if (filePicker.files && filePicker.files[0]) { onFileChosen(filePicker.files[0]); } };
        filePicker.click();
    }

    function onFileChosen(file) {
        if (!file) { return; }
        exampleList.value = null;
        openBpmn(file, file.name);
    }

    function saveBpmn() {
        return diagram.exportToBpmn({ mode: 'Download', fileName: state.fileName }).then(function (result) {
            var rows = groupNotes(result.diagnostics, false);
            var counts = countShapes();
            state.report = {
                title: 'Save report', fileName: state.fileName, source: 'BPMN 2.0', status: result.status, rows: rows,
                shapes: counts.shapes, flows: counts.flows
            };
            if (result.status === 'Failed' || result.status === 'Rejected') {
                setStatus({ tone: 'error', text: 'Couldn’t save. ' + (rows[0] ? rows[0].text : ''), file: state.fileName });
                return;
            }
            state.dirty = false;
            setStatus({
                tone: rows.length ? 'check' : 'ok', file: state.fileName,
                text: 'Saved' + (rows.length ? ' · ' + plural(rows.length, 'note', 'notes') : '')
            });
        });
    }

    // ----- selection -----

    function onSelectionChange(args) {
        if (args.state !== 'Changed') { return; }
        var nodes = diagram.selectedItems.nodes;
        var connectors = diagram.selectedItems.connectors;
        var single = nodes.length + connectors.length === 1 ? (nodes[0] || connectors[0]) : null;
        setSelection(single ? describe(single) : null);
    }

    // ----- properties panel edits -----

    function selected() {
        return diagram.selectedItems.nodes[0] || diagram.selectedItems.connectors[0];
    }

    function update(change) {
        var element = selected();
        if (!element) { return; }
        change(element);
        diagram.dataBind();
        setSelection(describe(element));
    }

    function setName(value) {
        update(function (element) {
            if (element instanceof ej.diagrams.Node && element.shape.type === 'SwimLane') {
                element.shape.header.annotation.content = value;
            } else if (element.annotations && element.annotations.length) {
                element.annotations[0].content = value;
            } else if (value) {
                diagram.addLabels(element, [{ content: value }]);
            }
        });
    }

    function setShape(patch) {
        update(function (element) { patch(element.shape); });
    }

    function activityOptions(shape) {
        return shape.activity.activity === 'Task' ? shape.activity.task : shape.activity.subProcess;
    }

    // ----- properties panel -----

    function setSelection(selection) {
        state.selection = selection;
        renderProperties();
    }

    function destroyPropertyControls() {
        propertyControls.forEach(function (control) { control.destroy(); });
        propertyControls = [];
    }

    function addField(container, tagName, control) {
        var host = createElementWith(tagName);
        container.appendChild(host);
        control.appendTo(host);
        propertyControls.push(control);
        return host;
    }

    function addList(container, placeholder, dataSource, value, onChange, hasFields) {
        var options = { floatLabelType: 'Always', placeholder: placeholder, dataSource: dataSource, value: value, change: onChange };
        if (hasFields) { options.fields = { text: 'text', value: 'value' }; }
        addField(container, 'input', new ej.dropdowns.DropDownList(options));
    }

    function renderProperties() {
        var panel = document.getElementById('bpmn-properties');
        var selection = state.selection;
        if (selection && renderedSelectionId === selection.id && headingLabel) {
            // The same shape is still selected: its fields already show the edit, so only the heading changes.
            headingLabel.textContent = selection.label;
            return;
        }
        destroyPropertyControls();
        panel.innerHTML = '';
        headingLabel = null;
        renderedSelectionId = selection ? selection.id : null;
        if (!selection) {
            var empty = createElementWith('div', 'bpmn-empty');
            empty.appendChild(createElementWith('h2', '', 'Properties'));
            empty.appendChild(createElementWith('p', '', 'Select a shape or flow to edit it. Right-click a shape for more BPMN options.'));
            panel.appendChild(empty);
            return;
        }
        var fields = createElementWith('div', 'bpmn-fields');
        var heading = createElementWith('div', 'bpmn-heading');
        headingLabel = createElementWith('h2', '', selection.label);
        heading.appendChild(headingLabel);
        heading.appendChild(createElementWith('span', 'bpmn-id', selection.id));
        fields.appendChild(heading);
        if (selection.kind !== 'Flow' || selection.flow !== 'Association') {
            addField(fields, 'input', new ej.inputs.TextBox({
                floatLabelType: 'Always', placeholder: 'Name', value: selection.name,
                change: function (event) { setName(event.value); }
            }));
        }
        if (selection.kind === 'Task') {
            addList(fields, 'Task type', taskTypes, selection.taskType, function (event) {
                setShape(function (shape) { shape.activity.task.type = event.value; });
            }, false);
        }
        if (selection.kind === 'Task' || selection.kind === 'SubProcess') {
            addList(fields, 'Loop', loopTypes, selection.loop, function (event) {
                setShape(function (shape) { activityOptions(shape).loop = event.value; });
            }, true);
            addField(fields, 'input', new ej.buttons.CheckBox({
                label: 'Compensation', checked: selection.compensation,
                change: function (event) { setShape(function (shape) { activityOptions(shape).compensation = event.checked; }); }
            }));
        }
        if (selection.kind === 'Event') {
            addList(fields, 'Event type', eventTypes, selection.eventType, function (event) {
                setShape(function (shape) { shape.event.event = event.value; });
            }, true);
            addList(fields, 'Trigger', triggers, selection.trigger, function (event) {
                setShape(function (shape) { shape.event.trigger = event.value; });
            }, false);
        }
        if (selection.kind === 'Gateway') {
            addList(fields, 'Gateway type', gatewayTypes, selection.gatewayType, function (event) {
                setShape(function (shape) { shape.gateway.type = event.value; });
            }, true);
        }
        if (selection.kind === 'Data' && selection.label === 'Data object') {
            addField(fields, 'input', new ej.buttons.CheckBox({
                label: 'Collection', checked: selection.collection,
                change: function (event) { setShape(function (shape) { shape.dataObject.collection = event.checked; }); }
            }));
        }
        if (selection.kind === 'Flow' && selection.flow === 'Sequence') {
            addList(fields, 'Flow type', sequenceTypes, selection.sequence, function (event) {
                update(function (element) { element.shape.sequence = event.value; });
            }, true);
        }
        if (selection.kept.length) {
            var kept = createElementWith('section', 'bpmn-kept');
            kept.setAttribute('aria-label', 'Kept from the imported file');
            var keptHeading = createElementWith('h3');
            var keptIcon = createElementWith('span', 'e-icons e-circle-info');
            keptIcon.setAttribute('aria-hidden', 'true');
            keptHeading.appendChild(keptIcon);
            keptHeading.appendChild(document.createTextNode('Kept from the imported file'));
            kept.appendChild(keptHeading);
            var keptList = createElementWith('ul');
            selection.kept.forEach(function (line) { keptList.appendChild(createElementWith('li', '', line)); });
            kept.appendChild(keptList);
            kept.appendChild(createElementWith('p', '', 'These aren’t edited here, but they’re written back unchanged when you save.'));
            fields.appendChild(kept);
        }
        panel.appendChild(fields);
    }

    // ---------- Initialization ----------

    var canvas = document.getElementById('bpmn-canvas');

    new ej.buttons.Button({ iconCss: 'e-icons e-folder-open', content: 'Open .bpmn' }, '#bpmn-open');
    new ej.buttons.Button({ isPrimary: true, iconCss: 'e-icons e-save', content: 'Save .bpmn' }, '#bpmn-save');
    document.getElementById('bpmn-open').addEventListener('click', chooseBpmnFile);
    document.getElementById('bpmn-save').addEventListener('click', function () { saveBpmn(); });

    exampleList = new ej.dropdowns.DropDownList({
        width: '230px', value: 'hotel', placeholder: 'Choose an example',
        dataSource: window.bpmnExamples.map(function (example) { return { text: example.text, value: example.id }; })
            .concat([{ text: 'Blank diagram', value: 'blank' }]),
        fields: { text: 'text', value: 'value' },
        change: function (args) { if (args.isInteracted && args.value) { loadExample(args.value); } }
    });
    exampleList.appendTo('#bpmn-example');

    undoButton = new ej.buttons.Button({ cssClass: 'e-flat', iconCss: 'e-icons e-undo', disabled: true }, '#bpmn-undo').element;
    redoButton = new ej.buttons.Button({ cssClass: 'e-flat', iconCss: 'e-icons e-redo', disabled: true }, '#bpmn-redo').element;
    selectToolButton = document.getElementById('bpmn-select-tool');
    panToolButton = document.getElementById('bpmn-pan-tool');
    new ej.buttons.Button({ cssClass: 'e-flat e-active', iconCss: 'e-icons e-mouse-pointer' }, '#bpmn-select-tool');
    new ej.buttons.Button({ cssClass: 'e-flat', iconCss: 'e-icons e-pan' }, '#bpmn-pan-tool');
    new ej.buttons.Button({ cssClass: 'e-flat', iconCss: 'e-icons e-zoom-out' }, '#bpmn-zoom-out');
    new ej.buttons.Button({ cssClass: 'e-flat', iconCss: 'e-icons e-zoom-in' }, '#bpmn-zoom-in');
    new ej.buttons.Button({ cssClass: 'e-flat', iconCss: 'e-icons e-zoom-to-fit', content: 'Fit' }, '#bpmn-fit');

    function chooseTool(tool) {
        state.tool = tool;
        diagram.tool = tool === 'select' ? ej.diagrams.DiagramTools.Default : ej.diagrams.DiagramTools.ZoomPan;
        selectToolButton.classList.toggle('e-active', tool === 'select');
        panToolButton.classList.toggle('e-active', tool === 'pan');
        selectToolButton.setAttribute('aria-pressed', String(tool === 'select'));
        panToolButton.setAttribute('aria-pressed', String(tool === 'pan'));
    }

    undoButton.addEventListener('click', function () { diagram.undo(); refreshChrome(); });
    redoButton.addEventListener('click', function () { diagram.redo(); refreshChrome(); });
    selectToolButton.addEventListener('click', function () { chooseTool('select'); });
    panToolButton.addEventListener('click', function () { chooseTool('pan'); });
    document.getElementById('bpmn-zoom-out').addEventListener('click', function () {
        diagram.zoomTo({ type: 'ZoomOut', zoomFactor: 0.2 });
        refreshChrome();
    });
    document.getElementById('bpmn-zoom-in').addEventListener('click', function () {
        diagram.zoomTo({ type: 'ZoomIn', zoomFactor: 0.2 });
        refreshChrome();
    });
    document.getElementById('bpmn-fit').addEventListener('click', function () {
        diagram.fitToPage({ mode: 'Page', region: 'Content', margin: { left: 40, right: 40, top: 40, bottom: 40 } });
        refreshChrome();
    });

    // Dropping a .bpmn file on the canvas opens it.
    canvas.addEventListener('dragover', function (event) {
        if (event.dataTransfer.types.indexOf('Files') >= 0) { event.preventDefault(); }
    });
    canvas.addEventListener('drop', function (event) {
        var file = event.dataTransfer.files && event.dataTransfer.files[0];
        if (file && /\.(bpmn|xml)$/i.test(file.name)) {
            event.preventDefault();
            onFileChosen(file);
        }
    });

    reportDialog = new ej.popups.Dialog({
        visible: false, isModal: true, width: '560px', showCloseIcon: true, closeOnEscape: true, header: '',
        target: document.getElementById('bpmn-editor-sample'),
        buttons: [{ buttonModel: { content: 'Done', isPrimary: true }, click: function () { reportDialog.hide(); } }]
    });
    reportDialog.appendTo('#bpmn-report-dialog');

    palette = new ej.diagrams.SymbolPalette({
        expandMode: 'Single', palettes: palettes, enableSearch: true,
        width: '100%', height: '700px', symbolHeight: 110, symbolWidth: 100,
        symbolMargin: { left: 7, right: 7, top: 6, bottom: 26 },
        getSymbolInfo: function (symbol) {
            return {
                fit: true, width: symbol.width || 50, height: symbol.height || 50,
                // BPMN symbols fill their tile, so the tile area is square and the labels are short.
                description: { text: symbol.addInfo.label, overflow: 'Ellipsis', wrap: 'NoWrap', fontSize: 10, color: '#374151', fontFamily: 'inherit' }
            };
        },
        getNodeDefaults: function (symbol) { symbol.style.strokeColor = '#374151'; }
    });
    palette.appendTo('#bpmn-palette');

    diagram = new ej.diagrams.Diagram({
        width: '100%', height: '660px',
        snapSettings: {
            constraints: ej.diagrams.SnapConstraints.ShowLines | ej.diagrams.SnapConstraints.SnapToLines, gridType: 'Dots',
            horizontalGridlines: { lineColor: '#d1d5db' }, verticalGridlines: { lineColor: '#d1d5db' }
        },
        getNodeDefaults: taskLabelBelowIcon,
        getConnectorDefaults: function (connector) { connector.type = 'Orthogonal'; },
        created: function () { loadExample('hotel'); },
        selectionChange: onSelectionChange,
        contextMenuSettings: contextMenu,
        contextMenuOpen: contextMenuOpen,
        contextMenuClick: contextMenuClick,
        historyChange: function () {
            refreshChrome();
            state.dirty = true;
            renderStatus();
        },
        scrollChange: function () {
            state.zoom = Math.round(diagram.scrollSettings.currentZoom * 100);
            document.getElementById('bpmn-zoom').textContent = state.zoom + '%';
        }
    });
    diagram.appendTo('#bpmn-diagram');

    renderStatus();
    renderProperties();
};
