"use strict";
// Paper shows through the light areas. Two engraved line directions build up shadows.
async function engravePhoto(file){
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
 const blob=await new Promise(resolve=>canvas.toBlob(resolve,"image/png"));
 if(!blob)throw Error("挿絵を作れませんでした。小さな写真をお試しください。");
 return blob;
}

function createIllustrations({el,reveal}){
 const plates=new Map();
 const dialog=el("cameraDialog"),plate=el("inkPlate"),image=plate.querySelector("img");
 const remove=el("removePicture"),status=el("cameraStatus"),open=el("cameraOpen");
 const choices=[[el("takePicture"),el("cameraCapture")],[el("choosePicture"),el("cameraLibrary")]];
 let current=null,job=0;
 function show(page){
  current=page;
  const url=plates.get(page);
  plate.hidden=!url;
  remove.hidden=!url;
  if(url){image.src=url;plate.href=url}
  else{image.removeAttribute("src");plate.removeAttribute("href")}
 }
 function discard(page){
  if(plates.has(page))URL.revokeObjectURL(plates.get(page));
  plates.delete(page);
 }
 function processing(value){
  for(const [button] of choices)button.disabled=value;
  remove.disabled=value;
 }
 open.addEventListener("click",()=>{
  if(!current)return;
  status.textContent=plates.has(current)?"新しい写真を選ぶと、この話の挿絵が置き換わります。":"";
  dialog.showModal();
 });
 el("cameraClose").addEventListener("click",()=>dialog.close());
 dialog.addEventListener("close",()=>{job++;processing(false)});
 remove.addEventListener("click",()=>{
  discard(current);show(current);dialog.close();
 });
 for(const [button,input] of choices){
  button.addEventListener("click",()=>input.click());
  input.addEventListener("change",async()=>{
   const file=input.files[0];
   input.value="";
   if(!file||!dialog.open||!current)return;
   const page=current,ticket=++job;
   processing(true);
   status.textContent="挿絵を仕上げています…";
   try{
    const ink=await engravePhoto(file);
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
