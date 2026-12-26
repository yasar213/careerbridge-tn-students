const {test}=require('node:test');
const assert=require('node:assert/strict');
const vm=require('node:vm');
const fs=require('node:fs');
const path=require('node:path');
const app=fs.readFileSync(path.join(__dirname,'..','app.js'),'utf8');
const context=vm.createContext({});
vm.runInContext(app.slice(0,app.indexOf('function render()'))+';this.analyze=analyze;',context);
test('matches actual skills and identifies missing requirements',()=>{
  const report=context.analyze('Skills: Python and SQL. Education. Built a project for 20 users. student@example.com','Python, SQL, React, Java');
  assert.ok(report.matched.includes('python'));
  assert.ok(report.matched.includes('sql'));
  assert.ok(report.missing.includes('react'));
  assert.ok(report.score>=0 && report.score<=100);
});
test('stronger resume scores higher than unrelated text',()=>{
  const jd='Python, SQL, React, Java';
  assert.ok(context.analyze('Skills: Python SQL React Java. Education. Built software for 10 users.',jd).score>context.analyze('Cooking and drawing',jd).score);
});
