// Initial independent prototype; coordinates are longitude, latitude.
export function project([lon,lat], mode='equirectangular'){
 if(!Number.isFinite(lon)||!Number.isFinite(lat)||Math.abs(lat)>90) throw new RangeError('Invalid coordinates');
 if(mode==='mercator'){const a=Math.max(-85.05112878,Math.min(85.05112878,lat))*Math.PI/180;return [lon,-Math.log(Math.tan(Math.PI/4+a/2))*180/Math.PI];}
 if(mode!=='equirectangular')throw new Error('Unknown projection');
 return [lon,-lat];
}
export const weights=Object.freeze([.1,.2,.35,.7,1]);
export function visible(level,state){return level<=({Observe:2,Explore:3,Explain:4,Conclude:4}[state]??2);}
export function transform([x,y],{scale=1,rotation=0,offset=[0,0]}={}){const a=rotation*Math.PI/180;return [offset[0]+scale*(x*Math.cos(a)-y*Math.sin(a)),offset[1]+scale*(x*Math.sin(a)+y*Math.cos(a))];}
