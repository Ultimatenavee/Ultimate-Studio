import assert from 'node:assert/strict';import fs from 'node:fs';import vm from 'node:vm';
import {rackToBayface,designToBayface} from '../src/datacenter/rack-export.js';
import {importRackIntoStudio} from '../src/datacenter/rack-import.js';
import {rackLoad,isPassivePower} from '../src/datacenter/power.js';
import {panelSize} from '../src/datacenter/panel-resize.js';
const models=JSON.parse(fs.readFileSync('src/datacenter/devices.json')),known=new Set([...models.map(m=>m.id),'generic-network-device']),ctx={window:{},UTS_POWER_PLANNING:globalThis.UTS_POWER_PLANNING};for(const file of ['bayface-accessories','bayface-model'])vm.runInNewContext(fs.readFileSync('web/'+file+'.js','utf8'),ctx);
const source={id:'R01',name:'Core / PE',room:'Telehouse A',units:42,x:0,z:0,rotation:0,powerBudgetW:800,powerBasis:'auto',items:[{id:'fiber',name:'Fiber distribution',kind:'odf',u:40,size:2},{id:'router',model:'huawei-ne8000-m8',name:'PE 01',u:10,size:3,serialNumber:'SN-fixture',powerOverrideW:200,powerOverrideNote:'PDU'},{id:'generic',name:'Generic GPU',kind:'gpu',u:1,size:8}]};
const original=JSON.stringify(source),payload=rackToBayface(source,models),clean=ctx.window.NOAH_BAYFACE_MODEL.validate(payload,known);assert.equal(payload.items.length,3);assert.equal(payload.items.find(i=>i.id==='fiber').kind,'patch');assert.equal(payload.items.find(i=>i.id==='generic').modelId,'generic-network-device');const pe=payload.items.find(i=>i.id==='router');assert.equal(pe.serialNumber,'SN-fixture');assert.equal(pe.powerOverrideW,200);assert.equal(pe.u,10);assert.equal(pe.height,3);assert.equal(clean.racks[0].room,'Telehouse A');assert.equal(JSON.stringify(source),original);
for(const kind of ['odf','patch','manager','copper']){const r=rackLoad({...source,items:[{id:kind,name:'Passive',kind,u:1,size:1}]},models);assert.equal(r.totalW,0);assert.equal(r.unknown,0);assert.equal(r.rows[0].issue,null);assert(isPassivePower({kind}));}
assert.equal(rackLoad({...source,items:source.items},models).unknown,1,'generic GPU remains unknown, not passive');
const old={id:'old',name:'Existing',units:42,x:0},oldItem={id:'olditem',rackId:'old',kind:'blank',modelId:'',u:1,height:1,label:'Keep',serialNumber:'',notes:'',color:'#112233'};let project={id:'project',devices:[{id:'keep-topology'}],bayface:{title:'Existing design',racks:[old],items:[oldItem]}},seq=0,saved=0,shown='',focused='';const deps={app:{getCatalog:()=>[...known].map(id=>({id})),getProject:()=>structuredClone(project),uid:p=>p+'-'+(++seq),transaction:fn=>fn(project)},bayfaceModel:ctx.window.NOAH_BAYFACE_MODEL,editor:{saveLocal(){saved++}},specs:{show:v=>shown=v},bayface:{switchTab:v=>assert(v),focusRack:id=>focused=id}};
const id=importRackIntoStudio(payload,deps);assert.equal(shown,'bayface');assert.equal(focused,id);assert.equal(saved,1);assert.equal(project.bayface.racks.length,2);assert.equal(project.bayface.items.length,4);assert.equal(project.devices[0].id,'keep-topology');assert.equal(project.bayface.title,'Existing design');assert.deepEqual(structuredClone(project.bayface.items[0]),oldItem);assert(project.bayface.racks[1].x>=500);assert.equal(new Set(project.bayface.items.map(i=>i.id)).size,4);assert(project.bayface.items.slice(1).every(i=>i.rackId===id));
const before=JSON.stringify(project);assert.throws(()=>importRackIntoStudio({...payload,items:[{...pe,modelId:'bad-model'}]},deps));assert.equal(JSON.stringify(project),before,'failed export leaves existing work intact');
importRackIntoStudio(payload,deps);assert.equal(project.bayface.racks.length,3);assert.equal(new Set(project.bayface.items.map(i=>i.id)).size,7,'repeated imports remap IDs');
assert.deepEqual(panelSize(1200,1200,600,400),{width:600,height:400});assert.deepEqual(panelSize(100,50,600,400),{width:220,height:200});assert.deepEqual(panelSize(100,50,180,140),{width:180,height:140});
console.log('PASS Rack→Bayface: exact U/models/room/serial/power, generic identity without invented vendor, passive ODF0W, safe merge/remapped IDs, existing Topology retained, atomic rejection, focus and panel viewport limits.');

const row=Array.from({length:24},(_,n)=>({
 id:'row-'+n,name:'Rack '+n,units:42,x:n,z:0,rotation:0,items:n<4?[{
  id:'switch-'+n,name:'SW'+n,model:'huawei-s5731-s48t4x',u:1,size:1,
  patchLeads:n<2?[{id:'link-'+n,label:'PATCH-'+n,medium:'cat6a',path:'left',speed:1000,slack:1,color:'#3456ff',
   a:{device:'switch-'+n,port:'ge1'},b:{device:'switch-'+(n+1),port:'ge2'}}]:[]
 }]:[]
}));
const linked=designToBayface(row,2,'connected',models);
assert.deepEqual(linked.racks.map(r=>r.id),['row-2','row-1','row-0']);
assert.equal(designToBayface(row,0,'populated',models).racks.length,4);
const all=designToBayface(row,0,'all',models);
assert.equal(deps.bayfaceModel.validate(all,known).racks.length,24);
for(let n=0;n<2;n++)importRackIntoStudio(linked,deps);
const leads=project.bayface.items.flatMap(i=>i.patchLeads||[]);
assert.equal(new Set(leads.map(l=>l.label)).size,4);
assert.equal(new Set(leads.map(l=>l.id)).size,4);
for(const lead of leads){
 const item=id=>project.bayface.items.find(i=>i.id===id);
 assert.ok(item(lead.a.device).patchLeads.includes(lead));
 assert.ok(item(lead.b.device));
}
const merged=JSON.stringify(project);
assert.throws(()=>importRackIntoStudio(all,deps),/24/);
assert.throws(()=>importRackIntoStudio({...linked,items:linked.items.slice(1)},deps),/ปลายทาง|นอกชุด/);
assert.equal(JSON.stringify(project),merged);
console.log('PASS Linked rack export in reverse, transitive paths, empty cabinets, remapped cables, label collisions and invalid imports.');
