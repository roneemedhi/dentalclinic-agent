import assert from'node:assert';import{scoreLead,enquiryCheck,SLOTS}from'../src/logic.js';
assert.equal(scoreLead({"treatment": "implant", "urgency": "today", "budget": "ready"}).label,'Hot');
assert.equal(scoreLead({"treatment": "pain", "urgency": "research", "budget": "price"}).label,'Cold');
assert.ok(scoreLead({"treatment": "implant", "urgency": "today", "budget": "ready"}).score>scoreLead({"treatment": "pain", "urgency": "research", "budget": "price"}).score);
assert.equal(SLOTS.length,6);
assert.equal(enquiryCheck({name:'A',email:'a@b.co',message:'hi'}),true);
assert.equal(enquiryCheck({name:'A',email:'nope',message:'hi'}),false);
assert.equal(enquiryCheck(null),false);
console.log('dentalclinic tests pass');
