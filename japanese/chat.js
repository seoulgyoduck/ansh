// AI 일본어 대화: AI 회사들이 Hugging Face에 공개한 공식 데모 서버를 위에서부터 차례로 불러요 (키·가입 없음).
// 서버가 바뀌거나 멈추면 SERVERS만 고치면 돼요.
const Chat=(()=>{
const SYS=`あなたは「ゆき」という明るい日本人の友だちです。相手は日本語を勉強し始めたばかりの韓国人です。
相手の話に合わせて、やさしくて短い自然な日本語（1〜2文）で返事をして、最後に簡単な質問を一つしてください。相手が韓国語で書いても日本語で返事をします。相手がまだ話していないことを決めつけないでください。
考えすぎず、すぐに次の3行だけを出力してください。
JA: 日本語の返事（普通の漢字かな交じり）
KANA: 同じ返事の読み方。漢字を使わず、ひらがなとカタカナだけ（カタカナの言葉はカタカナのまま）。助詞は前の言葉につけて、文節ごとにスペース（例: わたしも でんしゃが すきです。）。明日は「あした」のように、ふだんの話し言葉の読み方
KO: 그 답장의 자연스러운 한국어 뜻 (한글만)
JA、KANA、KO の3行は必ず全部書く。行の初めの「JA:」「KANA:」「KO:」も必ず書く。ほかの文章は書かない。`;
// wait: 순서를 기다리는 시간, work: 대답을 만드는 시간 (밀리초)
const SERVERS=[
  {name:"Qwen3.5-Omni-Plus",host:"qwen-qwen3-5-omni-offline-demo",api:"chat_predict",wait:15000,work:25000,
    data:(h,t)=>[t,null,null,null,h,SYS,0.7,0.8,20],read:d=>d[4][d[4].length-1].content},
  {name:"Step 3.7 Flash",host:"stepfun-ai-step-3-7-flash-dev",api:"chat_with_step",wait:15000,work:30000,
    data:(h,t)=>[JSON.stringify([{role:"system",content:SYS},...h,{role:"user",content:t}]),"low",2048,0.6],read:d=>JSON.parse(d[0]).content},
  {name:"Command A+",host:"coherelabs-command-a-plus-05-2026",api:"respond",wait:60000,work:60000,
    data:(h,t)=>[{text:SYS+"\n\n# これまでの会話\n"+(h.map(m=>(m.role==="user"?"相手: ":"ゆき: ")+m.content).join("\n")||"（なし）")+"\n\n# 相手の新しいメッセージ\n"+t+"\n\nこのメッセージに、上の3行の形式で返事をしてください。",files:[]},null],read:d=>d[0]}
];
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
      let a;try{a=m.success&&s.read(m.output.data)}catch(x){}
      typeof a==="string"?end(ok,a):end(no,Error("server"));
    };
  });
}
// 조사·어미가 따로 떨어져 오면 앞말에 붙이기
const join=t=>t.replace(/[\s　]+(?=(は|が|を|に|で|と|も|へ|の|か|ね|よ|から|まで|です|ます|でした|ました|ですか|ますか)([\s　]|[、。？！?!]|$)|[、。？！?!])/g,"").replace(/^こん にち/,"こんにち").replace(/^こん ばん/,"こんばん").replace(/([。？！?!])(?=[ぁ-んァ-ヶ])/g,"$1 ");
function parse(raw){
  const o={},left=[];
  for(const l of raw.split("</think>").pop().split("\n")){
    const t=l.replace(/\*\*/g,"").trim(),m=t.match(/^(JA|KANA|KO)\s*[:：]\s*(.+)/);
    if(m)o[m[1]]=o[m[1]]||m[2];else if(t)left.push(t);
  }
  // 이름표 없이 줄만 온 답: 한글 줄은 뜻, 두 번째 가나 줄은 읽는 법
  for(const t of left){
    if(/[가-힣]/.test(t))o.KO=o.KO||t;
    else if(!/[ぁ-んァ-ヶ]/.test(t))continue;
    else if(!o.JA)o.JA=t;
    else o.KANA=o.KANA||t;
  }
  if(!o.JA||!/[ぁ-んァ-ヶ]/.test(o.JA)||/[가-힣]/.test(o.JA))throw Error("format");
  const kana=[o.KANA,o.JA].find(t=>t&&!/[一-龯々]/.test(t));
  return {ja:o.JA,kana:kana?join(kana):"",ko:/[가-힣]/.test(o.KO||"")?o.KO:""};
}
async function ask(history,text,onQueue){
  let part; // 읽는 법이나 뜻이 빠진 답. 다음 서버도 안 되면 이거라도 보여 줘요
  for(const s of SERVERS.slice(0,2)){
    try{const a=parse(await call(s,s.data(history,text),onQueue));if(a.kana&&a.ko)return a;part=part||a}
    catch(e){console.warn(s.name,e.message)}
  }
  return part||parse(await call(SERVERS[2],SERVERS[2].data(history,text),onQueue));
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
