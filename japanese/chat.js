// AI 일본어 대화: Hugging Face에 공개된 Cohere 공식 데모 서버를 불러요 (키·가입 없음).
// 서버가 바뀌거나 멈추면 MAIN과 SPARE만 고치면 돼요.
const Chat=(()=>{
const SYS=`あなたは「ゆき」という明るい日本人の友だちです。相手は日本語を勉強し始めたばかりの韓国人です。
相手の話に合わせて、やさしくて短い自然な日本語（1〜2文）で返事をして、最後に簡単な質問を一つしてください。相手が韓国語で書いても日本語で返事をします。相手がまだ話していないことを決めつけないでください。
考えすぎず、すぐに次の3行だけを出力してください。
JA: 日本語の返事（普通の漢字かな交じり）
KANA: 同じ返事の読み方。漢字を使わず、ひらがなとカタカナだけ。助詞は前の言葉につけて、文節ごとにスペース（例: わたしも でんしゃが すきです。）。明日は「あした」のように、ふだんの話し言葉の読み方
KO: 그 답장의 자연스러운 한국어 뜻 (한글만)
JA、KANA、KO の3行は必ず全部書く。ほかの文章は書かない。`;
const full=(h,t)=>SYS+"\n\n# これまでの会話\n"+(h||"（なし）")+"\n\n# 相手の新しいメッセージ\n"+t+"\n\nこのメッセージに、上の3行の形式で返事をしてください。";
// wait: 순서를 기다리는 시간, work: 대답을 만드는 시간 (밀리초)
const MAIN={host:"coherelabs-command-a-plus-05-2026",api:"respond",wait:25000,work:50000};
const SPARE={host:"coherelabs-tiny-aya",api:"generate",wait:15000,work:15000}; // 똑똑하진 않지만 아주 빨라요
const wait=(ms,ctl)=>setTimeout(()=>ctl.abort(),ms);
async function call(s,data,onQueue){
  const base=`https://${s.host}.hf.space`,ctl=new AbortController(),timer=wait(20000,ctl);
  let fn,url;
  try{
    const c=await(await fetch(base+"/config",{signal:ctl.signal})).json();
    fn=c.dependencies.find(d=>d.api_name===s.api).id;url=base+(c.api_prefix||"");
    const session=Math.random().toString(36).slice(2,12);
    const r=await fetch(url+"/queue/join",{method:"POST",signal:ctl.signal,headers:{"Content-Type":"application/json"},body:JSON.stringify({data,fn_index:fn,session_hash:session,event_data:null,trigger_id:null})});
    if(!r.ok)throw Error("join "+r.status);
    url+="/queue/data?session_hash="+session;
  }finally{clearTimeout(timer)}
  return new Promise((ok,no)=>{
    const es=new EventSource(url),end=(f,v)=>{clearTimeout(t);es.close();f(v)};
    let t=setTimeout(()=>end(no,Error("busy")),s.wait);
    es.onerror=()=>end(no,Error("connection"));
    es.onmessage=e=>{
      const m=JSON.parse(e.data);
      if(m.msg==="estimation")onQueue(m.rank||0);
      if(m.msg==="process_starts"){clearTimeout(t);t=setTimeout(()=>end(no,Error("timeout")),s.work)}
      if(m.msg!=="process_completed")return;
      const a=m.success&&m.output&&m.output.data&&m.output.data[0];
      typeof a==="string"?end(ok,a):end(no,Error("server"));
    };
  });
}
// 조사·어미가 따로 떨어져 오면 앞말에 붙이기
const join=t=>t.replace(/[\s　]+(?=(は|が|を|に|で|と|も|へ|の|か|ね|よ|から|まで|です|ます|でした|ました|ですか|ますか)([\s　]|[、。？！?!]|$)|[、。？！?!])/g,"").replace(/([。？！?!])(?=[ぁ-んァ-ヶ])/g,"$1 ");
function parse(raw){
  const o={};
  for(const l of raw.split("</think>").pop().split("\n")){const m=l.match(/^[\s*]*(JA|KANA|KO)[\s*]*[:：]\s*(.+)/);if(m&&!o[m[1]])o[m[1]]=m[2].replace(/\*\*/g,"").trim()}
  if(!o.JA||!/[ぁ-んァ-ヶ]/.test(o.JA))throw Error("format: "+raw.split("</think>").pop().slice(0,120));
  return {ja:o.JA,kana:o.KANA&&!/[一-龯]/.test(o.KANA)?join(o.KANA):"",ko:/[가-힣]/.test(o.KO||"")?o.KO:""};
}
const noKanji=t=>/[一-龯A-Za-z]/.test(t)?"":t;
async function spare(history,text){
  const talk=`あなたは「ゆき」という明るい日本人の友だちです。漢字を使わず、ひらがなとカタカナだけで、やさしい日本語で1〜2文だけ返事をして、最後に簡単な質問を一つしてください。${history?"\n\nこれまでの会話:\n"+history:""}`;
  const ja=(await call(SPARE,[text,null,talk,0.3,150],()=>{})).trim().replace(/^ゆき[:：]\s*/,"");
  if(!/[ぁ-んァ-ヶ]/.test(ja)||ja.length>200)throw Error("format");
  let ko="";
  try{ko=(await call(SPARE,[ja,null,"Translate the Japanese message into natural Korean. Output only the Korean translation.",0.1,200],()=>{})).trim()}catch(e){}
  return {ja,kana:noKanji(ja),ko:/[가-힣]/.test(ko)?ko:"",spare:true};
}
async function ask(history,text,onQueue){
  try{return parse(await call(MAIN,[{text:full(history,text),files:[]},null],onQueue))}
  catch(e){console.warn(e.message);return spare(history,text)}
}
// 가나 → 한글 발음 (이 사이트의 단어·문장 표기와 같은 방식: 긴소리는 -)
const K={};
"あ아い이う우え에お오か카き키く쿠け케こ코さ사し시す스せ세そ소た타ち치つ츠て테と토な나に니ぬ누ね네の노は하ひ히ふ후へ헤ほ호ま마み미む무め메も모や야ゆ유よ요ら라り리る루れ레ろ로わ와を오が가ぎ기ぐ구げ게ご고ざ자じ지ず즈ぜ제ぞ조だ다ぢ지づ즈で데ど도ば바び비ぶ부べ베ぼ보ぱ파ぴ피ぷ푸ぺ페ぽ포ゔ부ぁ아ぃ이ぅ우ぇ에ぉ오ゎ와".replace(/(.)(.)/gu,(_,a,b)=>K[a]=b);
"きゃ캬きゅ큐きょ쿄しゃ샤しゅ슈しょ쇼ちゃ차ちゅ추ちょ초にゃ냐にゅ뉴にょ뇨ひゃ햐ひゅ휴ひょ효みゃ먀みゅ뮤みょ묘りゃ랴りゅ류りょ료ぎゃ갸ぎゅ규ぎょ교じゃ자じゅ주じょ조びゃ뱌びゅ뷰びょ뵤ぴゃ퍄ぴゅ퓨ぴょ표ふぁ파ふぃ피ふぇ페ふぉ포てぃ티でぃ디しぇ셰じぇ제ちぇ체うぃ위うぇ웨うぉ워とぅ투どぅ두".replace(/(..)(.)/gu,(_,a,b)=>K[a]=b);
const O="おこそとのほもよろをごぞどぼぽょ",U="うくすつぬふむゆるぐずづぶぷゅ",EE="えけせねめれげぜべぺ";
function hangul(t){
  return t.split(/([\s　]+)/).map(w=>{
    let s=[...w].map(c=>/[ァ-ヴ]/.test(c)?String.fromCharCode(c.charCodeAt(0)-96):c).join("");
    s=s.replace(/^(こんにち|こんばん)は/,"$1わ").replace(/(.)は(?=[^ぁ-ん]*$)/,"$1わ").replace(/([でに])は(?=(あり|な[いくか]))/,"$1わ").replace(/(.)へ(?=[^ぁ-ん]*$)/,"$1え");
    s=s.replace(/しんかんせん/g,"しん\u200bかん\u200bせん\u200b");
    let r="";const tail=n=>{const c=r.charCodeAt(r.length-1);if(c>=0xac00&&c<=0xd7a3&&(c-0xac00)%28===0){r=r.slice(0,-1)+String.fromCharCode(c+n);return true}return false};
    for(let i=0;i<s.length;i++){
      const c=s[i],p=s[i-1]||"",n=s[i+1]||"";
      if(c==="っ"){tail(/[ぱぴぷぺぽ]/.test(n)?17:/[かきくけこ]/.test(n)?1:19);continue}
      if(c==="ん"){if(!tail(n==="\u200b"?4:/[ばびぶべぼぱぴぷぺぽまみむめも]/.test(n)?16:(!/[ぁ-ん]/.test(n)&&/[せはば]/.test(p))||/[かきくけこがぎぐげごわあいうえおはひふへほや]/.test(n)?21:4))r+="응";continue}
      if(c==="\u200b")continue;
      if(c==="ー"||(c==="う"&&(O+U).includes(p)&&p)||(c==="い"&&p&&EE.includes(p))||(c==="い"&&p==="い")){r+="-";continue}
      if(K[c+n]){r+=K[c+n];i++;continue}
      r+=K[c]||({"。":".","、":",","？":"?","！":"!"})[c]||c;
    }
    return r;
  }).join("").replace(/　/g," ");
}
return {ask,hangul};
})();
