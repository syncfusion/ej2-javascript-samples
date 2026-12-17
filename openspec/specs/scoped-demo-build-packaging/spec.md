# Scoped Demo Build Packaging

## Overview

The repository can produce several reduced demo-browser distributions from one source tree.
`build-config.json` defines each distribution's included directories, catalog ordering, and default route.
`gulpfile.js` implements the copy-and-prune workflow used by the aggregate UI build.

## Goals

- Produce self-contained output directories for configured demo groups.
- Keep only the sample directories and sample bundles needed by each output.
- Retain shared runtime assets required by the browser.
- Update the copied catalog ordering and default sample for the selected output.
- Install dependencies in each output directory after it has been assembled.

## Input Sources

- The build key mapping and distribution logic in root `gulpfile.js`.
- The per-output inclusion lists and defaults in `build-config.json`.
- Repository files and directories copied into each output.
- `src/common/sampleOrder.json` in the copied tree.
- `src/common/index.js` in the copied tree, patched for output-specific routing behavior.

## Exclusions

- This packaging flow does not define how the external helper package builds runtime assets.
- It does not publish the output; publication is handled by separate Gulp tasks and CI.
- It does not change the source tree's catalog or sample files; transformations target the copied output.
- It does not package every sample when a target configuration explicitly filters the source.

## Components

- `componentMapping` restricts task keys to known build target directories.
- `build-config.json` supplies `components`, `sampleOrder`, `defaultComponent`, `defaultSample`, and optional sample bundle names.
- `uiSplit` creates or recreates a target directory, copies repository content, and removes excluded samples.
- Gulp task wrappers expose individual group builds and `components-ui-build`.
- `components-ui-build` runs the configured group tasks serially.

## Workflow

```text
Select a mapped build key
  -> Read target configuration
  -> Recreate target directory and copy repository files
  -> Prune excluded sample directories and bundles
  -> Write target sample ordering and patch browser defaults
  -> Run npm install in the output directory
```

## Processing Logic

- The task reads `build-config.json` from the repository root before assembling output.
- If a target directory already exists, the task removes it and creates a fresh directory.
- Repository items are copied except other configured target directories, `node_modules`, and `package-lock.json`.
- Under the copied `samples` directory, component subdirectories not listed for the target are removed.
- Minified sample bundles are removed unless included in the target's configured sample list.
- Under copied `src`, unselected component directories are removed.
- The shared `common` and `images` directories are retained while other unselected directories are pruned.
- The target's `sampleOrder` replaces the copied `src/common/sampleOrder.json` content.
- A regular expression attempts to replace the browser's default route with the configured component and sample.
- A second targeted replacement adjusts sample-list selection logic for the reduced catalog.
- The task changes into the output directory, runs `npm install`, and returns to the repository root.
- The aggregate task executes the individual packaging tasks in a fixed sequence.

## Validation Rules

- A build key must exist in `componentMapping`; an unknown key logs an error and returns.
- A mapped key must also have a corresponding object in `build-config.json`.
- Each target configuration is expected to provide a component list, sample order, default directory, and default sample.
- Component names must correspond to directory names expected under the source tree.
- Configured sample bundle names must match the `.min.js` files being retained.
- The copied common sample-order file and browser entry file are expected to exist; missing files produce warnings or errors.
- The build is destructive to an existing target directory and must only be invoked with a mapped target path.
- The repository root is the expected working directory because input paths are relative.

## Output Structure

- Each configured target is a directory named by its build key.
- It contains a copied repository subset, shared assets, filtered component samples, and its own installed dependencies.
- The copied catalog order reflects the target's configured grouping.
- The browser entry is intended to route to the target's configured default sample.
- The source repository remains the source of truth; package transformations are applied to generated copies.

## Error Handling

- Unknown keys are logged and do not start a copy operation.
- Missing optional sample-order or index files produce warnings or targeted errors.
- An unmatched replacement expression may leave source browser logic unchanged.
- Copy, prune, filesystem, or dependency-install failures are not converted to a successful build result by `uiSplit`.
- The task wrappers call `done` after `uiSplit`; the underlying shell commands' exit handling should be verified when changing this workflow.

## Dependencies

- Gulp and the `@syncfusion/ej2-sample-helper-test` package provide the task environment.
- `shelljs` and filesystem APIs are used by the packaging logic.
- Node.js and npm are required for output assembly and dependency installation.
- Target configuration must remain consistent with actual `src` and sample bundle paths.

## Success Criteria

- Every configured task creates its intended output directory.
- The output includes all configured sample directories and excludes unconfigured ones.
- Shared runtime and image assets remain available.
- The generated sample order and default route match target configuration.
- The source tree is not pruned or rewritten during target generation.
- The resulting output can install its dependencies and run the sample browser.

