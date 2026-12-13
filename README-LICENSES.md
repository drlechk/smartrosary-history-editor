# Credits and dependencies

Credit **SmartRosary and its contributors** when using this project.
The [SmartRosary Noncommercial Attribution License 1.0](LICENSE) permits noncommercial use, forks, modification and sharing with attribution. Keep the notices and mark changes. Commercial use is prohibited.

## Components and external services

Chart.js draws history bars. Patternomaly supplies the intention hatching. The static source loads these via jsDelivr and the production build includes local versions.

The project license applies only to original material for which the contributors can grant rights. Third-party components, embedded art, fonts, model outputs and separately licensed files retain their original terms. This inventory does not grant rights to them.

## Web toolchain

Manrope is served locally under the [SIL Open Font License](design/Manrope-LICENSE.txt). TypeScript checks the new browser entry points. esbuild compiles them. [package.json](package.json) lists direct packages and [package-lock.json](package-lock.json) pins the dependency graph.

| Direct npm package | Version | Declared license |
| --- | --- | --- |
| [chart.js](https://www.npmjs.com/package/chart.js) | 4.4.1 | MIT |
| [esbuild](https://www.npmjs.com/package/esbuild) | 0.25.12 | MIT |
| [patternomaly](https://www.npmjs.com/package/patternomaly) | 1.3.2 | MIT |
| [typescript](https://www.npmjs.com/package/typescript) | 5.9.3 | Apache-2.0 |

Local notices for bundled packages are in [the vendor notices](design/THIRD-PARTY.txt).
