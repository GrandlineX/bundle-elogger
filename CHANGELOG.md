# Changelog
All notable changes to this project will be documented in this file.

## [Unreleased]
### Changed
- The npm package no longer contains `CHANGELOG.md` and `MIGRATION.md`, both files are in the repository

## [4.0.0-alpha.1] - Unreleased
### Changed
- Breaking: needs exactly `@grandlinex/core` 4.0.0-alpha.1
- The README describes installation, use and settings, and links to the new documentation
- The npm package no longer contains the settings of the build
### Fixed
- `ELogger` works in ES modules, before it stopped with `Cannot read properties of undefined (reading 'file')`

## [3.0.0] - 2026-08-22
Contains breaking changes, see [MIGRATION.md](MIGRATION.md).
### Changed
- Breaking: no default export any more, use `import { ELogger }`
- Breaking: needs exactly `@grandlinex/core` 3.0.0

## [2.0.0] - 2026-06-02
### Changed
- Breaking: needs exactly `@grandlinex/core` 2.0.0
- Update electron-log to 5.4.4

## [1.3.0] - 2026-01-06
### Changed
- `@grandlinex/core` is a peer dependency, install it yourself

## Older versions
See the Git history.
