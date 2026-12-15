// Read locally archived Huawei Info-Finder Matched Parts tables from the
// 02353CVY chassis and each SFU's "View" for that exact chassis.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
require('../web/x4-hardware.js');
const X=globalThis.UTS_X4,dir=process.argv[2]||'artifacts/x4';
const read=name=>JSON.parse(fs.readFileSync(path.join(dir,name),'utf8'));
const table=read('vc-queryMatchingRelationshipNew-232850.json').data.matchRelations;
const boards=table.filter(o=>['MPU','Fixed Board','Mother Flexible Board'].includes(o.hardwareType));
const byPart=new Map(boards.map(o=>[o.partNumber,o]));
const since=o=>o.startVersion.split(' ').at(-1);
const exceptions=o=>o.unSupportedVersion==='-'?[]:o.unSupportedVersion.split(',');
const pairs=new Map();
for(const row of X.fabrics){
 const source=read(row.bom+'.full.json');
 for(const item of source){
  const base=byPart.get(item.partNumber);
  assert.equal(item.productModel,base.productModel);
  assert.equal(item.hardwareType,base.hardwareType);
  for(const entry of [base,item]){
   for(const key of ['lastSupportedVersion','patchVersion','supportedVersionExp','supportVersion'])assert.equal(entry[key],'-');
   assert(X.versions.includes(since(entry)));
  }
  assert.equal(item.moreConstraints,'N');
  const min=since(item);
  assert(since(base)<=min);
  const excluded=[...new Set([...exceptions(base),...exceptions(item)])];
  const key=item.partNumber+'-'+row.bom;
  assert(!pairs.has(key));
  pairs.set(key,[min,...excluded]);
  if(row.min[item.productModel]){
   assert.equal(row.min[item.productModel],min);
   assert(!excluded.length);
  }
 }
}
const records=boards.map(o=>{
 const slots=o.extendedRelation.find(f=>f.customFieldName==='IDs of available slots').customFieldValue;
 const limits=o.extendedRelation.find(f=>f.customFieldName==='Limitations').customFieldValue;
 assert(!limits);
 const sfus=X.fabrics.map(r=>pairs.get(o.partNumber+'-'+r.bom)||null);
 assert(sfus.some(Boolean));
 return {part:o.partNumber,model:o.productModel,type:o.hardwareType,slots,sfus};
});
assert.equal(byPart.size,104);assert.equal(pairs.size,854);
fs.writeFileSync('web/x4-reference.json',JSON.stringify({chassis:X.part,boms:X.fabrics.map(r=>r.bom),records},null,1)+'\n');
console.log(byPart.size,'board part numbers,',pairs.size,'pairs');
