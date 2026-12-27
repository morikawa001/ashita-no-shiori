const {chromium}=require("playwright");
const assert=require("node:assert/strict");
const {pathToFileURL}=require("node:url");
(async()=>{
 const browser=await chromium.launch({channel:"chrome"});
 try{
 for(const width of [390,1280,320,850,930]){
 const page=await browser.newPage({viewport:{width,height:width===320?568:844},hasTouch:true,isMobile:width<740,reducedMotion:"reduce"});
 page.setDefaultTimeout(5000);
 await page.route("https://**/*",r=>r.abort());
 await page.goto(pathToFileURL(process.cwd()+"/dist/index.html").href);
 const open=page.locator(".guide-door");
 const cover=await page.locator("#cover").boundingBox(),door=await open.boundingBox();
 assert.ok(door.x>=0 && (door.y>=cover.y+cover.height || door.x+door.width<=cover.x));
 await open.tap();
 const paper=page.locator(".guide-paper");
 if(width<=390){
  await page.tap("#guide .hand-down");
  assert.ok(await paper.evaluate(el=>el.scrollTop>0));
  await paper.evaluate(el=>el.scrollTop=0);
 }
 for(let i=0;i<8;i++){
  assert.equal(await page.locator("#guide section:visible").count(),1);
  assert.equal(await page.locator("#guideIndex").inputValue(),String(i));
  assert.ok(await paper.evaluate(el=>el.scrollWidth<=el.clientWidth && el.scrollTop===0));
  await paper.evaluate(el=>el.scrollTop=el.scrollHeight);
  if(i<7)await page.tap("#guideNext");
 }
 assert.ok(await page.isDisabled("#guideNext"));
 await page.tap("#guidePrev");
 await page.selectOption("#guideIndex","2");
 assert.equal(await page.innerText("#guide section:visible h3"),"歩数・体重・食事を残す");
 await page.tap("#guide header button");
 assert.ok(await open.isVisible());
 await page.tap("#openBook");
 assert.equal(await open.isVisible(),false);
 await page.tap('#bindingNav [aria-controls="guide"]');
 await page.keyboard.press("Escape");
 assert.ok(await page.isVisible("#book"));
 await page.close();
 console.log(width,"guide OK");
 }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
