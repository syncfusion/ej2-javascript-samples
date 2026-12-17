# Build, Validation, and Release Workflow

## Overview

The project uses npm scripts, Gulp tasks, a shared sample-helper package, and a Jenkins pipeline to validate, build, and publish sample-browser assets.
The checked-in configuration defines the task entry points and validation file sets; implementation of several Gulp tasks is supplied by the external helper dependency.

## Goals

- Provide repeatable local and CI build entry points.
- Validate sample markup, metadata, and JavaScript using configured file scopes.
- Generate and ship browser assets through established Gulp tasks.
- Run installation, build, test, and publication stages in CI.
- Report pipeline success or failure through commit status and failure notification.

## Input Sources

- `package.json` defines scripts, runtime dependencies, development dependencies, and hook mappings.
- `config.json` defines validation and watch globs.
- `gulpfile.js` adds the scoped packaging tasks and aggregate task.
- `Jenkinsfile` defines checkout and pipeline stage ordering.
- The Jenkins pipeline loads shared functions from the external repository.

## Exclusions

- Internal behavior of helper-package Gulp tasks is not defined by the files inspected here.
- Internal behavior of the remote Jenkins shared library is outside this repository.
- This specification does not define release versioning or artifact retention policies.
- The scoped output transformation itself is specified separately.

## Components

- `npm test` invokes URL preparation, build, PDFium WebAssembly, style shipping, and sitemap generation tasks.
- `npm run sb-build` invokes the sample-browser build and new-build sample publication tasks.
- `npm run ui-build` packages scoped outputs before running the common build and shipping sequence.
- `npm run ci-publish` invokes common commit, sample publication, and success mail tasks.
- Git hooks map pre-commit to `npm run test` and commit-message validation to a Gulp task.
- Jenkins checks out the project and shared scripts, installs, builds, tests, and publishes.

## Workflow

```text
Install dependencies
  -> Run the configured build or validation script
  -> In CI, execute the shared test stage
  -> Publish through the shared release stage
  -> Set final commit status and clean the workspace
```

## Processing Logic

- Jenkins starts on the configured agent and deletes the workspace before work begins.
- The import stage fetches the shared Groovy scripts and loads `src/shared.groovy`.
- The checkout stage checks out the project and marks its commit status as running.
- The install stage delegates dependency setup to the shared pipeline functions.
- The build-ship stage runs `npm run sb-build`.
- The test stage delegates validation to the shared pipeline functions.
- The publish stage delegates publication to the shared pipeline functions.
- On success, Jenkins sets commit status to success and deletes the workspace.
- On exception, Jenkins delegates error reporting, marks the status failed, sends a failure report, cleans the workspace, and fails the build.

## Validation Rules

- HTML linting covers `src/**/*.html`.
- JSON validation covers repository JSON files; sample metadata has a dedicated `samplejson` scope.
- JavaScript linting covers source JavaScript while excluding common libraries, minified files, and named generated/helper files.
- The configuration defines a watch scope for source JavaScript.
- The `github` file scope includes sample sources, styles, common data, root entry files, and selected build/test metadata.
- `npm test` runs its Gulp tasks sequentially; failure of a task must prevent later stages from being treated as a successful test result.
- Pre-commit and commit-message hooks are enabled through the package's `ghooks` configuration.
- Exact lint rules, task exit propagation, and test-stage commands depend on helper-package code not present in this repository.

## Output Structure

- Browser build and shipping tasks update runtime assets and derived site data.
- The sample-browser build task publishes the configured new-build sample assets.
- CI publication behavior is delegated to the shared Groovy scripts.
- Jenkins records a running, success, or failed commit status.
- Failed pipeline runs issue a failure report before workspace cleanup.

## Error Handling

- Jenkins catches pipeline exceptions and sends them through the shared error handler.
- Failure status and failure mail are set in the exception path before Jenkins marks the build failed.
- Workspace cleanup occurs on both successful and failed pipeline paths.
- Local npm scripts expose their Gulp task order but do not define custom fallback behavior.
- Helper task and shared-library failures must remain visible as non-success pipeline outcomes.

## Dependencies

- Node.js, npm, Gulp, and the package dependencies are required for local and CI tasks.
- `@syncfusion/ej2-sample-helper-test` provides additional Gulp tasks and validation behavior.
- Jenkins requires access to the configured shared-script repository and project SCM.
- CI credentials and publication configuration are injected by the Jenkins environment and are not specified here.

## Success Criteria

- The documented npm scripts invoke their declared tasks in order.
- Configured source files are included or excluded by the correct validation scopes.
- A CI build performs install, build, test, and publish stages in order.
- Failed CI stages produce failed commit status and stop as a failed build.
- Successful CI builds publish through the shared stage and clean their workspace.
- Changes to validation scopes or build ordering preserve the existing hook and pipeline behavior.

