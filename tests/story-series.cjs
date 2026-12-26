const assert=require("node:assert/strict");
const {chromium}=require("playwright");
const {mockDraft}=require("../server/story-server.cjs");
(async()=>{
 const browser=await chromium.launch({channel:"chrome"});
 try {
  for(const width of [1280,390]){
   const page=await browser.newPage({viewport:{width,height:850},reducedMotion:"reduce"});
   const errors=[], requests=[];
   page.on("pageerror",error=>{errors.push(error.message);console.error(error)});
   await page.route("**/*",route=>{
    const url=new URL(route.request().url());
    if(url.origin!=="http://127.0.0.1:8766")return route.abort();
    if(url.pathname==="/api/story/status")return route.fulfill({json:{geminiAvailable:true}});
    if(url.pathname==="/api/story/generate"){
     const input=route.request().postDataJSON();
     requests.push(input);
     assert.deepEqual(Object.keys(input).sort(),["event","mode","moods"]);
     if(input.mode==="gemini")return route.fulfill({status:502,json:{error:"Gemini API HTTP 503"}});
     return route.fulfill({json:{...mockDraft(input),provider:"mock"}});
    }
    return route.fulfill({path:"dist"+url.pathname});
   });
   const link=page.locator("#generateFromFootprint");
   const input=page.locator("#storyDate");
   const go=async()=>{await link.click();await page.locator("#generate:enabled").waitFor()};
   const mock=()=>page.locator("#mode").selectOption("mock");
   const click=id=>page.locator("#"+id).click();
   const base="http://127.0.0.1:8766/";
   await page.goto(base+"index.html?page=footprint");
   await page.locator('.footprint-form').nth(1).locator('input[type=date]').fill("2027-01-05");
   await page.locator('textarea[name=episode]').fill("架空の個人メモ");
   await go();
   assert.equal(await input.inputValue(),"2027-01-05");
   assert.equal(await page.locator("#mode").inputValue(),"gemini");
   await click("generate");
   await page.locator("#readInBook").waitFor();
   assert.equal(await page.locator("#addStory").isVisible(),false);
   await click("readInBook");
   assert.equal(await page.locator("#story").textContent(),"雨音の結び目");
   await click("toFootprint");
   assert.equal(await page.locator('textarea[name=episode]').inputValue(),"架空の個人メモ");
   await go();
   for(const [day,n] of [["2027-01-05",9],["2027-01-12",10]]){
    await input.fill(day);
    await mock();
    await click("generate");
    await page.locator("#addStory").waitFor();
    assert.equal(await page.evaluate(()=>StorySeries.read().length),n-9);
    await click("addStory");
    await page.locator("#readInBook").waitFor();
    await click("readInBook");
    await page.waitForURL(base+"index.html?episode="+n+"&v=series1");
    await page.locator("#story").waitFor();
    assert.match(await page.locator("#eyebrow").textContent(),new RegExp("第"+n+"話"));
    assert.ok(await page.locator("#localStoryContinuity").textContent());
    await page.reload();
    await page.locator("#story").waitFor();
    assert.match(await page.locator("#eyebrow").textContent(),new RegExp("第"+n+"話"));
    if(n===10){
     await click("prev");
     if(width<740)await click("prev");
     assert.match(await page.locator("#eyebrow").textContent(),/第9話/);
     await click("next");
     if(width<740)await click("next");
     assert.match(await page.locator("#eyebrow").textContent(),/第10話/);
    }
    await click("toContents");
    assert.equal(await page.locator("#contentsList button").count(),n);
    await page.locator("#contentsList button").nth(n-1).click();
    await page.locator("#story").waitFor();
    await click("toFootprint");
    await go();
   }
   await input.fill("2027-01-05");
   await mock();
   await click("generate");
   assert.match(await page.locator("#status").textContent(),/すでに/);
   assert.equal(await page.evaluate(()=>StorySeries.read().length),2);
   assert.equal(requests.length,3);
   assert.deepEqual(errors,[]);
   console.log(width,"mock 9/10, 503 fallback, reload, contents and duplicate check OK");
   await page.close();
  }
 }finally{await browser.close()}
})().catch(error=>{console.error(error);process.exitCode=1});
