const assert=require('node:assert/strict');
global.window=global;
require('./test.js');require('./extra.js');require('./practica.js');
assert.equal(new Set(BANK.map(q=>q.q)).size,BANK.length);
assert.equal(new Set(BANK.map(q=>q.unit)).size,23);
for(let q of BANK){
 assert.ok(q.source && q.why && q.q && q.family);
 assert.equal(q.options.length,4);assert.equal(new Set(q.options).size,4);
 assert.ok(q.options.every(o=>typeof o==='string' && o.trim()));
 assert.ok(Number.isInteger(q.correct)&&q.options[q.correct]);
}
for(let c of CASES){
 assert.ok(c.scenario && c.task && c.oral && c.source);
 assert.ok(c.criteria.every(k=>k.check(c.model)&&!k.check('')),c.title);
 assert.equal(grammar(c.model).length,0,c.title);
}
assert.equal(grammar('Hi han dos cotxes.')[0].replacement,'Hi ha');
assert.equal(grammar('La actuació')[0].replacement,'L’actuació');
console.log(BANK.length,'preguntes',new Set(BANK.map(q=>q.family)).size,'famílies',CASES.length,'casos',CASES.reduce((a,c)=>a+c.criteria.length,0),'criteris');
