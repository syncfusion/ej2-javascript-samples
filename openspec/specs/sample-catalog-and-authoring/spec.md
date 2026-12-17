# Sample Catalog and Authoring

## Overview

The sample catalog describes how independently authored demonstrations are grouped, named, routed, filtered, and presented in the browser.
Repository guidance is documented in `README.md`; catalog records live beside the sample assets and are consumed by shared browser code.

## Goals

- Give every sample a stable directory and URL identity.
- Present samples in a predictable category and sample order.
- Keep human-readable labels and descriptions separate from route identifiers.
- Support optional data, source, API, and device-visibility metadata.
- Keep sample source files discoverable by the browser and build tooling.

## Input Sources

- Each sample directory contains a `sample.json` catalog file.
- Each sample entry refers to files under the same directory.
- `src/common/sampleOrder.json` describes top-level browser groups and their display order.
- Optional data-source files are referenced by a path in catalog metadata.
- Optional `*-stack.json` files provide the project payload used by the external online editor.
- `build-config.json` may provide a filtered sample order for a generated distribution.

## Exclusions

- This contract describes metadata and repository conventions, not the behavior of any individual UI control.
- It does not define the internal schema of sample-specific datasets.
- It does not guarantee that optional online-editor or AI services are reachable.
- It does not prescribe generation details for derived catalog and search-index assets.

## Components

- `sample.json` identifies a directory, display name, top-level category, and sample list.
- Sample records commonly include `url`, `name`, and `category`.
- Optional fields observed in catalog records include `description`, `api`, `ftName`, `hideOnDevice`, and `sourceFiles`.
- Optional `dataSourcePath` identifies a shared data script for the containing directory.
- `sampleOrder.json` groups catalog display names under browser sections.
- HTML files provide the demo structure, descriptions, styles, and host element identifiers.
- JavaScript files create the demo and expose the entry point expected by the browser.

## Workflow

```text
Create a sample directory
  -> Add its catalog record and sample ordering
  -> Add matching HTML and JavaScript files
  -> Add optional data, API, source, and stack metadata
  -> Build catalog assets and open the sample through its generated route
```

## Processing Logic

- A sample URL is formed from its directory and `url` value, with `.html` appended for HTML routes.
- The runtime requests the JavaScript file with the same base name.
- The browser uses catalog labels for navigation and descriptions for sample documentation.
- `api` metadata records API names and properties associated with a sample.
- `sourceFiles`, when present, specify the files and display labels used in source inspection.
- `dataSourcePath` may be specified on a sample record or at the directory level.
- A loaded data-source script is inserted into the page before the sample's normal render sequence.
- Data-source scripts expose their data through a uniquely named `window` property, as described in the README.
- `hideOnDevice: true` excludes a directory or sample from device-specific navigation.
- The runtime groups sample entries using their category and order metadata.
- A sample's default browser entry is derived from the first sample after catalog ordering.

## Validation Rules

- Directory names and filenames must not contain whitespace; use hyphens instead.
- Each ordinary sample's HTML and JavaScript filenames must match its `url` base name.
- The containing directory must match its catalog `directory` value.
- The `directory` and `url` values must resolve to existing files for the runtime route to succeed.
- A sample's default entry point must be present in its metadata for default navigation to resolve correctly.
- Each directory should include no more than one data-source file, following the README convention.
- Each data-source global name must be unique across directories.
- JSON and sample-metadata validation tasks are configured in root `config.json`; the exact validator implementation is supplied by the sample-helper package.

## Output Structure

- The catalog produces a category tree and per-directory sample list.
- Browser routes use the form `#/<theme>/<directory>/<url>.html`.
- Search, breadcrumbs, source tabs, and sample descriptions are derived from catalog fields.
- Optional stack payloads are named `<url>-stack.json`.
- Optional data is available to sample JavaScript through its declared global.

## Metadata Expectations

- `name` and `directory` identify the containing sample group.
- `category` controls the top-level group displayed in browser navigation.
- `samples` is an ordered collection of per-sample records.
- `url` is a filename stem, not a path or a filename with an extension.
- `name` and `category` on a sample provide its visible label and subcategory.
- `description` and `api` are documentation metadata and do not create executable behavior.
- `hideOnDevice` is an opt-out flag; absent or false values leave the entry available on devices.
- Data source paths are optional and must be repository-relative paths understood by the browser.

## Error Handling and Edge Cases

- Invalid JSON is expected to be caught by configured JSON validation before publication.
- Missing HTML or JavaScript prevents the route from rendering and is reported by the runtime.
- Missing optional data-source metadata means no data-source request is made.
- If a referenced data-source file cannot be loaded, sample rendering may not complete.
- Missing or inconsistent order entries can affect presentation without changing sample file contents.
- Online-editor payloads are optional to sample execution and are loaded separately from the required sample pair.

## Dependencies

- Root `README.md` defines authoring guidance and the data-source naming convention.
- `src/common/index.js` consumes the metadata and defines route and device behavior.
- `src/common/sampleOrder.json` and `build-config.json` define visible group order.
- Root `config.json` scopes JSON, HTML, and JavaScript validation.
- The browser shell loads the catalog and search-index scripts as runtime dependencies.

## Success Criteria

- Every catalog route maps to the intended HTML and JavaScript pair.
- Navigation labels and group order follow catalog metadata.
- Optional metadata affects only its documented feature.
- Device-hidden entries are omitted on devices and remain available on desktop.
- Invalid metadata or source paths are detectable during validation or produce a visible runtime load failure.

