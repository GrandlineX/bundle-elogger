# Migration

## From 3.0 to 4.0

Update `@grandlinex/core` and this bundle together, they need the same version. `ELogger`
stays as it is, and it also works in ES modules now.

## From 2.0 to 3.0

Update `@grandlinex/core` to 3.0.0 as well. The changes of `core` apply as well, see its
[MIGRATION.md](https://github.com/GrandlineX/core/blob/HEAD/MIGRATION.md).

### Named imports only

```ts
// Before
import ELogger from '@grandlinex/bundle-elogger';

// After
import { ELogger } from '@grandlinex/bundle-elogger';
```

Version 3.0.0 only works in CommonJS projects. In an ES module, `new ELogger()`
fails with `Cannot read properties of undefined (reading 'file')`.

## From 1.3 to 2.0

Only the required version of `core` changed.
