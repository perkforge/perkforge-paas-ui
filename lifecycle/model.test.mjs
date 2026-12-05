import test from "node:test";
import assert from "node:assert/strict";
import { initial, transition, stages, installStages, actions } from "./model.mjs";
test("out-of-order actions cannot advance simulation",()=>{const s=initial();for(const action of ["approve","trigger","verify","unknown"])assert.equal(transition(s,action),s);});
test("all five gates required for each stage",()=>{let s=initial();for(const [a] of actions.slice(0,-1))s=transition(s,a);assert.equal(s.stage,0);assert.equal(s.step,4);s=transition(s,"verify");assert.equal(s.stage,1);assert.equal(s.step,0);assert.equal(s.history.length,5);});
test("no advance beyond final stage",()=>{let s=initial();for(const _ of stages)for(const [a] of actions)s=transition(s,a);assert.equal(s.stage,stages.length);assert.equal(s.history.length,stages.length*actions.length);assert.equal(transition(s,"propose"),s);});
test("reset is pristine",()=>{assert.deepEqual(initial(),{mode:"upgrade",stage:0,step:0,history:[]});});
test("initial installs use a distinct lifecycle",()=>{let s=initial("install");for(const [a] of actions)s=transition(s,a);assert.equal(s.mode,"install");assert.equal(s.stage,1);assert.match(s.history[0],/I0/);assert.equal(initial().stage,0);});
test("all initial install gates must be satisfied before completion",()=>{let s=initial("install");for(const _ of installStages)for(const [a] of actions)s=transition(s,a);assert.equal(s.stage,installStages.length);assert.equal(transition(s,"trigger"),s);});
