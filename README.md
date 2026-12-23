# GrandLineX ELogger Bundle

> Writes the log of a GrandLineX app to a file, based on electron-log

[![npm](https://img.shields.io/npm/v/@grandlinex/bundle-elogger?logo=npm)](https://www.npmjs.com/package/@grandlinex/bundle-elogger)
[![GitHub](https://img.shields.io/badge/GitHub-bundle--elogger-181717?logo=github)](https://github.com/GrandlineX/bundle-elogger)
[![License](https://img.shields.io/npm/l/@grandlinex/bundle-elogger)](LICENSE)

[![Quality Gate](https://sonarcloud.io/api/project_badges/measure?project=GrandlineX_bundle-elogger&metric=alert_status)](https://sonarcloud.io/summary/overall?id=GrandlineX_bundle-elogger)
[![Coverage](https://sonarcloud.io/api/project_badges/measure?project=GrandlineX_bundle-elogger&metric=coverage)](https://sonarcloud.io/summary/overall?id=GrandlineX_bundle-elogger)
[![Reliability](https://sonarcloud.io/api/project_badges/measure?project=GrandlineX_bundle-elogger&metric=reliability_rating)](https://sonarcloud.io/summary/overall?id=GrandlineX_bundle-elogger)
[![Security](https://sonarcloud.io/api/project_badges/measure?project=GrandlineX_bundle-elogger&metric=security_rating)](https://sonarcloud.io/summary/overall?id=GrandlineX_bundle-elogger)
[![Maintainability](https://sonarcloud.io/api/project_badges/measure?project=GrandlineX_bundle-elogger&metric=sqale_rating)](https://sonarcloud.io/summary/overall?id=GrandlineX_bundle-elogger)

**[Documentation](https://www.grandlinex.com/docs/packages/bundle-elogger/)** · [API reference](https://www.grandlinex.com/bundle-elogger/) · [Changelog](CHANGELOG.md) · [Migration](MIGRATION.md)

Part of [GrandLineX](https://www.grandlinex.com/), a modular TypeScript framework for servers and desktop apps.

> **Version 4 is an alpha version.** Install it with the tag `alpha`, without it npm installs
> the latest stable version. All GrandLineX packages need the same major and minor version.

## Install

```sh
npm install @grandlinex/bundle-elogger@alpha
```

## Usage

```ts
import { Kernel } from '@grandlinex/kernel';
import { ELogger } from '@grandlinex/bundle-elogger';

const kernel = new Kernel({
  appName: 'Shop',
  appCode: 'shop',
  logger: (current) => new ELogger(current),
});
```

`CoreKernel` and `ElectronKernel` have the same option. The log goes to the console and to
the file `main.log`.

| Setting | |
| --- | --- |
| `GLOBAL_PATH_LOG` | Folder for the file. Without it the folder for temporary files |
| `GLOBAL_LOG_LEVEL` | What is logged, `warn` by default |

Outside of Electron, your `package.json` needs a `name`. Otherwise nothing is written to the
file.

## License

[BSD-3-Clause](LICENSE)
