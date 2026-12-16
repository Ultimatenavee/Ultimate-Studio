// Both hall renderers lead back to the same spot on the south wall.
export const stationDoor={x:-5.3,z:10,width:2.6};
export function atStationDoor(x,z){
 return z>stationDoor.z-.58&&Math.abs(x-stationDoor.x)<stationDoor.width/2-.18;
}
