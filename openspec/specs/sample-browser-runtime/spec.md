# Sample Browser Runtime

## Overview

The repository provides a browser application for browsing, opening, and inspecting JavaScript UI samples.
The application shell is declared in the root `index.html`; shared runtime behavior is implemented in `src/common/index.js`.
The browser reads a sample catalog, maintains navigation in the URL hash, loads each sample on demand, and presents its rendered result and source.

## Goals

- Start at a usable default sample when no valid sample route is supplied.
- Keep the selected theme and sample addressable through the URL hash.
- Render sample markup and execute its paired JavaScript without leaving the browser shell.
- Provide navigation, source inspection, responsive layouts, and display preferences.
- Show an explicit content error when a sample's required HTML or script cannot be loaded.

## Input Sources

- Root `index.html` supplies the shell, theme link, content regions, and runtime script dependencies.
- `src/common/samplelist.js` supplies `window.samplesList` to the browser runtime.
- Each catalog record supplies a directory and an ordered collection of sample records.
- Sample HTML and JavaScript are loaded from `src/<directory>/<url>.html` and `.js`.
- Optional sample data-source paths and source-file overrides are read from catalog metadata.
- The current hash, local storage, viewport, and EJ2 browser/device detection affect runtime state.

## Exclusions

- The runtime does not author or compile individual samples.
- Component behavior belongs to each sample's own implementation and its library dependencies.
- Build-time generation of catalog and search assets is outside this runtime contract.
- External framework demos opened through the SDK links are not rendered in this page.

## Components

- `index.html` defines the shell, accessibility regions, content tabs, and script loading order.
- `src/common/index.js` coordinates catalog rendering, routing, loading, themes, and navigation.
- Crossroads and Hasher register routes and translate hash changes into sample transitions.
- EJ2 TreeView and ListView present catalog categories and sample entries.
- Elasticlunr powers text search over the loaded search index.
- Highlight.js and CodeMirror support source presentation and formatting.

## Workflow

```text
Load shell and shared assets
  -> Load catalog and initialize theme resources
  -> Build category and sample navigation
  -> Register routes and parse the current hash
  -> Fetch sample HTML and JavaScript
  -> Render the sample, execute its default function, and expose source
```

## Processing Logic

- Theme initialization loads the corresponding stylesheet before setting up navigation and routes.
- Categories and sample entries are built from `window.samplesList`; each record's first sample supplies its default route.
- A route has the form `#/<theme>/<directory>/<sample>.html`.
- When a route matches, the runtime fetches the sample HTML and adds its JavaScript file to the document.
- After both required resources resolve, existing EJ2 instances inside the content region are destroyed.
- The HTML is inserted into the demo region; description and action-description regions are moved into shell-owned areas.
- The sample's globally exposed `default` function is invoked after markup insertion.
- Optional `sourceFiles` replace the default HTML/JavaScript pair shown in the source view.
- Optional data-source scripts are fetched and inserted before sample route processing continues.
- Previous/next controls are enabled or disabled based on the active sample order.
- Search results are produced from the loaded Elasticlunr index; queries of two characters or fewer are not searched.

## Validation Rules

- Device filtering removes catalog entries and individual samples marked `hideOnDevice`.
- An unrecognized route is redirected to that directory's first sample when one is known, otherwise to the browser fallback.
- A route must correspond to a registered catalog path to be handled as a sample.
- The runtime expects loaded sample JavaScript to expose `window.default`.
- A missing sample HTML or failed sample script load is surfaced through the content error handler.
- Search matches use the catalog's component and sample-name fields with name weighted above component.
- Theme aliases for Bootstrap 5 are normalized for stylesheet loading and URL handling.

## Output Structure

- The demo region contains the active sample's rendered markup and initialized controls.
- The header and breadcrumb identify the selected catalog entry.
- Source tabs contain HTML and JavaScript, or the declared source-file override.
- The navigation pane reflects category, sample, and current selection.
- The URL hash records the selected theme, directory, and sample.

## Theme and Device Handling

- The selected theme comes from the hash or `localStorage.previousTheme`, defaulting to `tailwind3`.
- Theme stylesheet files are loaded from `dist/`; the Bootstrap 5 alias maps to the Bootstrap 5.3 asset.
- Theme changes that alter the base theme reload the page; supported light/dark switches update the hash and page classes.
- Mobile and tablet layouts hide selected tabs and desktop-only tools.
- Device filtering is based on EJ2 device detection; CSS viewport checks separately control responsive shell behavior.
- Culture loading uses CLDR resources, and Arabic culture enables right-to-left layout after sample rendering.

## Error Handling

- A rejected HTML or JavaScript load is routed to the sample error handler.
- The content region displays the supplied error message, or `Not Available` if no message exists.
- The error state removes the loading overlay and marks the content region as errored.
- A stylesheet load rejection has no separate user-facing recovery path in the inspected runtime.
- The optional StackBlitz request is not part of the HTML/JavaScript render promise; its failure can leave that action unavailable.

## Dependencies

- EJ2 bundles, theme CSS, and culture data are required for sample rendering and shell controls.
- Crossroads, Hasher, Elasticlunr, Highlight.js, and CodeMirror are loaded by the shell.
- `src/common/ai-service.js` and `embedding-config.js` provide shared AI features used by eligible samples.
- The catalog and search-index scripts must be available at the paths referenced by the shell.

## Success Criteria

- Opening a valid hash route selects the corresponding catalog entry and renders its sample.
- Opening an invalid or empty route transitions to the configured default path.
- Sample navigation updates the hash and selected navigation item.
- Sample source and rendered output correspond to the same catalog record.
- Device-hidden samples do not appear in the device-filtered catalog.
- Load failures produce a visible content error and clear the busy overlay.

