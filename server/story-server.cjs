const http=require('node:http'), fs=require('node:fs/promises'), path=require('node:path');
const root=path.resolve(__dirname,'../dist'), port=Number(process.env.STORY_PORT||8765);
const model=process.env.GEMINI_MODEL||'gemini-3.5-flash-lite';
const key=process.env.GEMINI_API_KEY||'';
const geminiUnderMaintenance=true;
const facts=Object.freeze({walk:'架空の町の川沿いを散歩して、小さな店の窓に青いリボンを見かけた。',rest:'雨の日。家でお茶を飲みながら、前の日に見つけた紙片を読み直した。',shop:'路地裏の古書店に立ち寄り、時計の絵が描かれた栞を見つけた。'});
const continuity='青い糸と、白紙の手紙の第一章第7話まで。古書店には匿名の人々がその日の一行を残す箱がある。あなたも「出かけなかった日が、いちばんの手がかりでした」と書いた。帰り道、いつも暗い時計屋に明かりがつき、ガラス戸に四つの結び目を見つけた。未回収の伏線は四つの結び目。';
const moodKeys=['mystery','romCom','lyrical','historical'];
const allowedModes=['mock','gemini'];
function validate(input) {
 if(!input || Object.keys(input).some(k=>!['event','moods','mode'].includes(k))||!Object.hasOwn(facts,input.event)||!allowedModes.includes(input.mode)||!input.moods||Object.keys(input.moods).length!==4||!moodKeys.every(k=>Number.isInteger(input.moods[k])&&input.moods[k]>=0&&input.moods[k]<=100)) throw Error('入力形式が正しくありません。架空の出来事を選んでください。');
 return {event:input.event,moods:Object.fromEntries(moodKeys.map(k=>[k,input.moods[k]])),mode:input.mode};
}
function promptFor(input) {return '日本語の連載小説を執筆する。すべて架空、主人公は「あなた」。健康を競わず、休息にも意味を持たせ、医療助言や実在個人・具体的な住所を含めない。これまでの話を書き換えない。未回収の伏線を一つ進め、余韻か小さな謎で次話を楽しみにさせる。今までの架空のあらすじ：'+continuity+'。今日の架空の原作：'+facts[input.event]+'。作風（0-100）：'+JSON.stringify(input.moods)+'。第8話のみ、本文は400～500文字、2～4段落。JSONのみ、形式は {"title":"短い題","paragraphs":["本文"],"continuity":"次回用の短いあらすじ・未回収伏線"}。';}
function checkDraft(raw) {
 if(!raw||typeof raw.title!=='string'||!raw.title.trim()||raw.title.length>60||!Array.isArray(raw.paragraphs)||raw.paragraphs.length<2||raw.paragraphs.length>4||!raw.paragraphs.every(p=>typeof p==='string'&&p.trim())||typeof raw.continuity!=='string'||!raw.continuity.trim()||raw.continuity.length>800) throw Error('物語の形式を確認できませんでした。');
 let length=raw.paragraphs.join('').length;
 if(length<350||length>700) throw Error('物語の長さが想定範囲外です。再試行してください。');
 return {title:raw.title,paragraphs:raw.paragraphs,continuity:raw.continuity};
}
function mockDraft(input) {
 const opening={walk:'河畔の店先に、昨日の時計屋で見たものとよく似た青いリボンが揺れていた。',rest:'雨の午後、あなたは湯気の立つ茶碗を机に置き、昨日の小さな紙片を開いた。',shop:'古書店の棚の下、時計の小さな絵が描かれた栞がひとつ落ちていた。'}[input.event];
 return checkDraft({title:'四つめの結び目の行方',paragraphs:[opening+' 手を伸ばしたとき、あなたは昨日のガラス戸にあった四つの結び目を思い出した。街にはもう、ごく普通の一日としてしか語られない出来事が、こんなにたくさん眠っている。ふと、紙の端に小さな丸が四つ並んでいるのに気がついた。最初の三つは黒く塗られ、最後のひとつだけが空白だった。','古書店で見た箱の底には、宛名のない手紙が並んでいた。そこに残されていた一行は、どれも大事件ではなかった。それでも、見知らぬ人がその日を大切に過ごしたことだけはわかる。あなたは空白の丸の横に、今日気づいたことを一行だけ、そっと書き添えた。書き終えると、時計屋で聞いたような、かすかな鐘の音がした。','あわてて立ち上がる必要はなかった。何かを探しに行く日も、静かに休む日も、物語の頁はめくられる。あなたは紙片を栞の間に挟んだ。そして最後の丸を見直したとき、そこにはさっきまでなかったはずの、ごく細い青い線が現れていた。明日は、この線の続きをたどってみよう。'],continuity:'四つの印の最後が空白。主人公の一行を記した後、空白に青い線が現れた。線の行き先は未解決。'});
}
async function generate(input) {
 if(input.mode==='mock')return {...mockDraft(input),provider:'mock'};
 if(!key)throw Error('Gemini APIキーがサーバーに設定されていません。');
 if(!/^gemini-[a-z0-9.-]+$/.test(model))throw Error('モデル設定を確認してください。');
 const resp=await fetch('https://generativelanguage.googleapis.com/v1beta/models/'+model+':generateContent',{method:'POST',headers:{'Content-Type':'application/json','x-goog-api-key':key},body:JSON.stringify({contents:[{parts:[{text:promptFor(input)}]}],generationConfig:{responseMimeType:'application/json',maxOutputTokens:2048}}),signal:AbortSignal.timeout(60000)});
 if(!resp.ok)throw Error('Gemini APIの応答エラー（HTTP '+resp.status+'）。設定と利用枠を確認してください。');
 const data=await resp.json(), text=data.candidates?.[0]?.content?.parts?.filter(p=>!p.thought).map(p=>p.text||'').join('');
 if(!text)throw Error('Geminiから本文が返りませんでした。');
 return {...checkDraft(JSON.parse(text)),provider:'gemini',model};
}
const mime={'.html':'text/html; charset=utf-8','.js':'application/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.svg':'image/svg+xml','.wav':'audio/wav','.png':'image/png'};
let liveBusy=false,lastLive=0;
function handler(req,res) {
 const json=(status,v)=>{res.writeHead(status,{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store','X-Content-Type-Options':'nosniff'});res.end(JSON.stringify(v));};
 const host=req.headers.host;
 if(host!=='127.0.0.1:'+port&&host!=='localhost:'+port){json(403,{error:'ローカル専用です。'});return;}
 const url=new URL(req.url,'http://'+host);
 if(req.method==='GET'&&url.pathname==='/api/story/status'){json(200,{geminiAvailable:!geminiUnderMaintenance&&!!key,geminiUnderMaintenance,model});return;}
 if(req.method==='POST'&&url.pathname==='/api/story/generate'){
  if(req.headers.origin!=='http://'+host||!req.headers['content-type']?.startsWith('application/json')){json(403,{error:'同一のローカル画面から実行してください。'});return;}
  let bytes=0, parts=[];
  req.on('data',d=>{bytes+=d.length;if(bytes<=4096)parts.push(d);});
  req.on('end',async()=>{
   if(bytes>4096){json(413,{error:'入力が大きすぎます。'});return;}
   let input;try{input=validate(JSON.parse(Buffer.concat(parts).toString('utf8')))}catch{json(400,{error:'架空の出来事と作風のみ選択してください。'});return;}
   if(input.mode==='gemini'&&geminiUnderMaintenance){json(503,{error:'Geminiでの物語生成は工事中です。'});return;}
   if(input.mode==='gemini'&&(liveBusy||Date.now()-lastLive<10000)){json(429,{error:'少し待ってから再試行してください。'});return;}
   if(input.mode==='gemini'){liveBusy=true;lastLive=Date.now();}
   try{json(200,await generate(input));}catch(e){json(502,{error:e instanceof SyntaxError?'生成結果を読み取れませんでした。':(e.message.startsWith('Gemini')||e.message.startsWith('物語')||e.message.startsWith('モデル')?e.message:'生成できませんでした。通信または設定を確認してください。')});}
   finally{if(input.mode==='gemini')liveBusy=false;}
  });return;
 }
 if(req.method!=='GET'&&req.method!=='HEAD'){json(405,{error:'未対応です。'});return;}
 let pathname;try{pathname=decodeURIComponent(url.pathname)}catch{json(400,{error:'不正なパス'});return;}
 const file=path.resolve(root,'.'+(pathname==='/'?'/index.html':pathname));
 if(!file.startsWith(root+path.sep)||!Object.hasOwn(mime,path.extname(file))){json(404,{error:'見つかりません。'});return;}
 fs.readFile(file).then(data=>{res.writeHead(200,{'Content-Type':mime[path.extname(file)],'X-Content-Type-Options':'nosniff','Cache-Control':'no-store'});res.end(req.method==='HEAD'?undefined:data)}).catch(()=>json(404,{error:'見つかりません。'}));
}
if(require.main===module)http.createServer(handler).listen(port,'127.0.0.1',()=>console.log('Tomorrow’s Bookmark: http://127.0.0.1:'+port+'/'));
module.exports={validate,promptFor,mockDraft,checkDraft};
