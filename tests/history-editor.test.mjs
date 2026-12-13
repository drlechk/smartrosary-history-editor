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
    dataset: {},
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

test('restore validates before truncating and checks CRC, credits and final byte count', async () => {
  for (const mode of ['ok','crc','short','invalid','disconnect']) {
    const {context} = loadEditor();
    installFirmwareSimulator(context,historyBytes());
    context.mode = mode;
    context.bytes = mode === 'invalid' ? new Uint8Array(4) : historyBytes();
    context.opcodes = [];
    context.saved = [];
    vm.runInContext(`
      chCtrl.writeValue = async packet => {
        opcodes.push(packet[0]);
        const view = new DataView(packet.buffer);
        if (packet[0] === 0x77) {
          if (view.getUint32(1,true) !== bytes.length) throw new Error('size');
          __status(1,0);
        } else if (packet[0] === 0x78) {
          const part = packet.slice(1,-4);
          if (_crc32(part) !== view.getUint32(packet.length-4,true)) throw new Error('CRC');
          if (mode === 'disconnect') return clearDevice();
          saved.push(...part);
          __status(mode === 'crc' ? 0xc3 : 1,0);
        } else if (packet[0] === 0x79) __status(0, saved.length - Number(mode === 'short'));
      };
    `,context);
    const restore = vm.runInContext('doRestoreFromBytes(bytes)',context);
    if (mode === 'ok') {
      await restore;
      assert.deepEqual(context.saved,Array.from(context.bytes));
      assert.equal(context.opcodes.at(-1),0x79);
    } else {
      await assert.rejects(restore, {crc:/0xc3/,short:/incorrect/,invalid:/five-byte/,disconnect:/disconnected/}[mode]);
      if (mode === 'invalid') assert.deepEqual(context.opcodes,[]);
      if (mode === 'crc') assert.deepEqual(context.opcodes,[0x77,0x78]);
    }
    assert.equal(vm.runInContext('uploading || pending !== null',context),false);
  }
});

test('device time, leap month and firmware weights match around Sunday midnight', () => {
  const {context} = loadEditor();
  vm.runInContext(`
    const date = new Date('2026-03-28T23:30:00Z');
    periodAnchor = deviceWall(date);
    gRows = [ {pk:5,dec:1}, {pk:6,dec:0}, {pk:1,dec:0}, {pk:2,dec:2} ]
      .map(row=>({...row,dateValid:true,date}));
    gRows.push({dateValid:false,pk:6,dec:0});
    globalThis.day = buildDatasetsFixed('day');
    globalThis.weekday = periodAnchor.getUTCDay();
    periodAnchor = new Date('2024-02-01');
    globalThis.days = fixedLabels('month').length;
  `,context);
  assert.equal(context.days,29);
  assert.equal(context.weekday,0);
  assert.equal(context.day.labels.length,12);
  assert.ok(Math.abs(context.day.datasets.reduce((sum,d)=>sum+d.data[0],0)-2.4)<1e-6);
});

test('HELLO_WEB requests device consent and removes the listener on grant or denial',async()=>{
  for (const grant of [true,false]) {
    const {context} = loadEditor();
    let handler;
    const channel = {
      async startNotifications(){},
      addEventListener(_,fn){handler=fn;},
      removeEventListener(_,fn){assert.equal(handler,fn);handler=null;},
      async writeValue(packet){
        assert.deepEqual([...packet],[0x41]);
        handler({target:{value:new DataView(Uint8Array.of(grant?0xa1:0xa0).buffer)}});
      }
    };
    context.gatt = {getPrimaryService:async()=>({getCharacteristic:async()=>channel})};
    const request = vm.runInContext('authorize(gatt)',context);
    if (grant) await request;
    else await assert.rejects(request,/denied/);
    assert.equal(handler,null);
  }
});

test('one connection control follows busy state, language and a dropped session', () => {
  const { context, elements } = loadEditor();
  const button = elements.get('#btnConnect');
  assert.equal(button.textContent,'Connect');
  vm.runInContext("server = {connected:true}; busy = true; controls()",context);
  assert.equal(button.textContent,'Disconnect');
  assert.equal(button.disabled,true);
  vm.runInContext("busy = false; tr = key => key === 'Disconnect' ? 'Trennen' : 'Verbinden'; controls()",context);
  assert.equal(button.textContent,'Trennen');
  assert.equal(button.disabled,false);
  vm.runInContext('clearDevice()',context);
  assert.equal(button.textContent,'Verbinden');
  assert.equal(button.dataset.connected,'false');
});
