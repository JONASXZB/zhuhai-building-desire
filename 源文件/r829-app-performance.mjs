// The legacy app is retained as a validated bundle. Patch only known model-layer
// loops; every replacement is reversible and rejects an unexpected cached app.
const marker='/*R829_VISIBLE_LAYER_SCOPE*/';
const scope='function $r829Scope(m){return window.R829_DATA&&m[k.view]?{[k.view]:m[k.view]}:m;}';
const edits=[
 ['new Sa({antialias:!0,preserveDrawingBuffer:!0})','new Sa({antialias:!0,preserveDrawingBuffer:!window.R829_DATA})'],
 ['function c(){for(let g of Object.values(e))g.traverse(m=>{if(!m.isMesh&&!m.isLine)return;','function c(){for(let g of (window.R829_DATA?[e[t.view]].filter(Boolean):Object.values(e)))g.traverse(m=>{if(!m.isMesh&&!m.isLine)return;'],
 ['function h(){for(let g of u){let m=e[g];m&&m.traverse','function h(){for(let g of (window.R829_DATA?[t.view]:u)){let m=e[g];m&&m.traverse'],
 ['function Ce(){for(let b of Object.values(R))',marker+scope+'function Ce(){for(let b of Object.values($r829Scope(R)))'],
 ['function D(){for(let b of Object.values(R))','function D(){for(let b of Object.values($r829Scope(R)))'],
 ['for(let z of Object.values(R))z.traverse(fe=>{if(!fe.isMesh)return;let Ie=[]','for(let z of Object.values($r829Scope(R)))z.traverse(fe=>{if(!fe.isMesh)return;let Ie=[]'],
 ['function at(){Td([h,d,f,r,le,Ze],k)}','function at(){Td([h,d,f,r,le,Ze].filter(g=>!window.R829_DATA||g.visible),k)}'],
 ['function Xe(){oe(),at(),lc(Object.values(R),k),Ce(),pd(R,k),gd(R,k),Pr(R,k)}','function Xe(){oe(),at(),lc(Object.values($r829Scope(R)),k),Ce(),pd($r829Scope(R),k),gd($r829Scope(R),k),Pr($r829Scope(R),k)}'],
 ['function pe(){Xe();for(let b of[l,h,c,d,f,u,C,w])b.traverse(z=>{z.userData.ceiling&&(z.visible=k.ceiling)});Pr(R,k)}','function pe(skip){if(!skip)Xe();for(let b of[l,h,c,d,f,u,C,w].filter(g=>!window.R829_DATA||g.visible))b.traverse(z=>{z.userData.ceiling&&(z.visible=k.ceiling)});Pr($r829Scope(R),k)}'],
 ['function qe(){Xe();for(let b of Object.values(K))b.visible=k.lighting;for(let b of[l,h,c,d,f,u,C,w])b.traverse(z=>{z.userData.lightingEmitter&&z.material?.emissive&&(z.material.emissiveIntensity=k.lighting?z.material.userData.onEmissiveIntensity||2.8:0)});Pr(R,k)}','function qe(skip){if(!skip)Xe();for(let b of Object.values(K))b.visible=k.lighting;for(let b of[l,h,c,d,f,u,C,w].filter(g=>!window.R829_DATA||g.visible))b.traverse(z=>{z.userData.lightingEmitter&&z.material?.emissive&&(z.material.emissiveIntensity=k.lighting?z.material.userData.onEmissiveIntensity||2.8:0)});Pr($r829Scope(R),k)}'],
 ['Ce(),pe(),qe(),D(),ee(b)','window.R829_DATA?(Xe(),pe(!0),qe(!0),D()):(Ce(),pe(),qe(),D()),ee(b)'],
];
function replaceOne(text,before,after){if(text.split(before).length!==2)throw Error('R829 legacy layer anchor missing or duplicated: '+before.slice(0,70));return text.replace(before,after);}
export function patchR829App(source){
 if(typeof source!=='string')throw TypeError('App source must be a string');
 if(source.includes(marker)){const original=unpatchR829App(source);return patchR829App(original);}
 return edits.reduce((text,[before,after])=>replaceOne(text,before,after),source);
}
export function unpatchR829App(source){
 if(typeof source!=='string'||source.split(marker).length!==2)throw Error('Exactly one R829 layer scope required');
 return [...edits].reverse().reduce((text,[before,after])=>replaceOne(text,after,before),source);
}
