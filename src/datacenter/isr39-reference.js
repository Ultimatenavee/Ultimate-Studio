// Compare using the same record that is available for independent placement.
export function referenceISR(model,devices){
 if(!['cisco-3925e','cisco-3945e'].includes(model.id))return null;
 return devices.find(m=>m.id===model.id.slice(0,-1));
}
