"use strict";
function createDrive({el,locked,canLeaveDb,dbWork,openDb}){
const {maxDbBytes}=BookCsv;
const driveConfigKey="ashita-no-shiori:drive-config";
function isDriveConfig(c){
 return !!c&&["client","key","app"].every(k=>typeof c[k]==="string")&&/^[\w-]+\.apps\.googleusercontent\.com$/.test(c.client)&&/^[\w-]{25,}$/.test(c.key)&&/^\d+$/.test(c.app);
}
function readDriveConfig(){
 try{const c=JSON.parse(localStorage.getItem(driveConfigKey));return isDriveConfig(c)?c:null;}catch{return null;}
}
let driveSdk,driveIdentity;
function prepareDriveIdentity(){
 if(!driveIdentity)driveIdentity=(window.google?.accounts?.oauth2?Promise.resolve():googleScript("https://accounts.google.com/gsi/client")).catch(error=>{driveIdentity=null;throw error;});
 return driveIdentity;
}
function googleScript(url){
 return new Promise((resolve,reject)=>{
   const script=document.createElement("script");
   const fail=()=>{script.remove();reject(Error("Google Driveの接続に失敗しました。時間をおいて再度お試しください。"));};
   const timer=setTimeout(fail,12000);
   script.src=url;script.async=true;
   script.onload=()=>{clearTimeout(timer);resolve();};
   script.onerror=()=>{clearTimeout(timer);fail();};
   document.head.append(script);
 });
}
function prepareDrive(){
 if(!driveSdk)driveSdk=Promise.all([
   prepareDriveIdentity(),
   window.gapi?Promise.resolve():googleScript("https://apis.google.com/js/api.js")
 ]).then(()=>new Promise((resolve,reject)=>{
   const fail=()=>reject(Error("Google Driveのファイル選択画面を準備できませんでした。"));
   window.gapi.load("picker",{callback:resolve,onerror:fail,ontimeout:fail,timeout:10000});
 })).catch(error=>{driveSdk=null;throw error;});
 return driveSdk;
}
function pickDriveFile(config,token){
 return new Promise((resolve,reject)=>{
   const picker=window.google.picker;
   const view=new picker.DocsView(picker.ViewId.DOCS).setIncludeFolders(true)
     .setSelectFolderEnabled(false).setMimeTypes("text/csv,application/csv,application/vnd.ms-excel,text/plain,application/octet-stream");
   const ui=new picker.PickerBuilder().addView(view).setOAuthToken(token)
     .setDeveloperKey(config.key).setAppId(config.app).setOrigin(window.location.origin)
     .setCallback(event=>{
       const action=event[picker.Response.ACTION];
       if(action===picker.Action.CANCEL){ui.dispose();resolve(null);}
       if(action===picker.Action.PICKED){ui.dispose();resolve(event[picker.Response.DOCUMENTS]?.[0]??null);}
       if(action==="error"){ui.dispose();reject(Error("Google Driveの設定を確認してください。"));}
     }).build();
   ui.setVisible(true);
 });
}
function getDriveLinkDoc(value){
 let url;
 try{url=new URL(value.trim());}catch{}
 if(url?.origin!=="https://drive.google.com"||url.username||url.password)throw Error("drive.google.com のCSVファイルのリンクを貼り付けてください。");
 const id=url.pathname.match(/^\/file\/d\/([\w-]+)(?:\/(?:view|preview|edit))?\/?$/)?.[1]??(url.pathname==="/open"?url.searchParams.get("id"):null);
 if(!id||!/^[\w-]+$/.test(id))throw Error("フォルダのリンクではなく、CSVファイルのリンクを貼り付けてください。");
 return {id,resourceKey:url.searchParams.get("resourcekey"),fromLink:true};
}
async function readDriveCsv(doc,token){
 const id=doc.id;
 if(typeof id!=="string"||!/^[\w-]+$/.test(id))throw Error("Google Driveのファイルを選んでください。");
 const base="https://www.googleapis.com/drive/v3/files/"+encodeURIComponent(id);
 const headers={Authorization:"Bearer "+token};
 const key=doc.resourceKey;
 if(typeof key==="string"&&/^[\w-]+$/.test(key))headers["X-Goog-Drive-Resource-Keys"]=id+"/"+key;
 const options={headers,credentials:"omit",cache:"no-store",redirect:"error",signal:AbortSignal.timeout(25000)};
 const meta=await fetch(base+"?fields=name,size,capabilities(canDownload)&supportsAllDrives=true",options);
 if(!meta.ok)throw Error(doc.fromLink&&[403,404].includes(meta.status)?"このリンクのCSVはまだ栞に許可されていません。利用できるブラウザーの「Google Driveから選ぶ」で一度このCSVを選ぶか、ダウンロードして読み込んでください。":"このCSVへのアクセスを確認できませんでした。同じGoogleアカウントでログインしているかご確認ください。");
 const info=await meta.json();
 const name=info.name??doc.name;
 if(typeof name!=="string"||!/\.csv$/i.test(name))throw Error("Google Driveの .csv ファイルを指定してください。");
 if(info.capabilities?.canDownload===false)throw Error("このCSVはダウンロードが許可されていません。");
 if(!Number.isFinite(Number(info.size))||Number(info.size)>maxDbBytes)throw Error("10 MB以下のCSVを選んでください。");
 const data=await fetch(base+"?alt=media&supportsAllDrives=true",options);
 if(!data.ok)throw Error("CSVを取得できませんでした。もう一度ファイルを選んでください。");
 return new File([await data.blob()],name,{type:"text/csv"});
}
function bindDrive(opener){
 const status=el("driveStatus"), choose=el("driveChoose"), linkOpen=el("driveOpenLink"), details=el("driveSettings"), form=el("driveSetup");
 let config=readDriveConfig(), running=false, prepared=false, identityReady=false;
 const sync=()=>{choose.disabled=!config||!prepared||running;linkOpen.disabled=!config||!identityReady||running;};
 const showFields=()=>{
   el("driveClient").value=config?.client??"";
   el("driveKey").value=config?.key??"";
   el("driveApp").value=config?.app??"";
 };
 const prepare=async()=>{
   if(!config){status.textContent="未設定です。下の方法なら、設定なしで読み込めます。";sync();return;}
   status.textContent="Google Driveの選択画面を準備しています…";
   try{await prepareDriveIdentity();identityReady=true;sync();}
   catch(error){identityReady=false;prepared=false;status.textContent=error.message;sync();return;}
   try{await prepareDrive();prepared=true;status.textContent="読み込むCSVだけを取得します。Drive上のファイルは変更しません。";}
   catch{prepared=false;status.textContent="Driveの選択画面を開けません。許可済みCSVなら「CSVのリンクで開く」を使えます。";}
   sync();
 };
 showFields();sync();
 form.addEventListener("submit",event=>{
   event.preventDefault();
   if(running)return;
   const c={client:el("driveClient").value.trim(),key:el("driveKey").value.trim(),app:el("driveApp").value.trim()};
   if(!isDriveConfig(c)){status.textContent="クライアントID、APIキー、数字のプロジェクト番号をご確認ください。";return;}
   identityReady=prepared=false;config=c;
   try{localStorage.setItem(driveConfigKey,JSON.stringify(config));}
   catch{details.open=true;status.textContent="設定を保存できないブラウザーです。CSVをダウンロードして読み込んでください。";config=null;sync();return;}
   connect.hidden=false;details.open=false;sync();prepare();
 });
 el("driveClear").addEventListener("click",()=>{
   if(running)return;
   try{localStorage.removeItem(driveConfigKey);}catch{status.textContent="設定を解除できませんでした。";return;}
   config=null;connect.hidden=true;showFields();prepare();
 });
 const start=(linkDoc=null)=>{
   if(!config||(linkDoc?!identityReady:!prepared)||running||locked())return;
   const selectedConfig=config;
   running=true;sync();status.textContent="Googleの認証画面を開いています…";
   const finish=()=>{running=false;sync();};
   const authError=()=>{status.textContent="Googleに接続できませんでした。ログインやポップアップの許可を確認してください。";if(!opener.open)opener.showModal();finish();};
   try{
     const client=window.google.accounts.oauth2.initTokenClient({
       client_id:selectedConfig.client,scope:"https://www.googleapis.com/auth/drive.file",
       include_granted_scopes:false,
       callback:async response=>{
         if(response.error||!response.access_token){authError();return;}
         opener.close(); // Native dialog is above the Google Picker, so hide it first.
         try{
           const doc=linkDoc??await pickDriveFile(selectedConfig,response.access_token);
           if(!doc){status.textContent="ファイルの選択を取り消しました。";if(!opener.open)opener.showModal();return;}
           if(!canLeaveDb())return;
           await dbWork(async()=>{
             try{await openDb(await readDriveCsv(doc,response.access_token));}
             catch(error){
               status.textContent=error?.name==="TimeoutError"?"Google Driveの読み込みがタイムアウトしました。":(error?.message||"読み込めませんでした。");
               if(!opener.open)opener.showModal();
             }
           });
         }catch(error){status.textContent=error?.message||"選択画面を開けませんでした。";if(!opener.open)opener.showModal();}
         finally{finish();}
       },
       error_callback:authError
     });
     client.requestAccessToken();
   }catch{authError();}
 };
 choose.addEventListener("click",()=>start());
 el("driveLinkForm").addEventListener("submit",event=>{
   event.preventDefault();
   try{start(getDriveLinkDoc(el("driveLinkInput").value));}
   catch(error){status.textContent=error.message;}
 });
 const connect=el("driveConnect");
 connect.addEventListener("click",prepare);
 return ()=>{
   connect.hidden=!config;
   if(!config||!identityReady)status.textContent=config?"Driveを使う場合だけ接続してください。":"未設定です。端末のCSVはそのまま開けます。";
 };
}

return bindDrive;
}
