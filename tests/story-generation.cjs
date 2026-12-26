const test=require('node:test'),a=require('node:assert/strict'),{validate,promptFor,mockDraft,checkDraft}=require('../server/story-server.cjs');const sample={event:'rest',moods:{mystery:50,romCom:50,lyrical:50,historical:50},mode:'mock'};
test('only fictional preset and numeric moods are accepted',()=>{a.deepEqual(validate(sample),sample);for(const x of [{...sample,note:'private'},{...sample,event:'private'},{...sample,moods:{...sample.moods,lyrical:101}}])a.throws(()=>validate(x));});
test('story prompt preserves clues and rest',()=>{const p=promptFor(sample);a.match(p,/四つの結び目/);a.match(p,/家でお茶/);a.match(p,/休息/);});
test('mock draft and length',()=>{const d=mockDraft(sample);a.ok(d.paragraphs.length>=2);a.throws(()=>checkDraft({title:'x',paragraphs:['x','y'],continuity:'z'}));});
test('eighth episode uses the preserved AI demo and separates personal data',()=>{
 const fs=require('node:fs'),vm=require('node:vm');
 const e=vm.runInNewContext(fs.readFileSync('dist/story-episode8.js','utf8')+'\nEpisodeEight');
 const row=e.make();a.equal(row.chapter,'第八話');a.equal(row.title,'雨音の結び目');a.equal(row.date,'2026-12-21');a.equal(row.steps,0);a.match(row.aiDemoLabel,/Gemini/);
 a.equal(e.valid({...e.sample,event:'private data'}),false);a.equal(e.make({title:'private'}).title,row.title);
});