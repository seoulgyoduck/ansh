// 타자연습 화면
const $=id=>document.getElementById(id);
const COUNT={key:8,word:15,sent:5,long:0}; // 한 번에 치는 줄 수 (장문은 글 전체)
const NAME={key:"자리연습",word:"낱말연습",sent:"단문연습",long:"장문연습"};
const TIP={ko:"따라 치고 스페이스나 엔터",en:"따라 치면 바로 넘어가요",ja:"로마자나 가나로 치세요",
  flick:"밀어서 치기 · が는 か 다음 ゛゜小",jis:"자판을 그대로 누르면 가나가 나와요 · が는 か 다음에 ゛"};
let lang="ko",mode="word",list=[],idx=0,keys=0,miss=0,start=0,wrong=false,kana=false,timer=0,over=false,pad="",padWanted=false,strict=false,composing=false,step=0,sized=null;
const load=(k,d)=>{try{return localStorage.getItem(k)||d}catch(e){return d}};
const save=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
if(DATA[load("type-lang","")])lang=load("type-lang","");
if(NAME[load("type-mode","")])mode=load("type-mode","");
// 일본어는 로마자와 가나의 타수가 달라서 기록을 따로 둬요
const key=()=>"type-best-"+lang+"-"+mode+(steps()?"-"+step:"")+(pad?"-"+pad:kana?"-kana":"");
padWanted=load("type-kana","")==="1";
const item=()=>list[idx];
const fine=matchMedia("(pointer:fine)");
// 단계가 있는 연습: 자리연습은 글자 묶음, 장문연습은 글
const steps=()=>mode==="key"?KEYS[lang].map(k=>k[0]):mode==="long"?LONG[lang].map(l=>l.title):null;
const wide=matchMedia("(min-width:700px) and (min-height:560px) and (pointer:fine)");
const speed=live=>{const m=(performance.now()-start)/60000;return start&&m>.01?Math.round((keys+live)/m):0};
const accuracy=live=>{const n=keys+live;return n+miss?Math.round(n/(n+miss)*100):100};

function shuffle(a){a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a}
const GROUP=["ㄱㅋㄲ","ㄴㄹ","ㄷㅌㄸ","ㅂㅍㅃ","ㅅㅎㅆ","ㅇㅁ","ㅈㅊㅉ"],near=(a,b)=>a===b||GROUP.some(g=>g.includes(a)&&g.includes(b));
function keyLine(set){let t="";while(t.length<6){const c=set[Math.random()*set.length|0];if(!t||!near(c,t.slice(-1)))t+=c}return {text:t}}
function begin(focus){
  const st=steps();
  step=st?Math.min(+load("type-step-"+lang+"-"+mode,0)||0,st.length-1):0;
  list=mode==="key"?Array.from({length:COUNT.key},()=>keyLine(KEYS[lang][step][1])):mode==="long"?LONG[lang][step].items:shuffle(DATA[lang][mode]).slice(0,COUNT[mode]);
  $("steps").hidden=!st;
  $("steps").replaceChildren(...(st||[]).map((n,i)=>{const b=document.createElement("button");b.textContent=n;b.className=i===step?"on":"";b.onclick=()=>{pick(i);begin(true)};return b}));
  idx=keys=miss=start=0;wrong=over=false;
  pad=lang==="ja"&&padWanted?(wide.matches?"jis":"flick"):"";
  save("type-lang",lang);save("type-mode",mode);
  document.querySelectorAll("[data-lang]").forEach(b=>b.classList.toggle("on",b.dataset.lang===lang));
  document.querySelectorAll("[data-mode]").forEach(b=>b.classList.toggle("on",b.dataset.mode===mode));
  $("play").className=mode;$("play").hidden=$("form").hidden=$("stat").hidden=$("bar").hidden=$("kb").hidden=false;$("end").hidden=true;
  document.querySelector("main").className=pad;view();
  $("kanaBtn").hidden=lang!=="ja";$("kanaBtn").classList.toggle("on",!!pad);$("pad").hidden=pad!=="flick";
  $("in").readOnly=!!pad; // 사이트의 가나 키보드를 쓸 때는 휴대폰 키보드가 안 올라오게
  $("in").placeholder=TIP[pad||lang];$("in").lang=$("text").lang=lang;
  clearInterval(timer);timer=setInterval(()=>{if(start)stat()},500);
  strict=composing=false;
  $("in").value="";sized=null;board();show();
  if(focus)$("in").focus({preventScroll:true});
}
const pick=i=>save("type-step-"+lang+"-"+mode,i);
function stat(r){
  const live=(r||now()).hit;
  $("num").textContent=idx+1+"/"+list.length;
  $("spd").textContent=speed(live);$("acc").textContent=accuracy(live);
  $("best").textContent=load(key(),"-");
  $("bar").firstChild.style.width=100*idx/list.length+"%";
}
const target=()=>item().text.replace(/\s/g,"").replace(/[ァ-ヶ]/g,c=>String.fromCharCode(c.charCodeAt(0)-96));
function now(){
  const v=$("in").value.trimEnd(),r=Typing.match(lang,v,item());
  if(!pad){
    // (한국어는 천지인 자판이 있는 휴대폰에서만) 글자를 만드는 중이면 아직 틀렸다고 하지 않기. 스페이스·엔터·확정을 누르면 제대로 확인
    const wait=!r.ok&&!strict&&!/\s$/.test($("in").value)&&(r.soft&&(lang!=="ko"||!fine.matches)||composing&&r.kanji);
    return wait?{...r,ok:true,wait}:r;
  }
  const t=target(),wait=!r.ok&&v.length===r.pos+1&&Kana.waiting(pad,v[r.pos],t[r.pos]);
  return {...r,ok:r.ok||wait,wait,roman:false,hit:Kana.strokes(pad,t.slice(0,r.pos))};
}
// 화면 글자(띄어쓰기 포함)에서 몇 글자까지 쳤는지 표시
function show(){
  const it=item(),r=now(),chars=[...it.text];let n=0;
  $("text").replaceChildren(...chars.map(c=>{
    const s=document.createElement("span"),i=lang==="ja"&&c===" "?-1:n++;
    s.textContent=c;
    if(i>=0)s.className=i<r.pos?"ok":i===r.pos?(r.ok?"now":"bad"):"";
    return s;
  }));
  $("kanji").textContent=it.kanji||"";$("mean").textContent=it.mean||"";
  $("kanji").hidden=!it.kanji;$("mean").hidden=!it.mean;
  $("roma").hidden=lang!=="ja"||!!pad;
  if(lang==="ja"){
    const b=document.createElement("b");b.textContent=r.roman&&r.ok?$("in").value.replace(/\s/g,""):"";
    $("roma").replaceChildren(b,r.next);
  }
const long=mode==="long",next=list.slice(idx+1,long?idx+3:idx+2);
  $("before").hidden=!long||!idx;$("before").textContent=long&&idx?list[idx-1].text:"";
  $("after").hidden=mode==="key"||!next.length||mode==="sent"&&!wide.matches;
  $("after").replaceChildren(...next.map(x=>{const d=document.createElement("div");d.textContent=(long?"":"다음: ")+x.text;return d}));
  if(sized!==it){sized=it;size()}
  $("in").classList.toggle("bad",!r.ok);
  light(r);stat(r);
  return r;
}
// 글자를 칸에 들어가는 가장 큰 크기로
function size(){
  if($("play").hidden)return;
  const c=$("card"),p=getComputedStyle(c),w=c.clientWidth-2*parseFloat(p.paddingLeft),h=c.clientHeight-2*parseFloat(p.paddingTop),f=$("fit"),t=$("text");
  const max=Math.min(w/(mode==="word"?2.5:mode==="key"?8.2:mode==="long"?13:10),mode==="long"?52:mode==="sent"?72:150),good=Math.min(max,wide.matches?40:24);
  // 글자가 너무 작아지면 앞뒤 줄, 뜻 순서로 빼기
  for(const cut of ["","c1","c2","c3"]){
    let z=max;f.className=cut;
    do f.style.fontSize=z+"px";while((f.offsetHeight>h||t.scrollWidth>t.clientWidth+1)&&(z*=.95)>14);
    if(z>=good)break;
  }
}
// 휴대폰 키보드가 올라오면 남은 화면에 맞추기
function view(){
  const v=window.visualViewport;
  if(v&&Math.abs(v.scale-1)<.01){const d=document.documentElement.style;d.setProperty("--h",v.height+"px");d.setProperty("--t",v.offsetTop+"px");
    const c=document.querySelector("main").classList;c.toggle("low",v.height<345);c.toggle("tiny",v.height<270)}
  size();
}
if(window.visualViewport)for(const e of ["resize","scroll"])visualViewport.addEventListener(e,view);
addEventListener("resize",view);
function check(final){
  if(over)return;
  const v=$("in").value,r=now();
  if(!v.trim())return;
  if(!start){start=performance.now();kana=lang==="ja"&&!r.roman}
  if(r.done&&final){
    if(lang==="ja"&&!r.roman)kana=true;
    keys+=r.hit;wrong=strict=false;$("in").value="";
    if(++idx===list.length)finish();else show();
  }
}
$("in").addEventListener("input",e=>{
  if(over)return;
  strict=false;composing=e.isComposing;
  const v=$("in").value,r=show();
  // 일본어 키보드는 글자를 바꿔 가며 입력하니 로마자일 때만 오타를 세요
  const bad=!r.ok&&(lang!=="ja"||r.roman);
  if(bad&&!wrong&&!/^delete/.test(e.inputType||""))miss++;
  wrong=bad;
  check(!e.isComposing&&(lang!=="ko"||/\s$/.test(v)));
});
$("in").addEventListener("compositionend",()=>{
  composing=false;
  setTimeout(()=>{if(over||composing)return;if(lang==="ja"){strict=true;show()}check(lang!=="ko"||/\s$/.test($("in").value))});
});
$("in").addEventListener("paste",e=>e.preventDefault());
$("form").onsubmit=e=>{
  e.preventDefault();if(over||!$("in").value.trim())return;
  strict=true;const r=show();
  if(!r.ok&&!wrong&&(lang!=="ja"||r.roman)){miss++;wrong=true;stat()}
  check(true);
};
function finish(){
  over=true;clearInterval(timer);
  const s=speed(0),a=accuracy(0),sec=Math.round((performance.now()-start)/1000),old=+load(key(),0);
  if(s>old)save(key(),s);
  idx=list.length-1;$("best").textContent=Math.max(s,old);$("spd").textContent=s;$("acc").textContent=a;
  const u=document.createElement("small");u.textContent=" 타/분";
  $("etitle").textContent=document.querySelector("[data-lang].on").textContent+" "+NAME[mode]+(steps()?" · "+steps()[step]:"")+" 끝!";
  $("big").replaceChildren(String(s),u);
  $("edetail").textContent=`정확도 ${a}% · 오타 ${miss}번 · ${sec}초`;
  $("ebest").textContent=s>old?(old?`🎉 최고 기록! (전에는 ${old})`:"🎉 첫 기록이에요!"):`최고 기록 ${old}`;
  $("play").hidden=$("form").hidden=$("pad").hidden=$("stat").hidden=$("bar").hidden=$("kb").hidden=true;$("end").hidden=false;light(null);
  const more=steps()&&step+1<steps().length;$("next").hidden=!more;$("next").textContent=mode==="long"?"다음 글":"다음 단계";
  setTimeout(()=>{if(over)$(more?"next":"again").focus()},700); // 마지막에 누른 엔터로 바로 다시 시작되지 않게
}
$("card").onclick=()=>$("in").focus({preventScroll:true});
$("again").onclick=()=>begin(true);
$("next").onclick=()=>{pick(step+1);begin(true)};
document.querySelectorAll("[data-lang]").forEach(b=>b.onclick=()=>{lang=b.dataset.lang;kana=false;begin(true)});
document.querySelectorAll("[data-mode]").forEach(b=>b.onclick=()=>{mode=b.dataset.mode;begin(true)});

// 사이트 안의 가나 키보드
$("kanaBtn").onclick=()=>{padWanted=!padWanted;save("type-kana",padWanted?"1":"");kana=false;begin(true)};
function press(k){
  if(over||!pad)return;
  const old=$("in").value,v=Kana.put(old,k);
  if(v===old)return;
  $("in").value=v;
  const r=show();
  if(!r.ok&&!wrong&&k!=="back"&&k!=="clear")miss++;
  wrong=!r.ok;check(true);
}
addEventListener("keydown",e=>{
  if(!pad||over||e.ctrlKey||e.metaKey||e.altKey)return;
  if(e.code==="Backspace"){e.preventDefault();return press("back")}
  const k=Kana.JIS[e.code];if(!k)return;
  e.preventDefault();
  if(!e.repeat)press(e.shiftKey&&k[1]||k[0]);
});
Kana.FLICK.forEach((g,n)=>{
  const b=document.createElement("button"),face=document.createElement("b");
  b.type="button";b.dataset.k=g;b.tabIndex=-1;face.textContent=g==="mod"?"゛゜小":g[0];face.style.fontWeight="400";
  b.append(face);
  if(g!=="mod")for(let i=1;i<5;i++){const s=document.createElement("i");s.textContent=(g[i]||"").trim();b.append(s)}
  let x,y,dir=0,down=false;
  const pick=d=>(g[d]||" ").trim()?d:0,reset=()=>{down=false;b.classList.remove("press");face.textContent=g==="mod"?"゛゜小":g[0]};
  b.onpointerdown=e=>{e.preventDefault();down=true;x=e.clientX;y=e.clientY;dir=0;b.setPointerCapture(e.pointerId);b.classList.add("press")};
  b.onpointermove=e=>{
    if(!down||g==="mod")return;
    const dx=e.clientX-x,dy=e.clientY-y;
    dir=Math.hypot(dx,dy)<18?0:pick(Math.abs(dx)>Math.abs(dy)?(dx<0?1:3):(dy<0?2:4));
    face.textContent=g[dir];
  };
  b.onpointerup=()=>{if(!down)return;const d=dir;reset();press(g==="mod"?"mod":g[d])};
  b.onpointercancel=reset;
  $("pad").append(b);
  if(n===2||n===8){const s=document.createElement("button");s.type="button";s.className="side";s.tabIndex=-1;s.dataset.k=n===2?"back":"clear";s.textContent=n===2?"⌫":"전부 지우기";s.style.gridRow=n===2?"1 / 3":"3 / 5";s.onpointerdown=e=>{e.preventDefault();press(s.dataset.k)};$("pad").append(s)}
});

// 컴퓨터 화면에서만 보이는 자판: 다음에 누를 키를 알려 줘요
const Q=["1234567890-","qwertyuiop","asdfghjkl;'","zxcvbnm,./"];
const KO={};[..."qwertyuiopasdfghjklzxcvbnm"].forEach((k,i)=>KO[k]=[..."ㅂㅈㄷㄱㅅㅛㅕㅑㅐㅔㅁㄴㅇㄹㅎㅗㅓㅏㅣㅋㅌㅊㅍㅠㅜㅡ"][i]);
// 손가락마다 다른 색 (왼손 새끼 → 오른손 새끼)
const FINGER=["#e57373","#f0a04b","#d9b92e","#4caf78","#3da5c4","#5c7cfa","#a06be0","#e06ba8"],HAND=[0,1,2,3,3,4,4,5,6,7];
const SHIFT={"ㅃ":"q","ㅉ":"w","ㄸ":"e","ㄲ":"r","ㅆ":"t","ㅒ":"o","ㅖ":"p","?":"/","!":"1"};
function board(){
  $("kb").className=pad==="jis"?"jis":"";
  const k=(c,t,w)=>{const s=document.createElement("span");s.dataset.k=c;s.textContent=t;if(w)s.className=w;if(/^(f|j|KeyF|KeyJ)$/.test(c))s.className="bump";return s};
  const paint=(d,n)=>[...d.children].filter(s=>!/wide|space/.test(s.className)).forEach((s,i)=>s.style.setProperty("--f",FINGER[HAND[Math.max(0,Math.min(9,i-n))]]));
  if(pad==="jis"){
    $("kb").replaceChildren(...Kana.ROWS.map((r,i)=>{const d=document.createElement("div");
      d.append(...r.map(([code,a,b])=>{const s=k(code,a);if(b){const m=document.createElement("small");m.textContent=b;s.append(m)}s.onclick=e=>press(e.shiftKey&&b||e.target!==s&&b||a);return s}));
      if(i===3){d.prepend(k("shift","Shift","wide"));d.append(k("back","⌫ 지우기","wide"));d.lastChild.onclick=()=>press("back")}paint(d,i?0:1);return d}));
    return;
  }
  $("kb").replaceChildren(...Q.map((r,i)=>{const d=document.createElement("div");
    d.append(...[...r].map(c=>k(c,lang==="ko"&&KO[c]||c)));if(i===3){d.prepend(k("shift","Shift","wide"));d.append(k("shift","Shift","wide"))}paint(d,0);return d}));
  const d=document.createElement("div");d.append(k(" ","스페이스","space"));$("kb").append(d);
}
function light(r){
  if(pad){
    const h=!r||r.done?null:r.ok?Kana.hint(pad,target()[r.pos],r.wait?$("in").value.slice(-1):""):{key:"back"};
    document.querySelectorAll(pad==="jis"?"#kb span":"#pad button").forEach(s=>s.classList.toggle("hit",!!h&&(s.dataset.k===h.key||!!h.shift&&s.dataset.k==="shift")));
    if(pad==="flick")document.querySelectorAll("#pad button").forEach(s=>{const on=!!h&&s.dataset.k===h.key&&h.dir>0;s.classList.toggle("side-hint",on);s.querySelectorAll("i").forEach((t,i)=>t.classList.toggle("go",on&&i+1===h.dir))});
    return;
  }
  let c=r?(r.ok?r.next[0]:""):"",up=false;
  if(r&&r.done&&lang==="ko")c=" ";
  if(c&&SHIFT[c]){c=SHIFT[c];up=true}
  else if(/[A-Z]/.test(c||"")){c=c.toLowerCase();up=true}
  else if(lang==="ko")c=Object.keys(KO).find(k=>KO[k]===c)||c;
  document.querySelectorAll("#kb span").forEach(s=>s.classList.toggle("hit",!!c&&(s.dataset.k===c||up&&s.dataset.k==="shift")));
}
begin(fine.matches);
