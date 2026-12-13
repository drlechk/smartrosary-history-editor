# SmartRosary history editor

Standalone Web Bluetooth tool for downloading, inspecting, editing, charting, and restoring the SmartRosary device history file.

Repository: https://gitea.drlechk.net/lech/smartrosary-history-editor

## Run locally

Serve this directory on localhost, then open `index.html` in a Chromium-based browser with Web Bluetooth support. For example:

```sh
python3 -m http.server 8000
```

Open `http://localhost:8000`, connect to the rosary, and download a raw backup before restoring edited history.

## History record format

`history.bin` is a sequence of five-byte records:

- bytes 0–3: little-endian Unix timestamp in UTC seconds;
- bits 7–5 of byte 4: prayer kind;
- bits 4–2: part (`0` is a completed-chaplet sentinel, `1`–`5` are rosary parts);
- bit 1: no valid date/time was available when firmware wrote the record;
- bit 0: intention flag.

Current prayer kinds are `0` None, `1` Joyful, `2` Luminous, `3` Sorrowful, `4` Glorious, `5` Divine Mercy, `6` Chaplet of Peace, and `7` Other.

Undated or implausibly dated records remain visible and round-trip safely, but are excluded from date-bucket charts. Saving an edit to one of those records assigns the selected timestamp and clears the no-date-time flag.

Downloads use firmware-selected BLE chunk sizes and are accepted only when the received byte count matches the size announced by the device and the result contains complete five-byte records. Incomplete transfers are rejected instead of being parsed as history.

## Test

```sh
node --test tests/history-editor.test.mjs
```

## Safety

Restoring a file replaces the device's current `history.bin`. Keep a downloaded backup until the edited file has been verified on the device.

## Dependencies

The source page loads Chart.js and Patternomaly from jsDelivr. The npm build packages them locally. Web Bluetooth requires a compatible browser and a secure context such as HTTPS or localhost.

## Web release

Use Node.js 22 or newer and npm.

```sh
npm ci
npm run build
npm test
python3 -m http.server 8080 --directory dist
```

Edit the TypeScript in `src/` and run `npm run compile` to refresh the checked-in browser entry for direct source hosting. The build checks that it matches and stages only public assets in `dist/`. The workflow runs on main pushes, v-prefixed tags, published releases and manual dispatch. CI uploads the static web artifact. The existing hosting configuration remains independent of this workflow.

## License and credits

Credit **SmartRosary and its contributors**. Noncommercial forks and changes are permitted with attribution. See [LICENSE](LICENSE) and [third-party credits and dependencies](README-LICENSES.md).
