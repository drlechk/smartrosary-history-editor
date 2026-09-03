import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';
import vm from 'node:vm';

const html = fs.readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const scriptStart = html.lastIndexOf('<script>') + '<script>'.length;
const scriptEnd = html.lastIndexOf('</script>');
const source = html.slice(scriptStart, scriptEnd);

function loadEditor() {
  const elements = new Map();
  const makeElement = (key = '') => ({
    style: {},
    classList: {
      add() {},
      remove() {},
      contains() { return false; },
      toggle() {},
    },
    options: [],
    value: key.includes('bucketSel') ? 'day' : '',
    checked: false,
    disabled: false,
    title: '',
    textContent: '',
    innerHTML: '',
    files: [],
    appendChild() {},
    addEventListener() {},
    setAttribute() {},
    getAttribute() { return null; },
    closest() { return null; },
    click() {},
    showModal() {},
    close() {},
    getContext() { return {}; },
  });
  const getElement = (key) => {
    if (!elements.has(key)) elements.set(key, makeElement(key));
    return elements.get(key);
  };

  const context = {
    console,
    Uint8Array,
    DataView,
    ArrayBuffer,
    Blob,
    TextEncoder,
    TextDecoder,
    Date,
    Math,
    Number,
    Object,
    String,
    Set,
    Map,
    Promise,
    performance,
    setTimeout,
    clearTimeout,
    URL: {
      createObjectURL: () => 'blob:test',
      revokeObjectURL() {},
    },
    navigator: {},
    alert() {},
    confirm: () => true,
    document: {
      querySelector: getElement,
      getElementById: getElement,
      createElement: () => makeElement(),
      createDocumentFragment: () => makeElement(),
      addEventListener() {},
    },
    Chart: class {
      constructor(_canvas, config) {
        this.data = config.data;
        this.options = config.options;
      }
      update() {}
    },
  };
  context.window = context;
  context.pattern = { draw: () => 'pattern' };
  vm.createContext(context);
  vm.runInContext(source, context);
  return { context, elements };
}

function historyBytes() {
  const ts = Math.floor(Date.UTC(2026, 8, 3, 12) / 1000);
  const record = (timestamp, flags) => [
    timestamp & 0xff,
    (timestamp >>> 8) & 0xff,
    (timestamp >>> 16) & 0xff,
    (timestamp >>> 24) & 0xff,
    flags,
  ];
  return Uint8Array.from([
    ...record(ts, (1 << 5) | (3 << 2) | 1),
    ...record(0, (6 << 5) | 2),
    ...record(ts, 6 << 5),
    ...record(ts, (7 << 5) | (2 << 2)),
  ]);
}

function installFirmwareSimulator(context, payload, { dropTail = false } = {}) {
  context.__payload = payload;
  context.__dropTail = dropTail;
  vm.runInContext(`
    let __position = 0;
    globalThis.__requestedWindows = [];
    function __view(bytes) {
      const padded = new Uint8Array(bytes.length + 8);
      padded.set(bytes, 3);
      return new DataView(padded.buffer, 3, bytes.length);
    }
    function __status(code, value) {
      const bytes = new Uint8Array(5);
      bytes[0] = code;
      bytes[1] = value & 0xff;
      bytes[2] = (value >>> 8) & 0xff;
      bytes[3] = (value >>> 16) & 0xff;
      bytes[4] = (value >>> 24) & 0xff;
      onStat({ target: { value: __view(bytes) } });
    }
    chCtrl = {
      async writeValue(packet) {
        if (packet[0] === OPC.SEND_OPEN) {
          __position = 0;
          __status(0xD0, __payload.length);
          return;
        }
        if (packet[0] === OPC.SEND_NEXT) {
          globalThis.__requestedWindows.push(packet[1] | (packet[2] << 8));
          if (__position >= __payload.length) {
            __status(0xD1, __position);
            return;
          }
          const end = Math.min(__position + 7, __payload.length);
          const chunk = __payload.slice(__position, end);
          __position = end;
          if (__dropTail && __position === __payload.length) {
            __status(0xD1, __position);
            return;
          }
          onData({ target: { value: __view(chunk) } });
          return;
        }
        if (packet[0] === OPC.SEND_CLOSE) __status(0xD2, 0);
      }
    };
  `, context);
}

test('five-byte entries round-trip without losing current flags', () => {
  const { context } = loadEditor();
  const bytes = historyBytes();
  context.__sample = bytes;
  vm.runInContext(`
    parseHistory(__sample);
    globalThis.__roundTrip = buildHistoryBytes();
    globalThis.__rows = gRows;
  `, context);

  assert.deepEqual(Array.from(context.__roundTrip), Array.from(bytes));
  assert.equal(context.__rows[1].noDateTime, true);
  assert.equal(context.__rows[1].dateValid, false);
  assert.equal(context.__rows[2].pk, 6);
  assert.equal(context.__rows[3].pk, 7);
});

test('BLE download uses firmware-selected chunks and respects DataView bounds', async () => {
  const { context } = loadEditor();
  const bytes = historyBytes();
  installFirmwareSimulator(context, bytes);

  await vm.runInContext('openAndRead()', context);

  const downloaded = new Uint8Array(await context.__lastBlob.blob.arrayBuffer());
  assert.deepEqual(Array.from(downloaded), Array.from(bytes));
  assert.ok(context.__requestedWindows.length > 1);
  assert.ok(context.__requestedWindows.every((window) => window === 0));
});

test('BLE download rejects missing bytes instead of parsing partial records', async () => {
  const { context, elements } = loadEditor();
  const bytes = historyBytes();
  installFirmwareSimulator(context, bytes, { dropTail: true });

  await vm.runInContext('openAndRead()', context);

  assert.equal(context.__lastBlob, null);
  assert.match(elements.get('#fsInfo').textContent, /download rejected/i);
});
