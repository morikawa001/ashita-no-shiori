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
    if(url.pathname==="/api/story/status")return route.fulfill({json:{geminiAvailable:false,geminiUnderMaintenance:true}});
    if(url.pathname==="/api/story/generate"){
     const input=route.request().postDataJSON();
     requests.push(input);
     assert.deepEqual(Object.keys(input).sort(),["event","mode","moods"]);
     assert.equal(input.mode,"mock");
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
   const daily=page.locator(".footprint-form").nth(0),episode=page.locator(".footprint-form").nth(1);
   const dailyDate=daily.locator('input[type=date]'),episodeDate=episode.locator('input[type=date]');
   const dayOne="2027-01-05",dayTwo="2027-01-12";
   const privateText="<img src=x> 架空の個人メモ";
   const note=episode.locator("textarea");
   const field=name=>page.locator('#localStoryRecord [data-footprint-field="'+name+'"]');
   const submit=form=>form.locator('button[type=submit]').click();
   if(width<740)await click("prev");
   await dailyDate.fill("2027-01-03");
   await daily.locator('[name=weightKg]').fill("63.5");
   await submit(daily);
   await dailyDate.fill("2027-01-20");
   await daily.locator('[name=weightKg]').fill("72.5");
   await submit(daily);
   await page.evaluate(day=>localStorage.setItem("ashita-no-shiori.goals.v1",JSON.stringify({
    pocketYen:{[day]:2177},budgets:{"2027-01":5000}
   })),dayOne);
   await dailyDate.fill(dayOne);
   await daily.locator('[name=steps]').fill("0");
   await daily.locator('[name=weightKg]').fill("61.25");
   await daily.locator('[name=breakfast]').fill("架空の朝食");
   await daily.locator('[name=dinner]').fill("架空の夕食");
   await submit(daily);
   await dailyDate.fill(dayTwo);
   await daily.locator('[name=steps]').fill("4123");
   await daily.locator('[name=lunch]').fill("別の日の昼食");
   await submit(daily);
   if(width<740)await click("next");
   await episodeDate.fill(dayOne);
   await note.fill(privateText);
   await submit(episode);
   await note.fill("架空の個人メモ");
   await go();
   assert.equal(await input.inputValue(),"2027-01-05");
   assert.equal(await page.locator("#mode").inputValue(),"mock");
   assert.equal(await page.locator('#mode option[value="gemini"]').isDisabled(),true);
   assert.match(await page.locator("#connection").textContent(),/工事中/);
   await page.getByRole("link",{name:"今日の足あとを再編集する"}).click();
   await page.waitForLoadState("load");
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
    if(width<740)await click("prev");
    assert.equal(await page.locator("#record").isVisible(),true);
    assert.equal(await page.locator("#date").getAttribute("datetime"),day);
    assert.equal(await page.locator("#steps").textContent(),n===9?"0":"4,123");
    assert.equal(await page.locator("#stepsUnit").isVisible(),true);
    assert.equal(await page.locator("#weight").textContent(),n===9?"61.25":"未記録");
    assert.equal(await page.locator("#weightUnit").isVisible(),n===9);
    await click("showMap");
    assert.equal(await page.locator("#routeMap").isVisible(),true);
    assert.match(await page.locator("#routeNote").textContent(),/三島風の架空地図.*移動経路と距離は未記録/);
    assert.equal(await page.locator("#routePlot").locator("*").count(),0);
    await click("showWeight");
    assert.equal(await page.locator("#chart").isVisible(),true);
    assert.deepEqual(await page.locator("#readings li").allTextContents(),[
     "1/3： 63.5 kg",n===9?"1/5： 61.25 kg":"1/5： 62.1 kg"
    ]);
    await click("showMoney");
    const bars=page.locator("#moneyBars li");
    const amount=page.locator("#moneyAmount");
    const saveMoney=()=>page.locator("#moneyForm button").click();
    assert.equal(await amount.inputValue(),n===9?"2177":"");
    assert.equal(await bars.last().getAttribute("aria-label"),n===9?"1/5 2,177円":"1/12 未記録");
    await amount.fill(n===9?"0":"1349");
    await saveMoney();
    assert.equal(await bars.last().getAttribute("aria-label"),n===9?"1/5 0円":"1/12 1,349円");
    assert.match(await page.locator("#moneyTotal").textContent(),n===9?/記録額 0円.*予算残額 5,000円/:/記録額 1,349円/);
    if(n===10){
     await amount.fill("");
     await saveMoney();
     assert.equal(await bars.last().getAttribute("aria-label"),"1/12 未記録");
    }
    assert.equal(await field("breakfast").textContent(),n===9?"架空の朝食":"未記録");
    assert.equal(await field("lunch").textContent(),n===9?"未記録":"別の日の昼食");
    assert.equal(await field("dinner").textContent(),n===9?"架空の夕食":"未記録");
    assert.equal(await field("episode").textContent(),n===9?privateText:"未記録");
    assert.equal(await field("episode").locator("img").count(),0);
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=document.documentElement.clientWidth));
    if(n===9){
     await click("toFootprint");
     await episodeDate.fill(dayOne);
     await note.fill("修正した架空の個人メモ");
     await submit(episode);
     if(width<740)await click("prev");
     await dailyDate.fill(dayOne);
     await daily.locator('[name=weightKg]').fill("62.1");
     await submit(daily);
     await page.goto(base+"index.html?episode=9");
     if(width<740)await click("prev");
     await field("episode").waitFor();
     assert.equal(await field("episode").textContent(),"修正した架空の個人メモ");
     assert.equal(await page.locator("#weight").textContent(),"62.1");
     assert.equal(await page.locator("#steps").textContent(),"0");
     await click("showMoney");
     assert.equal(await amount.inputValue(),"0");
     await amount.fill("");
     await saveMoney();
     assert.equal(await bars.last().getAttribute("aria-label"),"1/5 未記録");
     assert.equal(await amount.inputValue(),"");
    }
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
    assert.equal(await page.locator("#contentsList button").count(),7);
    await click("contentsNext");
    assert.equal(await page.locator("#contentsList button").count(),n-7+1); // Plus the handwritten episode saved above.
    await page.locator("#contentsList button").nth(n-8).click();
    await page.locator("#story").waitFor();
    await click("toFootprint");
    await go();
   }
   await input.fill("2027-01-05");
   await mock();
   await click("generate");
   assert.match(await page.locator("#status").textContent(),/すでに/);
   assert.equal(await page.evaluate(()=>StorySeries.read().length),2);
   assert.equal(requests.length,2);
   const stories=await page.evaluate(()=>StorySeries.read());
   assert.deepEqual(Object.keys(stories[0]).sort(),["continuity","date","event","paragraphs","provider","title"]);
   assert.doesNotMatch(JSON.stringify(stories),/個人メモ|架空の朝食|別の日の昼食/);
   await page.goto(base+"index.html?episode=9");
   await click("toIntro");
   await click("dbSaveAs");
   const download=page.waitForEvent("download");
   await click("downloadBookCopy");
   const csv=require("node:fs").readFileSync(await (await download).path(),"utf8");
   assert.doesNotMatch(csv,/個人メモ|架空の朝食|別の日の昼食|2027-01-05|2027-01-12/);
   assert.equal(await page.evaluate(data=>BookCsv.decodeBookCsv(data).pages.length,csv),8);
   assert.ok(await page.evaluate(data=>!Object.hasOwn(BookCsv.decodeBookCsv(data).settings,"pocketYen"),csv));
   await page.goto(base+"index.html?episode=9");
   await click("toIntro");
   await click("editionOpen");
   assert.equal(await page.locator("#editionEpisode option").count(),8);
   assert.doesNotMatch(await page.locator("#editionEpisode").textContent(),/第9話|第10話|個人メモ/);
   await page.goto(base+"bookstore.html");
   assert.doesNotMatch(await page.locator("body").textContent(),/個人メモ|架空の朝食|別の日の昼食/);
   await page.goto(base+"index.html?episode=9");
   await page.evaluate(()=>{
    for(const day of ["2027-01-03","2027-01-05"]){
     const record=FootprintStore.read(day,"daily");
     delete record.weightKg;
     FootprintStore.write(day,"daily",record);
    }
   });
   await page.goto(base+"index.html?episode=9");
   if(width<740)await click("prev");
   await click("showWeight");
   assert.equal(await page.locator("#weight").textContent(),"未記録");
   assert.equal(await page.locator("#weightEmpty").isVisible(),true);
   assert.equal(await page.locator("#chart").isVisible(),false);
   await click("toIntro");
   const fixture={format:"ashita-no-shiori",version:1,settings:{budgets:{"2000-01":"1000"},bookDesign:{title:"架空の表紙"}},
    records:Array.from({length:7},(_,i)=>["2000-01-0"+(i+1),60]),
    pages:[{steps:1,chapter:"一",roman:"I",title:"架空のCSV",text:["架空の本文"]}]};
   const fixtureCsv=await page.evaluate(data=>BookCsv.encodeBookCsv(data),fixture);
   await page.locator("#dbInput").setInputFiles({name:"fixture.csv",mimeType:"text/csv",buffer:Buffer.from(fixtureCsv)});
   await page.waitForFunction(()=>document.querySelector("#dbName").textContent.includes("fixture.csv"));
   const bookUrl=page.url();
   await click("toFootprint");
   await page.locator("#footprintEpisodeTitle").waitFor();
   const savedEpisode="CSVを開いたまま保存したエピソード";
   await episodeDate.fill("2027-02-01");
   await episode.locator('[name="title"]').fill("追加した話の題");
   await note.fill(savedEpisode);
   await submit(episode);
   assert.equal(page.url(),bookUrl);
   assert.equal(await note.inputValue(),savedEpisode);
   assert.equal(await page.evaluate(()=>FootprintStore.read("2027-02-01","episode").episode),savedEpisode);
   await note.fill("");
   await submit(episode);
   assert.equal(await page.evaluate(()=>FootprintStore.read("2027-02-01","episode").episode),savedEpisode);
   assert.equal(await page.locator("#coverTitle").textContent(),"架空の表紙");
   assert.match(await page.locator("#dbName").textContent(),/fixture\.csv/);
   await click("next");
   if(width<740)await click("next");
   await page.locator("#contentsList").getByRole("button",{name:/追加した話の題/}).click();
   await page.locator("#story").waitFor();
   assert.equal(await page.locator("#prose").textContent(),savedEpisode);
   await click("toContents");
   await page.locator("#contentsList").getByRole("button",{name:/架空のCSV/}).click();
   await page.locator("#story").waitFor();
   assert.equal(await page.locator("#story").textContent(),"架空のCSV");
   assert.equal(await page.locator("#prose").textContent(),"架空の本文");
   if(width<740)await click("prev");
   await click("showMoney");
   await page.locator("#moneyAmount").fill("450");
   await page.locator("#moneyForm button").click();
   assert.match(await page.locator("#moneyTotal").textContent(),/予算残額 550円/);
   await click("toIntro");
   await click("dbSaveAs");
   const csvDownload=page.waitForEvent("download");
   await click("downloadBookCopy");
   const editedCsv=require("node:fs").readFileSync(await (await csvDownload).path(),"utf8");
   assert.equal(await page.evaluate(data=>BookCsv.decodeBookCsv(data).settings.pocketYen["2000-01-07"],editedCsv),450);
   assert.doesNotMatch(editedCsv,/2027-01-05|2027-01-12|架空の個人メモ|追加した話の題/);
   assert.deepEqual(errors,[]);
   console.log(width,"dated footprint, private weight history and expenses, map and mock story flow OK");
   await page.close();
  }
 }finally{await browser.close()}
})().catch(error=>{console.error(error);process.exitCode=1});
