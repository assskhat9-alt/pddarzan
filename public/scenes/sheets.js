// Sign-table pictures redrawn for the platform (rendered by sheet.html into public/images/q_<id>.png).
// rows: [[{ code, arg, plates, label, size }]] — signs come from kit-signs.js + kit-signs-more.js.
// The order and letters follow the original exam pictures, so the answers stay correct.
const L = (code, label, extra = {}) => ({ code, label, ...extra });
const ABC = (codes, extra = {}) => codes.map((c, i) => (typeof c === 'string' ? L(c, 'ABCDEFG'[i], extra) : { ...extra, ...c, label: 'ABCDEFG'[i] }));
const split = (list, n) => [list.slice(0, n), list.slice(n)];
const town = [L('town.sil', 'A'), L('town.blue', 'B'), L('town.white2', 'C'), L('town.sil.end', 'D'), L('town.blue.end', 'E'), L('town.white2.end', 'F')];
const marks = { rows: [[L('mk.1', 'A')], [L('mk.2', 'B')], [L('mk.3', 'C')]], size: 300 };

export const SHEETS = {
  36: { rows: [ABC([{ code: '6.4', plates: ['pl.car'] }, { code: '6.4', plates: ['pl.kerb'] }, { code: '6.4', plates: ['pl.tools'] }])], size: 220 },
  38: { rows: [ABC(['5.19.l', 'svc.repair', 'emerg'])], size: 240 },
  44: { rows: split(ABC([{ code: '1.13', arg: '10%' }, '2.7', { code: '1.14', arg: '10%' }, '2.6']), 3) },
  45: { rows: split(ABC(['1.8emb', '1.18', '1.9', '1.19', '1.15']), 3) },
  51: { rows: [ABC(['5.1', '5.3'])], size: 280 },
  52: { rows: [ABC(['3.4', '5.3', 'blue.car'])], size: 250 },
  53: { rows: [ABC(['1.19', '2.3.1', '1.6', '2.3.3'])], size: 220 },
  56: { rows: split(ABC(['lane.addL', 'lane.exitR', { code: '5.15.6', size: 230 }, { code: '5.34.r', size: 260 }, { code: '5.34.noentry', size: 260 }]), 3), size: 200 },
  219: { rows: split(ABC(['3.28', '3.1', 'blue.car', '3.2', '4.2.2', '4.1.4']), 3), size: 190 },
  220: { rows: split(ABC(['5.14', '4.1.1', '5.5', '2.7', 'rev']), 3), size: 200 },
  228: { rows: [ABC(['2.4', '2.6', '2.5', '3.17.3'])], size: 210 },
  229: { rows: [ABC(['5.1', '5.3', { code: '6.2', arg: '50' }, { code: '3.24', arg: '50' }])], size: 210 },
  265: { rows: [ABC([{ code: 'road.num', arg: '1205' }, { code: 'road.num', arg: 'A 101' }, { code: 'road.green', arg: 'E147' }])], size: 260 },
  266: { rows: [ABC(['3.18.2', '5.19.l', '3.19'])], size: 240 },
  274: { rows: [ABC([{ code: '6.2', arg: '50' }, { code: '3.24', arg: '50' }, { code: 'minspeed', arg: '50' }])], size: 240 },
  301: { rows: [ABC(['6.3.2', { code: '6.3.1', plates: ['7.1.300'] }])], size: 250 },
  305: { rows: split(ABC(['2.6', 'twoway', '1.19', { code: 'lanes', arg: 'd:u:u', size: 300 }]), 3), size: 200 },
  309: { rows: split(ABC([{ code: 'lanes', arg: 'd|u:u', size: 300 }, { code: 'lanes', arg: 'd|u', size: 220 }, { code: 'lanes.speed', size: 300 }, { code: 'lanes.exit', size: 230 }]), 3), size: 200 },
  316: { rows: split(ABC(['3.23', '2.1', '3.21', '3.31']), 3), size: 200 },
  399: { rows: split(ABC(['7.fuel', '7.aid', '7.taxi', '7.phone', '7.customs']), 3), size: 210 },
  417: { rows: [ABC(['6.3.1', '4.1.5', '5.13.bus'])], size: 240 },
  461: { rows: split(town, 3), size: 280 },
  1055: { rows: split(town, 3), size: 280 },
  490: { rows: split(ABC(['1.12', '1.11.1', '1.20.2', '1.33', 'lane.right']), 4), size: 190 },
  732: { rows: split(ABC(['1.12', '1.11.1', 'lane.right', '1.20.2', '1.33']), 3), size: 200 },
  495: { rows: split(ABC(['4.1.6', '4.2.3', '4.3', '1.7']), 3), size: 210 },
  496: { rows: split(ABC(['1.1', '1.8', '1.2', '2.3.1', '1.33']), 3), size: 210 },
  497: marks,
  794: marks,
  498: { rows: split(ABC(['2.5', '2.6', '1.6', '2.4', '2.7']), 2), size: 200 },
  546: { rows: split(ABC(['lane.uturn', { code: '5.15.6', size: 230 }, 'lane.addL', { code: '5.34.r2', size: 260 }]), 2), size: 200 },
  553: { rows: [ABC(['2.3.1', '2.3.2', '1.6', '1.7'])], size: 220 },
  555: { rows: split(ABC(['3.2', '7.phone', '3.17.1', '7.customs', 'pl.stop']), 3), size: 200 },
  556: { rows: split(ABC(['2.3.1', '1.8', '2.4', '2.6', '1.6']), 3), size: 200 },
  561: { rows: split(ABC(['2.7', '2.6', '4.1.1', '5.5', '5.14']), 3), size: 200 },
  562: { rows: [ABC(['4.2.1', '4.2.3', '4.2.2'])], size: 250 },
  563: { rows: [ABC(['blue.car', '3.4.8t'])], size: 300 },
  564: { rows: [ABC(['blue.car', '3.4'])], size: 300 },
  565: { rows: [ABC(['3.18.1', '2.1', '4.1.6'])], size: 240 },
  566: { rows: split(ABC(['4.1.1', '5.14.two', '4.1.5', '3.19', '3.18.2']), 3), size: 200 },
  567: { rows: [ABC(['2.4', '4.1.4', '3.19'])], size: 240 },
  599: { rows: split(ABC(['5.14.dn', 'rev', '2.7', { code: 'pl.vert', size: 170 }]), 3), size: 200 },
  645: { rows: [ABC([{ code: '1.1', plates: [] }, { code: '1.4.2' }, { code: '1.2' }, '1.3.2'])], size: 200, extra: 645 },
  646: { rows: [ABC([{ code: '1.1' }, { code: '1.4.2' }, { code: '1.2' }, '1.3.1'])], size: 200, extra: 646 },
  733: { rows: [ABC([{ code: '3.24', arg: '20', plates: ['7.2.zone1km'] }, { code: '3.24', arg: '90' }, { code: '3.24', arg: '70', plates: ['7.1.500'] }])], size: 230 }
};

// 645 / 646: the railway signs stand above the approach boards (one, two, three red stripes): A = 1.1 + 1.4.1, B = 1.4.2, C = 1.2 + 1.4.3
for (const id of [645, 646]) {
  const last = id === 645 ? '1.3.2' : '1.3.1';
  SHEETS[id] = { size: 170, rows: [[
    { code: '1.1', plates: ['1.4.1'], plateW: 110, label: 'A' },
    { code: '1.4.2', size: 230, label: 'B' },
    { code: '1.2', plates: ['1.4.3'], plateW: 110, label: 'C' },
    { code: last, size: 200, label: 'D' }
  ]] };
}
