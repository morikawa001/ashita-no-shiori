const assert = require("node:assert/strict");
const {chromium} = require("playwright");
const {pathToFileURL} = require("node:url");

(async () => {
 const browser = await chromium.launch({channel:"chrome"});
 try {
  for (const width of [1280,390,320]) {
   const page = await browser.newPage({viewport:{width,height:width===320?568:844},
    isMobile:width<740, hasTouch:true, reducedMotion:"reduce"});
   page.setDefaultTimeout(3000);
   await page.route("https://**/*", route=>route.abort());
   const visit = file=>page.goto(pathToFileURL(process.cwd()+"/dist/"+file+".html").href);
   await visit("index");
   await page.tap("#openBook");
   await page.waitForSelector(".hand-right");
   assert.equal(await page.isVisible(".hand-left"),false);
   await page.tap(".hand-right");
   await page.waitForSelector("#introTitle");
   await page.waitForSelector(".hand-left");
   const down=page.locator(".hand-down:visible").first();
   await down.waitFor();
   await down.tap();
   const leaf=page.locator("#introTitle").locator("xpath=ancestor::*[contains(@class,'leaf')][1]");
   assert.ok(await leaf.evaluate(node=>node.scrollTop>0));
   await page.evaluate(()=>document.querySelectorAll("#book>.leaf").forEach(el=>el.scrollTop=el.scrollHeight));
   await page.waitForSelector(".hand-down",{state:"hidden"});
   await leaf.evaluate(node=>node.scrollTop=0);
   await down.waitFor();
   await page.tap(".hand-left");
   await page.waitForSelector(".hand-left",{state:"hidden"});
   await visit("preview-white-cat");
   await page.tap(".hand-right");
   assert.equal(await page.inputValue("#chapter"),"1");
   await page.selectOption("#chapter","5");
   await page.waitForSelector(".hand-right",{state:"hidden"});
   await page.tap(".hand-left");
   assert.equal(await page.inputValue("#chapter"),"4");
   await page.close();
   console.log(width,"reading hands OK");
  }
 } finally { await browser.close(); }
})().catch(error=>{console.error(error);process.exitCode=1});
