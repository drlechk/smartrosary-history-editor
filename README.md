# SmartRosary history editor

> [!NOTE]
> The [History Editor is now built into the SmartRosary Dashboard](https://drlechk.github.io/smartrosary-dashboard/#historyEditorTitle). Open **History** to find it directly below the activity chart. The editor uses the dashboard’s Bluetooth connection. The standalone version remains available.

The Smart Rosary logo opens the [product home page](https://drlechk.github.io/smartrosary/). The connection button switches between Connect and Disconnect according to the Bluetooth session. Refresh remains a separate action.

Standalone Web Bluetooth tool for downloading, inspecting, editing, charting, and restoring the SmartRosary device history file.

[Open History Editor](https://drlechk.github.io/smartrosary-history-editor/) · [GitHub](https://github.com/drlechk/smartrosary-history-editor)

<a href="https://buymeacoffee.com/drlechk"><img src="https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png" alt="Buy me a coffee" width="180"></a>

Select English, German, Polish, French, Spanish or Portuguese in the header. A supported `?lang=` value takes priority over the saved landing page language (`sr_lang`) and the browser preference. Device and file status appear below the entries.

Open a local `history.bin` without Bluetooth, or connect and confirm access on the device. Clock sync is optional. The day chart uses twelve two-hour intervals in CET/CEST. Weeks begin on Sunday.

**Keep a raw backup before uploading.** Firmware truncates the file at the start of a restore. The editor checks record boundaries, waits for each CRC-protected packet to be accepted and compares the stored byte count. If interrupted, reconnect and restore your backup.

## Deployment

GitHub Actions builds and tests the project with Node 22 on main, version tags and published releases, then publishes `dist/` to GitHub Pages. Manual deployment is also available.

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

Edit the TypeScript in `src/` and run `npm run compile` to refresh the checked-in browser entry for direct source hosting. The build checks that it matches and stages only public assets in `dist/`. The workflow runs on main pushes, v-prefixed tags, published releases and manual dispatch. GitHub Actions deploys the tested artifact to Pages.

## License and credits

Credit **SmartRosary and its contributors**. Noncommercial forks and changes are permitted with attribution. See [LICENSE](LICENSE) and [third-party credits and dependencies](README-LICENSES.md).
