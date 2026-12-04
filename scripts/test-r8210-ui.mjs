import test from 'node:test';import assert from 'node:assert/strict';import {shouldUseOverview,overviewSignature} from '../源文件/r8210-ui.mjs';
test('Only the active overview on the normal camera uses exterior rendering',()=>{
 const scene={},camera={},model={visible:true,parent:scene},args={view:'whole',mode:'auto',scene,camera,mainScene:scene,mainCamera:camera,model};
 for(const view of ['whole','a1whole','a2whole'])assert.equal(shouldUseOverview({...args,view}),true);
 for(const view of ['a2f7','client7','campus','floorcut','section','p0overview','link22','underground'])assert.equal(shouldUseOverview({...args,view}),false);
 assert.equal(shouldUseOverview({...args,mode:'detail'}),false);assert.equal(shouldUseOverview({...args,camera:{}}),false);assert.equal(shouldUseOverview({...args,scene:{}}),false);assert.equal(shouldUseOverview({...args,model:{visible:true,parent:{}}}),false);assert.equal(shouldUseOverview({...args,model:{visible:false,parent:scene}}),false);
});

test('Camera motion and label changes reuse appearance geometry, layer changes do not',()=>{const a={view:'whole',rotate:false,paused:false,labels:true,glass:true,furniture:true};assert.equal(overviewSignature(a),overviewSignature({...a,view:'a1whole',rotate:true,paused:true,labels:false}));assert.notEqual(overviewSignature(a),overviewSignature({...a,glass:false}));assert.notEqual(overviewSignature(a),overviewSignature({...a,furniture:false}));});
