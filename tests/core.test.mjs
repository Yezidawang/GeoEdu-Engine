import {test} from 'node:test';import assert from 'node:assert/strict';import {project,visible,transform} from '../src/core.mjs';
test('projection',()=>assert.deepEqual(project([120,30]),[120,-30]));
test('invalid latitude',()=>assert.throws(()=>project([0,91])));
test('teaching state',()=>{assert.equal(visible(4,'Observe'),false);assert.equal(visible(4,'Conclude'),true);});
test('camera transform',()=>assert.deepEqual(transform([2,3],{scale:2,offset:[1,2]}),[5,8]));
