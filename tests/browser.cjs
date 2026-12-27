const {readFileSync}=require('node:fs');
const assert=require('node:assert/strict');
const {chromium}=require('playwright');
const base='https://fixture.test/';
(async()=>{
 const browser=await chromium.launch({channel:'chrome',headless:true});
 try{
 for(const width of [1280,390]){
  const p=await browser.newPage({viewport:{width,height:844},isMobile:width<740,hasTouch:true,reducedMotion:'reduce'});
  p.setDefaultTimeout(2200);
  const errors=[];
  p.on('pageerror',e=>{errors.push(e.message);console.error(e.message)});
  await p.route('**/*',r=>{
   const url=new URL(r.request().url());
   if(url.pathname==='/firebase-auth-client.js')return r.fulfill({contentType:'text/javascript',body:'export const auth={}'});
   if(url.hostname==='www.gstatic.com' && url.pathname.endsWith('/firebase-auth.js')){
    return r.fulfill({contentType:'text/javascript',body:`
     export function onAuthStateChanged(auth,notify){
      auth.notify=notify;
      notify(location.pathname.endsWith('membership.html')?null:{email:'reader@example.test'});
     }
     export function signInWithEmailAndPassword(auth,email){auth.notify({email})}
     export function createUserWithEmailAndPassword(){}
     export function sendPasswordResetEmail(){}
     export function signOut(){}
    `});
   }
   if(url.origin!==base.slice(0,-1)||!/^\/[\w.-]+$/.test(url.pathname)){errors.push(url.origin);return r.abort()}
   return r.fulfill({path:'dist'+url.pathname});
  });
  const click=id=>p.locator('#'+id).click();
  const size=()=>p.evaluate(()=>{
   const root=document.documentElement;
   const overflow=Math.max(0,root.scrollWidth-root.clientWidth);
   return [overflow,...['cover','book'].map(id=>document.getElementById(id)?.offsetHeight)];
  });
  await p.goto(base+'index.html');
  const cover=await size();
  await click('openBook');
  const spread=await size();
  console.log(width,cover,spread);
  assert.ok(Math.abs(cover[1]-spread[2])<=2);
  assert.equal(spread[0],0);
  await click('next');
  await p.evaluate(()=>localStorage.setItem('ashita-no-shiori:drive-config',JSON.stringify({client:'fixture.apps.googleusercontent.com',app:'123',key:'x'.repeat(30)})));
  await p.reload();
  await click('openBook');
  await click('next');
  await click('dbOpen');
  assert.ok(await p.isVisible('#driveConnect'));
  await p.keyboard.press('Escape');
  if(width<740){
   const rect=await p.locator('#introTitle').boundingBox();
   for(let i=0;i<2;i++)await p.touchscreen.tap(320,rect.y+12);
   await p.waitForSelector('#goalTitle');
   await click('prev');
  }
  await click('bookDesignOpen');
  await p.fill('#bookDesignName','<img src=x onerror=alert(1)>');
  await p.click('#bookDesignForm button[type=submit]');
  assert.equal(await p.locator('#coverTitle img').count(),0);
  await click('bookDesignClose');
  for(const text of ['架空の港で灯がともる。','架空の港で夜が明ける。']){
   await click('editionOpen');
   await p.fill('#editionTitle','架空の港');
   await p.fill('#editionExcerpt',text);
   await p.click('#editionForm button[type=submit]');
   assert.ok(await p.isDisabled('#editionConfirm'));
   await p.check('#editionApproved');
   await click('editionConfirm');
   await p.waitForSelector('#editionDone');
   assert.equal(await p.evaluate(()=>EditionStore.load().length),1);
   await click('editionClose');
  }
  const goToFootprint=async()=>{
   await click('next');
   if(width<740)await click('next');
   await p.waitForSelector('#footprintTitle');
  };
  await goToFootprint();
  const daily=p.locator('.footprint-form').nth(0),episode=p.locator('.footprint-form').nth(1);
  const values={steps:'0',weightKg:'61.25',breakfast:'おにぎり',lunch:'そば',dinner:'煮物'};
  const day=daily.locator('input[type=date]');
  const today=await day.inputValue();
  for(const [name,value] of Object.entries(values))await daily.locator('[name='+name+']').fill(value);
  await daily.locator('button').click();
  await day.fill('2020-01-02');
  assert.equal(await daily.locator('[name=breakfast]').inputValue(),'');
  await daily.locator('[name=breakfast]').fill('以前の朝食');
  await daily.locator('button').click();
  await day.fill(today);
  for(const [name,value] of Object.entries(values))assert.equal(await daily.locator('[name='+name+']').inputValue(),value);
  if(width<740)await click('next');
  await p.waitForSelector('#footprintEpisodeTitle');
  assert.equal(await p.locator('[data-footprint] #aiStoryTitle').count(),1);
  assert.equal(await p.locator('[data-intro] #aiStoryTitle').count(),0);
  assert.ok(await p.locator('[data-footprint] a[href^="story-demo.html"]').isVisible());
  await episode.locator('textarea').fill('散歩で鳥を見た');
  const episodePhoto=await p.evaluate(()=>{
   const canvas=document.createElement('canvas');
   canvas.width=canvas.height=32;
   return canvas.toDataURL().split(',')[1];
  });
  await click('footprintCameraOpen');
  const episodePicker=p.waitForEvent('filechooser');
  await click('choosePicture');
  await (await episodePicker).setFiles({name:'episode.png',mimeType:'image/png',buffer:Buffer.from(episodePhoto,'base64')});
  await p.waitForSelector('#footprintInkPlate');
  await p.locator('#footprintInkPlate img').evaluate(img=>img.decode());
  const savedInk=await p.getAttribute('#footprintInkPlate','href');
  assert.match(savedInk,/^data:image\/jpeg;base64,/);
  await episode.locator('button[type=submit]').click();
  const episodeDay=episode.locator('input[type=date]');
  const episodeToday=await episodeDay.inputValue();
  await episodeDay.fill('2020-04-01');
  assert.equal(await p.getAttribute('#footprintInkPlate','href'),null);
  await episodeDay.fill(episodeToday);
  assert.equal(await p.getAttribute('#footprintInkPlate','href'),savedInk);
  assert.equal((await size())[0],0);
  await click('next');
  await p.waitForSelector('#contentsTitle');
  await click('prev');
  await p.waitForSelector('#footprintEpisodeTitle');
  await p.reload();
  await click('openBook');
  await click('next');
  await goToFootprint();
  assert.equal(await daily.locator('[name=breakfast]').inputValue(),'おにぎり');
  await daily.locator('[name=breakfast]').fill('卵焼き');
  await daily.locator('button').click();
  if(width<740)await click('next');
  assert.equal(await episode.locator('textarea').inputValue(),'散歩で鳥を見た');
  assert.equal(await p.getAttribute('#footprintInkPlate','href'),savedInk);
  await click('next');
  if(width<740)await click('next');
  if(process.env.TEST_FOOTPRINT_ONLY){
   await click('prev');
   if(width<740){await click('prev');await click('prev')}
   await day.fill('2020-04-02');
   await daily.locator('[name=lunch]').fill('未保存の昼食');
   if(width<740)await click('next');
   const episodeDate=episode.locator('input[type=date]');
   await episodeDate.fill('2020-04-03');
   const episodeText=episode.locator('textarea');
   await episodeText.fill('保存した架空の記録');
   await episode.locator('button[type=submit]').click();
   await episodeText.fill('未保存の追記');
   await click('generateFromFootprint');
   await p.waitForURL(base+'story-demo.html?v=return2');
   await p.locator('#publicEntry').waitFor();
   assert.equal(await p.locator('#publicEntry a').getAttribute('target'),'_blank');
   assert.ok(!(await p.locator('body').textContent()).includes('未保存の追記'));
   await p.getByRole('link',{name:'今日の足あとに戻る'}).click();
   await p.waitForURL(base+'index.html?page=footprint&v=return2');
   await p.waitForSelector('#footprintEpisodeTitle');
   assert.equal(await episodeDate.inputValue(),'2020-04-03');
   assert.equal(await episodeText.inputValue(),'未保存の追記');
   assert.equal(await p.evaluate(()=>JSON.parse(localStorage.getItem('ashita-no-shiori.footprint.v1.2020-04-03.episode')).episode),'保存した架空の記録');
   await episodeText.fill('戻ってから修正');
   await episode.locator('button[type=submit]').click();
   assert.equal(await p.evaluate(()=>JSON.parse(localStorage.getItem('ashita-no-shiori.footprint.v1.2020-04-03.episode')).episode),'戻ってから修正');
   if(width<740)await click('prev');
   assert.equal(await day.inputValue(),'2020-04-02');
   assert.equal(await daily.locator('[name=lunch]').inputValue(),'未保存の昼食');
   if(width<740)await click('next');
   await episodeText.fill('試読後も残す記録');
   await click('generateFromFootprint');
   await p.waitForURL(base+'story-demo.html?v=return2');
   await click('readInBook');
   await p.waitForSelector('#story');
   assert.equal(await p.textContent('#story'),'雨音の結び目');
   await click('toFootprint');
   await p.waitForSelector('#footprintEpisodeTitle');
   assert.equal(await episodeText.inputValue(),'試読後も残す記録');
   await p.goto(base+'index.html?episode=8');
   await p.waitForSelector('#story');
   assert.equal(await p.textContent('#story'),'雨音の結び目');
   assert.deepEqual(errors,[]);
   await p.close();
   continue;
  }
  const lengths=[474,414,426,516,423,492,432];
  for(let i=6;i>=0;i--){
   await p.locator('#contentsList button').nth(i).click();
   await p.waitForSelector('#story');
   assert.equal((await p.textContent('#prose')).length,lengths[i]);
   assert.equal((await size())[0],0);
   assert.equal((await size())[2],cover[1]);
   assert.ok(await p.locator('#prose').evaluate(node=>{
    const leaf=node.closest('.leaf');
    leaf.scrollTop=leaf.scrollHeight;
    const end=node.lastElementChild.getBoundingClientRect(), bounds=leaf.getBoundingClientRect();
    return end.bottom<=bounds.bottom+1 && end.bottom>bounds.top &&
      parseFloat(getComputedStyle(node).fontSize)>=14;
   }));
   if(i)await click('toContents');
  }
  await p.waitForSelector('#story');
  if(width<740)await click('prev');
  await click('showWeight');
  await click('showMoney');
  assert.equal(await p.locator('#moneyBars li').count(),7);
  assert.ok(await p.isHidden('#weightPanel'));
  assert.ok(await p.isHidden('#moneyForm'));
  assert.equal(await p.evaluate(()=>document.querySelector('#showWeight').offsetTop===document.querySelector('#showMoney').offsetTop),true);
  await click('showMap');
  const photo=await p.evaluate(()=>{
   const canvas=document.createElement('canvas');
   canvas.width=1200;canvas.height=800;
   const ctx=canvas.getContext('2d');
   ctx.fillStyle='#346298';ctx.fillRect(0,0,1200,800);
   ctx.fillStyle='#ffda93';ctx.beginPath();ctx.arc(600,360,190,0,Math.PI*2);ctx.fill();
   return canvas.toDataURL().split(',')[1];
  });
  const sample={name:'fixture.png',mimeType:'image/png',buffer:Buffer.from(photo,'base64')};
  await click('cameraOpen');
  assert.equal(await p.getAttribute('#cameraCapture','capture'),'environment');
  await p.setInputFiles('#cameraLibrary',{...sample,buffer:Buffer.from('invalid')});
  await p.waitForFunction(()=>document.querySelector('#cameraStatus').textContent.includes('JPEG'));
  async function pickPhoto(button){
   const picker=p.waitForEvent('filechooser');
   await click(button);
   await (await picker).setFiles(sample);
   await p.waitForSelector('#inkPlate');
   await p.locator('#inkPlate img').evaluate(img=>img.decode());
  }
  await pickPhoto('takePicture');
  const result=await p.locator('#inkPlate img').evaluate(img=>{
   const c=document.createElement('canvas');
   const ctx=c.getContext('2d');
   ctx.drawImage(img,0,0);
   const [r,g,b]=ctx.getImageData(90,90,1,1).data;
   return [img.naturalWidth,r>g&&g>b,img.getBoundingClientRect().bottom<=document.querySelector('#prose').getBoundingClientRect().top];
  });
  assert.deepEqual(result,[880,true,true]);
  assert.equal((await size())[0],0);
  await click('next');
  assert.equal(await p.getAttribute('#inkPlate img','src'),null);
  await click('prev');
  await p.waitForSelector('#inkPlate');
  if(width<740)await click('prev');
  await click('cameraOpen');
  await click('removePicture');
  assert.equal(await p.getAttribute('#inkPlate img','src'),null);
  await click('cameraOpen');
  await pickPhoto('choosePicture');
  const saving=p.waitForEvent('download');
  await click('inkPlate');
  assert.equal((await saving).suggestedFilename(),'illustration.png');
  await click('toIntro');
  await p.waitForSelector('#dbOpen');
  const fixture={format:'ashita-no-shiori',version:1,settings:{budgets:{'2000-01':'1000'}},records:Array.from({length:7},(_,i)=>['2000-01-0'+(i+1),20]),pages:[{steps:1,chapter:'一',roman:'I',title:'架空',text:['<img src=x onerror=alert(1)>']}]};
  for(const ext of ['json','csv']){
   const data=ext==='json'?JSON.stringify(fixture):await p.evaluate(x=>BookCsv.encodeBookCsv(x),fixture);
   await p.setInputFiles('#dbInput',{name:'fixture.'+ext,mimeType:'text/plain',buffer:Buffer.from(data)});
   await p.waitForFunction(ext=>document.querySelector('#dbName').textContent.includes('fixture.'+ext),ext);
   assert.equal(await p.getAttribute('#inkPlate img','src'),null);
   assert.equal(await p.textContent('#prose'),fixture.pages[0].text[0]);
   assert.equal(await p.locator('#prose img').count(),0);
  }
  await click('showMoney');
  assert.equal(await p.locator('#moneyBars b').first().textContent(),'—');
  for(const [value,label] of [['0','予算残額 1,000円'],['1200','予算超過 200円'],['','未記録'],['450','予算残額 550円']]){
   await p.fill('#moneyAmount',value);
   await p.click('#moneyForm button');
   assert.ok((await p.textContent('#moneyPanel')).includes(label));
  }
  assert.ok((await p.textContent('#dbName')).includes('未保存'));
  await click('toIntro');
  await click('dbSaveAs');
  const csvFile=p.waitForEvent('download');
  await click('downloadBookCopy');
  const saved=readFileSync(await (await csvFile).path(),'utf8');
  assert.equal(await p.evaluate(s=>BookCsv.decodeBookCsv(s).settings.pocketYen['2000-01-07'],saved),450);
  await p.goto(base+'bookstore.html');
  assert.equal((await size())[0],0);
  await p.click('#localEditionList a');
  await p.click('details summary');await click('editionRemove');
  assert.equal(await p.evaluate(()=>EditionStore.load().length),0);
  await p.goBack();
  await click('shelfNext');
  await p.waitForFunction(()=>document.querySelector('#shelfPosition').textContent.includes('2 /'));
  await click('shelfPrev');
  await p.click('a.spine[href*="blue-thread"]');
  await click('cartAdd');
  await p.click('.preview-basket a');
  await click('checkoutOpen');
  await click('checkoutConfirm');
  await p.waitForSelector('#ledgerReceipt');
  await click('checkoutDone');
  await click('cartReturnToShelf');
  assert.ok(p.url().endsWith('#shelf-bay-1'));
  await p.goto(base+'membership.html');
  await p.fill('#memberEmail','reader@example.test');
  await p.fill('#memberPassword','fixture-only');
  await click('memberLogin');
  await click('memberEnter');
  await p.waitForURL('**/bookstore.html*');
  await p.click('.shop-way-out');
  await p.waitForSelector('#openBook');
  assert.deepEqual(errors,[]);
  console.log(width,'passed');
  await p.close();
 }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
