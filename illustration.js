"use strict";
// Paper shows through the light areas. Two engraved line directions build up shadows.
async function engravePhoto(file,format="image/png"){
 if(!/^image\/(jpeg|png|webp|avif|heic|heif)$/i.test(file.type)||!file.size||file.size>25*1024*1024)
  throw Error("25 MB以下の写真を選んでください。JPEGまたはPNGをおすすめします。");
 const canvas=document.createElement("canvas");
 const ctx=canvas.getContext("2d",{willReadFrequently:true});
 const photo=new Image();
 const source=URL.createObjectURL(file);
 try{
  photo.src=source;
  await photo.decode();
  const w=photo.naturalWidth,h=photo.naturalHeight;
  if(!w||!h||w*h>64000000)throw Error("画像が大きすぎます。縮小した写真をお試しください。");
  const scale=Math.min(1,880/w,640/h);
  canvas.width=Math.max(1,Math.round(w*scale));
  canvas.height=Math.max(1,Math.round(h*scale));
  ctx.fillStyle="white";
  ctx.fillRect(0,0,canvas.width,canvas.height);
  ctx.imageSmoothingQuality="high";
  ctx.drawImage(photo,0,0,canvas.width,canvas.height);
 }finally{
  URL.revokeObjectURL(source);
  photo.removeAttribute("src");
 }
 const {width:w,height:h}=canvas;
 const frame=ctx.getImageData(0,0,w,h), pixels=frame.data;
 const light=new Float32Array(w*h);
 for(let i=0;i<light.length;i++){
  const k=i*4;
  light[i]=(.299*pixels[k]+.587*pixels[k+1]+.114*pixels[k+2])/255;
 }
 const clamp=n=>Math.min(1,Math.max(0,n));
 for(let y=0;y<h;y++){
  const wave=Math.round(2*Math.sin(y/23));
  for(let x=0;x<w;x++){
   const i=y*w+x, k=i*4;
   const l=light[x?i-1:i],r=light[x<w-1?i+1:i];
   const u=light[y?i-w:i],d=light[y<h-1?i+w:i];
   const edge=Math.abs(l-r)+Math.abs(u-d);
   const tone=1-(l+r+u+d+4*light[i])/8;
   const hatch=(x+y+wave+6)%6<2?clamp((tone-.16)*3):0;
   const cross=(x-y+wave+7000)%7<2?clamp((tone-.49)*4):0;
   const fade=clamp(Math.min(x,y,w-1-x,h-1-y)/Math.max(1,Math.min(w,h)*.065));
   const ink=fade*clamp(1.55*edge+.105*Math.round(tone*5)+.31*hatch+.26*cross);
   pixels[k]=255-192*ink;
   pixels[k+1]=255-207*ink;
   pixels[k+2]=255-221*ink;
  }
 }
 ctx.putImageData(frame,0,0);
 const blob=await new Promise(resolve=>canvas.toBlob(resolve,format,.85));
 if(!blob)throw Error("挿絵を作れませんでした。小さな写真をお試しください。");
 return blob;
}

function showInkPlate(plate,url){
 const image=plate.querySelector("img");
 plate.hidden=!url;
 if(url){image.src=url;plate.href=url}
 else{image.removeAttribute("src");plate.removeAttribute("href")}
}

function episodeInk(value){
 return typeof value==="string"&&/^data:image\/jpeg;base64,[A-Za-z0-9+/]+={0,2}$/.test(value)?value:"";
}

function createIllustrations({el,reveal}){
 const plates=new Map();
 const dialog=el("cameraDialog"),plate=el("inkPlate");
 const remove=el("removePicture"),status=el("cameraStatus"),open=el("cameraOpen");
 const choices=[[el("takePicture"),el("cameraCapture")],[el("choosePicture"),el("cameraLibrary")]];
 const episodeDate=el("footprintEpisodeDate");
 const episodePhoto=el("footprintEpisodePhoto");
 const episodePlate=el("footprintInkPlate");
 let current=null,target=null,job=0;
 function show(page){
  current=page;
  const saved=page?.footprintStory?episodeInk(page.illustration):"";
  plate.download=saved?"episode-illustration.jpg":"illustration.png";
  showInkPlate(plate,saved||plates.get(page));
 }
 function discard(page){
  if(plates.has(page))URL.revokeObjectURL(plates.get(page));
  plates.delete(page);
 }
 function processing(value){
  for(const [button] of choices)button.disabled=value;
  remove.disabled=value;
 }
 function openDialog(context,hasPhoto){
  target=context;
  remove.hidden=!hasPhoto;
  status.textContent=hasPhoto?"新しい写真を選ぶと、挿絵が置き換わります。":"";
  el("cameraNote").textContent=context.date
   ?"写真を端末内でセピアの版画風に仕上げます。「エピソードを保存」で挿絵もこのブラウザーに保存します。"
   :"写真を端末内でセピアの版画風に仕上げ、この話の右頁に添えます。写真も挿絵も送信せず、CSVや出版作品には含めません。";
  dialog.showModal();
 }
 function setEpisodePhoto(url){
  episodePhoto.value=url;
  episodePhoto.dispatchEvent(new Event("input",{bubbles:true}));
  showInkPlate(episodePlate,url);
 }
 open.addEventListener("click",()=>{
  if(current)openDialog({page:current},plates.has(current));
 });
 const episodeOpen=el("footprintCameraOpen");
 episodeOpen.addEventListener("click",()=>{
  if(episodeDate.reportValidity())openDialog({date:episodeDate.value},Boolean(episodeInk(episodePhoto.value)));
 });
 el("cameraClose").addEventListener("click",()=>dialog.close());
 dialog.addEventListener("close",()=>{job++;processing(false)});
 remove.addEventListener("click",()=>{
  if(target.date){
   if(target.date===episodeDate.value)setEpisodePhoto("");
  }else{
   discard(target.page);show(current);
  }
  dialog.close();
 });
 for(const [button,input] of choices){
  button.addEventListener("click",()=>input.click());
  input.addEventListener("change",async()=>{
   const file=input.files[0];
   input.value="";
   if(!file||!dialog.open||!target)return;
   const {date,page}=target,ticket=++job;
   processing(true);
   status.textContent="挿絵を仕上げています…";
   try{
    const ink=await engravePhoto(file,date?"image/jpeg":"image/png");
    if(date){
     const url=await new Promise((resolve,reject)=>{
      const reader=new FileReader();
      reader.onload=()=>resolve(reader.result);
      reader.onerror=()=>reject(reader.error);
      reader.readAsDataURL(ink);
     });
     if(ticket!==job||!dialog.open||date!==episodeDate.value)return;
     setEpisodePhoto(url);
     dialog.close();
     episodePlate.focus({preventScroll:true});
     episodePlate.scrollIntoView({block:"nearest"});
     return;
    }
    if(ticket!==job||!dialog.open||page!==current)return;
    const url=URL.createObjectURL(ink);
    discard(page);
    plates.set(page,url);
    show(page);
    dialog.close();
    reveal(plate);
   }catch(error){
    if(ticket===job)status.textContent=error.constructor===Error?error.message:"写真を開けませんでした。JPEGかPNGでお試しください。";
   }finally{if(ticket===job)processing(false)}
  });
 }
 return {show,clear(){
  job++;
  for(const page of plates.keys())discard(page);
  show(null);
 }};
}
