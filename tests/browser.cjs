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
   if(url.origin!==base.slice(0,-1)||!/^\/[\w.-]+$/.test(url.pathname)){errors.push(url.origin);return r.abort()}
   return r.fulfill({path:'dist'+url.pathname});
  });
  const click=id=>p.locator('#'+id).click();
  const size=()=>p.evaluate(()=>[document.documentElement.scrollWidth,...['cover','book'].map(id=>document.getElementById(id)?.offsetHeight)]);
  await p.goto(base+'index.html');
  const cover=await size();
  await click('openBook');
  const spread=await size();
  console.log(width,cover,spread);
  assert.ok(Math.abs(cover[1]-spread[2])<=2);
  assert.equal(spread[0],width);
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
  await click('next');
  if(width<740){await click('next');await click('next')}
  const lengths=[474,414,426,516,423,492,432];
  for(let i=6;i>=0;i--){
   await p.locator('#contentsList button').nth(i).click();
   await p.waitForSelector('#story');
   assert.equal((await p.textContent('#prose')).length,lengths[i]);
   assert.equal((await size())[0],width);
   assert.ok(await p.locator('#prose').evaluate(node=>{
    const leaf=node.closest('.leaf');
    return leaf.scrollHeight<=leaf.clientHeight+1 && node.lastElementChild.getBoundingClientRect().bottom<=leaf.getBoundingClientRect().bottom;
   }));
   if(i)await click('toContents');
  }
  await p.waitForSelector('#story');
  if(width<740)await click('prev');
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
   return [img.naturalWidth,r>g&&g>b,img.getBoundingClientRect().top>=document.querySelector('#prose').getBoundingClientRect().bottom];
  });
  assert.deepEqual(result,[880,true,true]);
  assert.equal((await size())[0],width);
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
  const fixture={format:'ashita-no-shiori',version:1,settings:{},records:Array.from({length:7},(_,i)=>['2000-01-0'+(i+1),20]),pages:[{steps:1,chapter:'一',roman:'I',title:'架空',text:['<img src=x onerror=alert(1)>']}]};
  for(const ext of ['json','csv']){
   const data=ext==='json'?JSON.stringify(fixture):await p.evaluate(x=>BookCsv.encodeBookCsv(x),fixture);
   await p.setInputFiles('#dbInput',{name:'fixture.'+ext,mimeType:'text/plain',buffer:Buffer.from(data)});
   await p.waitForFunction(ext=>document.querySelector('#dbName').textContent.includes('fixture.'+ext),ext);
   assert.equal(await p.getAttribute('#inkPlate img','src'),null);
   assert.equal(await p.textContent('#prose'),fixture.pages[0].text[0]);
   assert.equal(await p.locator('#prose img').count(),0);
  }
  await p.goto(base+'bookstore.html');
  assert.equal((await size())[0],width);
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
  for(const [id,length] of [['blue-thread',31],['white-cat',30],['clockmaker',30]]){
   await p.goto(base+'preview-'+id+'.html');
   if(id!=='blue-thread'){
    assert.ok(await p.isHidden('#serialNav'));
    await click('cartAdd');
    await p.click('.preview-basket a');
    await click('checkoutOpen');
    await click('checkoutConfirm');
    await p.click('#receiptItems a');
   }
   assert.ok(await p.isHidden('#cartAdd'));
   assert.equal(await p.locator('#serialIndex option').count(),length);
   await click('serialNext');
   await p.reload();
   assert.equal(await p.inputValue('#serialIndex'),'1');
   await click('serialPrev');
   const days=await p.evaluate(()=>{
    const entries=[];
    const next=document.getElementById('serialNext');
    do{
     const leaf=document.querySelector('.preview-story');
     if(!leaf.offsetHeight||document.documentElement.scrollWidth>innerWidth)throw Error('reader layout');
     entries.push([document.querySelector('.preview-kicker').textContent.split('　')[0],leaf.textContent]);
     if(next.disabled)break;
     next.click();
    }while(entries.length<40);
    return entries;
   });
   assert.equal(days.length,length);
   assert.equal(new Set(days.map(row=>row[0])).size,length);
   assert.equal(new Set(days.map(row=>row[1])).size,length);
   const count=days.reduce((n,row)=>n+Array.from(row[1]).length,0);
   assert.ok((await p.textContent('.serial-info')).includes(count.toLocaleString('ja-JP')));
   await p.selectOption('#serialIndex','0');
   assert.ok(await p.isDisabled('#serialPrev'));
  }
  await p.goto(base+'bookstore.html');
  assert.equal(await p.locator('#readingLinks a').count(),3);
  await p.locator('#readingLinks a').first().click();
  await p.waitForSelector('#serialNav');
  await p.goto(base+'membership.html');
  await click('memberLogin');
  await p.waitForURL('**/bookstore.html*');
  await p.click('.shop-way-out');
  await p.waitForSelector('#openBook');
  assert.deepEqual(errors,[]);
  console.log(width,'passed');
  await p.close();
 }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
