const assert=require("node:assert/strict");
const {chromium}=require("playwright");

(async()=>{
 const browser=await chromium.launch({channel:"chrome"});
 try {
  for(const width of [1280,390]){
   const page=await browser.newPage({viewport:{width,height:844},reducedMotion:"reduce"});
   page.on("pageerror",error=>{throw error});
   await page.route("**/*",route=>{
    const url=new URL(route.request().url());
    return url.origin==="https://fixture.test"&&/^\/[-\w.]+$/.test(url.pathname)
     ?route.fulfill({path:"dist"+url.pathname}):route.abort();
   });
   await page.addInitScript(()=>{
    window.speechFixture={availability:"downloadable",starts:0,aborts:0,installs:0};
    const fixture=window.speechFixture;
    window.SpeechRecognition=class {
     get processLocally(){return this.local}
     set processLocally(value){this.local=value}
     static async available(options){
      if(options.processLocally!==true||options.langs[0]!=="ja-JP")throw Error("Unexpected recognition options");
      return fixture.availability;
     }
     static async install(options){
      if(options.processLocally!==true||options.langs[0]!=="ja-JP")throw Error("Unexpected install options");
      fixture.installs++;
      fixture.availability="available";
      return true;
     }
     start(){
      if(this.processLocally!==true||this.lang!=="ja-JP")throw Error("Unsafe recognition start");
      fixture.current=this;
      fixture.starts++;
      this.onstart();
     }
     stop(){this.onend()}
     abort(){fixture.aborts++;this.onend()}
    };
   });
   const click=id=>page.locator("#"+id).click();
   const open=async()=>{
    await click("openBook");
    for(let i=0;i<(width<740?4:2);i++)await click("next");
    await page.locator("#footprintEpisodeTitle").waitFor();
   };
   await page.goto("https://fixture.test/index.html");
   await open();
   await click("episodeMicStart");
   await page.locator("#episodeMicInstall").waitFor();
   assert.equal(await page.evaluate(()=>speechFixture.starts),0);
   await click("episodeMicInstall");
   assert.equal(await page.evaluate(()=>speechFixture.installs),1);
   const episode=page.locator('textarea[name="episode"]');
   await episode.fill("手入力");
   await click("episodeMicStart");
   const report=()=>page.evaluate(()=>speechFixture.current.onresult({resultIndex:0,results:[
    Object.assign([{transcript:"途中"}],{isFinal:false}),
    Object.assign([{transcript:"鳥を見た"}],{isFinal:true})
   ]}));
   await report();
   assert.equal(await episode.inputValue(),"手入力\n鳥を見た");
   assert.equal(await page.evaluate(()=>Object.keys(localStorage).some(key=>key.endsWith(".episode"))),false);
   await click("episodeMicStop");
   await click("episodeMicStart");
   await page.evaluate(()=>speechFixture.current.onerror({error:"not-allowed"}));
   assert.match(await page.locator("#episodeMicStatus").textContent(),/許可されません/);
   await click("episodeMicStart");
   await episode.locator("xpath=ancestor::form").locator('input[type="date"]').fill("2020-01-02");
   await report();
   assert.equal(await episode.inputValue(),"");
   assert.equal(await page.evaluate(()=>speechFixture.aborts),2);
   await click("episodeMicStart");
   await click("next");
   assert.equal(await page.evaluate(()=>speechFixture.aborts),3);
   await click("prev");
   await episode.fill("保存する文章");
   await episode.locator("xpath=ancestor::form").locator('button[type="submit"]').click();
   assert.ok(await page.evaluate(()=>Object.keys(localStorage).some(key=>key.endsWith(".episode"))));
   await page.addInitScript(()=>{window.SpeechRecognition=undefined;window.webkitSpeechRecognition=undefined});
   await page.reload();
   await open();
   assert.equal(await page.locator("#episodeMicStart").isDisabled(),true);
   assert.match(await page.locator("#episodeMicStatus").textContent(),/手入力/);
   console.log(width,"local-only mock, install, append, stop, denial, navigation and save OK");
   await page.close();
  }
 }finally{await browser.close()}
})().catch(error=>{console.error(error);process.exitCode=1});
