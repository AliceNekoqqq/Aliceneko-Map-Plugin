const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const vm = require('node:vm');

const modulePath = path.join(__dirname, '../releases/1.49.76/modules/mvu.mjs');
const source = fs.readFileSync(modulePath, 'utf8');
const { game, initial } = vm.runInNewContext(
  source.slice(source.indexOf('const ShrineFieldSpec'), source.indexOf('const owns=v=>')) +
  '\n;({game:ShrineCard, initial:ShrineInitial})',
);
const copy = value => JSON.parse(JSON.stringify(value));
const shop = game.config.wardrobeShop;
const sku = 'player:festival';

function state(balance = 9) {
  const saved = copy(initial);
  saved.神社.奉纳 = balance;
  return saved;
}

function event(saved, fields, offset = 0) {
  return {
    编号: game.nextEventId(saved, offset), 类型: '日常', 摘要: '测试事件',
    对象: '', 来源: '', 方式: '', 资源: '无', 数量: 0, 耗力: 0, 天数: saved.环境.天数,
    ...fields,
  };
}

function purchase(saved, offset = 0) {
  return event(saved, { 类型: '衣装购买', 对象: sku, 来源: shop.name, 方式: JSON.stringify({ sku }) }, offset);
}

function arrive(saved, location, ...following) {
  const candidate = copy(saved);
  candidate.环境.地点 = location;
  candidate.记录.事件.push(event(saved, { 类型: '抵达', 对象: shop.region }), ...following);
  return candidate;
}

const travel = saved => game.action(saved, 'travel', { regionId: shop.region });
const inDistrict = saved => {
  const traveling = travel(saved);
  return game.validate(arrive(traveling, '宇庭高校'), traveling);
};

test('school and storefront remain outside; entering once without a purchase unlocks remote orders', () => {
  const campus = inDistrict(state());
  for (const location of ['宇庭高校', '月之森和裁舍门口', '宇庭老街·月之森和裁舍（店外）']) {
    const saved = copy(campus);
    saved.环境.地点 = location;
    assert.equal(game.shopView(saved).canOrder, false);
    assert.throws(() => game.action(saved, 'buyOutfit', { sku }), /首次购买/);
  }
  const entered = game.action(campus, 'enterShop');
  assert.equal(entered.衣橱.月之森已到访, true);
  assert.equal(entered.神社.奉纳, 9);
  assert.equal(entered.记录.资源流水.length, 0);
  const leaving = game.action(entered, 'travel', { regionId: 'R01' });
  assert.equal(game.shopView(leaving).atShop, false);
  const atShrine = copy(leaving);
  atShrine.记录.事件.push(event(leaving, { 类型: '抵达', 对象: 'R01' }));
  const returned = game.validate(atShrine, leaving);
  const bought = game.action(returned, 'buyOutfit', { sku, wear: 'festival' });
  assert.equal(bought.环境.地点, returned.环境.地点);
  assert.equal(bought.地图.当前地区, returned.地图.当前地区);
  assert.equal(bought.玩家.衣装, 'festival');
  assert.equal(bought.神社.奉纳, 7);
  assert.equal(bought.记录.资源流水.length, 1);
  assert.throws(() => game.action(bought, 'buyOutfit', { sku }), /已收录/);
});

test('walking into the shop in the current district supports purchase on the same turn', () => {
  const saved = inDistrict(state());
  const candidate = copy(saved);
  candidate.环境.地点 = '月之森和裁舍（店内）';
  candidate.记录.事件.push(purchase(saved));
  const next = game.validate(candidate, saved);
  assert.equal(next.环境.地点, shop.location);
  assert.equal(next.玩家.衣装, saved.玩家.衣装);
  assert.equal(next.神社.奉纳, 7);
  assert.equal(next.衣橱.月之森已到访, true);
});

test('arrival, purchase and matching wear settle in order in a single model turn', () => {
  const saved = travel(state());
  const wear = event(saved, { 类型: '设定', 对象: 'player', 方式: 'festival' }, 2);
  const candidate = arrive(saved, '宇庭町老街 ・ 月之森和裁舍 (店内)', purchase(saved, 1), wear);
  candidate.玩家.衣装 = 'festival';
  const next = game.validate(candidate, saved);
  assert.equal(next.环境.地点, shop.location);
  assert.equal(next.地图.目标地区, '');
  assert.equal(next.玩家.衣装, 'festival');
  assert.equal(next.衣橱.月之森已到访, true);
  assert.equal(next.神社.奉纳, 7);
  assert.equal(next.记录.资源流水.length, 1);
  assert.equal(next.记录.资源流水[0].事件编号, purchase(saved, 1).编号);
  assert.equal(next.衣橱.已解锁[0].编号, sku);
});

test('first visit cannot be invented from purchase history, a destination or an unrelated edit', () => {
  const saved = state();
  const unattested = copy(saved);
  unattested.环境.地点 = shop.location;
  unattested.记录.事件.push(purchase(saved));
  assert.throws(() => game.validate(unattested, saved), /首次购买/);
  const traveling = travel(saved);
  const oldTown = arrive(traveling, '宇庭高校', purchase(traveling, 1));
  assert.throws(() => game.validate(oldTown, traveling), /实际走进/);
  const wrongWear = event(traveling, { 类型: '设定', 对象: 'player', 方式: 'shrine' }, 2);
  const mismatched = arrive(traveling, shop.location, purchase(traveling, 1), wrongWear);
  mismatched.玩家.衣装 = 'shrine';
  assert.throws(() => game.validate(mismatched, traveling), /本次购买/);
  assert.equal(traveling.神社.奉纳, 9);
  assert.equal(traveling.衣橱.已解锁.length, 0);
});

test('old visits restore access and school variants still use one SKU and one debit', () => {
  const entered = game.action(inDistrict(state()), 'enterShop');
  const old = copy(entered);
  old.地图.当前地区 = 'R01';
  old.环境.地点 = '御影神社·回廊';
  delete old.衣橱.月之森已到访;
  const migrated = game.normalizeLegacyState(old).state;
  assert.equal(migrated.衣橱.月之森已到访, true);
  const next = game.action(migrated, 'buyOutfit', { sku: 'tomoe:school', wear: 'school-human' });
  assert.equal(next.巴卫.服装, 'school-human');
  assert.equal(next.衣橱.已解锁.length, 2);
  assert.equal(next.神社.奉纳, 6);
  assert.equal(next.记录.资源流水.length, 1);
});
