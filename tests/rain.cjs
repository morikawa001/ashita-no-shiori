const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const url=process.argv[2]||require('node:url').pathToFileURL(process.cwd()+'/dist/bookstore.html').href;
(async()=>{
 const b=await chromium.launch({channel:'chrome'});
 try{
 for(const width of [1280,390]){
 const p=await b.newPage({viewport:{width,height:844},isMobile:width<740,hasTouch:true});
 p.setDefaultTimeout(5000);
 await p.goto(url);
 await p.locator('a[href*="preview-white-cat"]').first().tap();
 await p.waitForSelector('#chapter option',{state:'attached'});
 assert.equal(await p.locator('#chapter option').count(),30);
 const seen=new Set();
 for(let i=1;i<=30;i++){
  await p.waitForSelector('.preview-story');
  assert.ok((await p.textContent('.preview-kicker')).includes('　'+i+' / 30'));
  seen.add(await p.textContent('.preview-story'));
  assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  if(i!==30)await p.tap('#nextPage');
 }
 assert.equal(seen.size,30);
 assert.ok(await p.isDisabled('#nextPage'));
 await p.reload();
 await p.waitForSelector('.rain-end a');
 await p.tap('#previousPage');
 assert.equal(await p.inputValue('#chapter'),'28');
 await p.selectOption('#chapter','0');
 assert.ok(await p.isDisabled('#previousPage'));
 console.log(width,seen.size,'pages passed');
 await p.close();
 }
 }finally{await b.close()}
})();
