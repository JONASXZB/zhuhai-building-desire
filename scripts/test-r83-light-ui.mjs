import test from 'node:test';
import assert from 'node:assert/strict';
import * as T from 'three';
import {createR83Lighting} from '../源文件/r83-light-ui.mjs';

test('night and day retain the original lighting, background and model',()=>{
 const scene=new T.Scene(),model=new T.Group(),sun=new T.DirectionalLight('#ffe8c2',2.5),ambient=new T.HemisphereLight('#dceeff','#39464f',1.7);
 scene.background=new T.Color('#dfefef');scene.add(model,sun,ambient);
 const renderer={color:new T.Color('#cccccc'),alpha:.8,toneMappingExposure:1.2,getClearColor(out){return out.copy(this.color);},getClearAlpha(){return this.alpha;},setClearColor(color,alpha){this.color.set(color);this.alpha=alpha;}};
 const baseline={sun:sun.intensity,sunColor:sun.color.getHex(),ambient:ambient.intensity,sky:scene.background.getHex(),clear:renderer.color.getHex()};
 const changes=[];let frames=0;const ui=createR83Lighting({scene,renderer,facade:{setMode:m=>changes.push(m)},invalidate:()=>frames++});
 ui.setMode('night');assert.equal(ui.mode,'night');assert.ok(sun.intensity<baseline.sun);assert.notEqual(scene.background.getHex(),baseline.sky);assert.equal(scene.children.includes(model),true);
 ui.setMode('day');assert.equal(sun.intensity,baseline.sun);assert.equal(ambient.intensity,baseline.ambient);assert.equal(sun.color.getHex(),baseline.sunColor);assert.equal(scene.background.getHex(),baseline.sky);assert.equal(renderer.color.getHex(),baseline.clear);assert.equal(renderer.alpha,.8);
 assert.deepEqual(changes,['night','day']);assert.equal(frames,2);assert.throws(()=>ui.setMode('invalid'),/Unknown/);
});

test('sunset and repeated mode changes restore exact initial appearance',()=>{
 const scene=new T.Scene(),light=new T.AmbientLight('#abcdef',.77);scene.add(light);
 const renderer={toneMappingExposure:1,getClearColor(out){return out.set('#e6ebe7')},getClearAlpha(){return 1},setClearColor(){}};
 const ui=createR83Lighting({scene,renderer});ui.setMode('sunset');assert.ok(light.intensity<.77);ui.setMode('night');ui.setMode('day');assert.equal(light.intensity,.77);assert.equal(scene.background,null);
});
