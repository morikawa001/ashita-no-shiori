const {readFileSync}=require('node:fs');
const {runInNewContext}=require('node:vm');
const assert=require('node:assert/strict');
const test=require('node:test');
const load=(file,expr)=>runInNewContext(readFileSync('dist/'+file,'utf8')+'\n'+expr);
const {encodeBookCsv:encode,decodeBookCsv:decode,validateDb:validate}=load('book-csv.js','BookCsv');
const {canonical}=load('edition-store.js','EditionStore');
const fake={format:'ashita-no-shiori',version:1,settings:{weight:'',steps:'',budgets:{},bookDesign:{title:'架空'}},
 records:Array.from({length:7},(_,i)=>['2000-01-0'+(i+1),10+i]),
 pages:[{steps:0,chapter:'一',roman:'I',title:'架空',text:['=1+1','"雨,\n風"',"''","<b>架空</b>"],future:true}]};
test('CSV v1 round trip',()=>{
 const csv=encode(fake);
 assert.ok(csv.includes("'=1+1"));
 assert.deepEqual(JSON.parse(JSON.stringify(validate(decode(csv)))),fake);
});
test('episode numbers follow the CSV story dates and preserve each story and its text',()=>{
 const later={...fake.pages[0],date:'2000-01-12',title:'後の日',text:['後の日の本文']};
 const earlier={...fake.pages[0],date:'2000-01-03',title:'前の日',text:['前の日の本文']};
 const csv=encode({...fake,pages:[later,earlier]});
 const book=validate(decode(csv));
 assert.deepEqual(JSON.parse(JSON.stringify(book.pages)),[earlier,later]);
 const roundTrip=decode(encode(book));
 assert.equal(roundTrip.pages[0].date,'2000-01-03');
 assert.equal(roundTrip.pages[1].date,'2000-01-12');
 assert.equal(roundTrip.pages[1].text[0],'後の日の本文');
 assert.doesNotThrow(()=>validate(decode(encode({...fake,records:[],pages:[earlier]}))));
});
test('reject broken data',()=>{
 const csv=encode(fake);
 for(const input of [csv+'"',csv.replace('2000-01-01','2000-02-31'),csv.replace('row_type,version','"row_type,version"'),csv.replace('chapter","', 'unknown","')])
  assert.throws(()=>validate(decode(input)));
});
test('publication allowlist',()=>{
 const draft={...fake,id:'00000000-1111-4222-8444-555555555555',title:'架空',excerpt:['港の灯']};
 assert.deepEqual(Object.keys(canonical(draft)),['id','title','author','cover','spine','excerpt']);
 for(const patch of [{id:[draft.id]},{excerpt:['１２３４歩']},{title:'example@example.com'}])assert.equal(canonical({...draft,...patch}),null);
});

test('original v1 export and authored sample',()=>{
 const old=require('node:child_process').execFileSync('git',['show','59a762b:dist/book.js'],{encoding:'utf8'});
 const original=old.slice(old.indexOf('const csvHeader'),old.indexOf('function readCsvRows'));
 const oldEncode=runInNewContext(original+'\nencodeBookCsv');
 assert.equal(encode(fake),oldEncode(fake));
 const sample=s=>s.slice(s.indexOf('const sampleSeason='),s.indexOf('const EPIGRAPH=')).replaceAll('\r','');
 assert.equal(sample(old),sample(readFileSync('dist/book.js','utf8')));
});

test('each expanded sample is three times the preserved original',()=>{
 const source=readFileSync('dist/book.js','utf8');
 const sample=JSON.parse(source.split('const sampleSeason=')[1].split(';')[0]);
 const expanded=load('expanded-story.js','expandedStory');
 assert.equal(sample.episodes.length,7);
 for(const {date,text} of sample.episodes){
  assert.equal(Array.from(expanded[date].join('')).length,3*Array.from(text.join('')).length,date);
 }
});
