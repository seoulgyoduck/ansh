// 타자연습 엔진: 글자를 '누르는 키' 순서로 풀어서 비교해요.
const Typing=(()=>{
// ── 한글: 음절 → 두벌식 자판에서 누르는 자모
const CHO=[..."ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ"];
const JUNG="ㅏ ㅐ ㅑ ㅒ ㅓ ㅔ ㅕ ㅖ ㅗ ㅗㅏ ㅗㅐ ㅗㅣ ㅛ ㅜ ㅜㅓ ㅜㅔ ㅜㅣ ㅠ ㅡ ㅡㅣ ㅣ".split(" ");
const JONG=["",..."ㄱ ㄲ ㄱㅅ ㄴ ㄴㅈ ㄴㅎ ㄷ ㄹ ㄹㄱ ㄹㅁ ㄹㅂ ㄹㅅ ㄹㅌ ㄹㅍ ㄹㅎ ㅁ ㅂ ㅂㅅ ㅅ ㅆ ㅇ ㅈ ㅊ ㅋ ㅌ ㅍ ㅎ".split(" ")];
const PAIR={"ㅘ":"ㅗㅏ","ㅙ":"ㅗㅐ","ㅚ":"ㅗㅣ","ㅝ":"ㅜㅓ","ㅞ":"ㅜㅔ","ㅟ":"ㅜㅣ","ㅢ":"ㅡㅣ","ㄳ":"ㄱㅅ","ㄵ":"ㄴㅈ","ㄶ":"ㄴㅎ","ㄺ":"ㄹㄱ","ㄻ":"ㄹㅁ","ㄼ":"ㄹㅂ","ㄽ":"ㄹㅅ","ㄾ":"ㄹㅌ","ㄿ":"ㄹㅍ","ㅀ":"ㄹㅎ","ㅄ":"ㅂㅅ"};
function jamo(c){
  const n=c.charCodeAt(0)-0xac00;
  return n<0||n>11171?PAIR[c]||c:CHO[n/588|0]+JUNG[(n%588)/28|0]+JONG[n%28];
}
// 아이폰이 바꾸는 둥근 따옴표·전각 문자를 보통 문자로
// (ㄱ·ㅏ 같은 낱자는 NFKC로 바꾸면 다른 문자가 되어 버리니 한글은 그대로 둬요)
const clean=t=>t.replace(/[^\u3130-\u318f\uac00-\ud7a3]+/g,x=>x.normalize("NFKC")).replace(/[‘’]/g,"'").replace(/[“”]/g,'"').replace(/…/g,"...");

// 천지인 자판: ㄱ→ㅋ→ㄲ 처럼 바뀌거나, 모음을 ㅣㆍㅡ로 만드는 중이면 아직 오타가 아님
const TURN=["ㄱㅋㄲ","ㄴㄹ","ㄷㅌㄸ","ㅂㅍㅃ","ㅅㅎㅆ","ㅇㅁ","ㅈㅊㅉ"],VOWEL=/^[ㅏ-ㅣㆍ\u119e\u11a2]$/;
const making=(rest,want)=>!!want&&(VOWEL.test(want)&&rest.every(c=>VOWEL.test(c))||rest.length===1&&TURN.some(g=>g.includes(rest[0])&&g.includes(want)));
// 결과: soft 틀렸지만 글자를 만드는 중일 수 있음,
//       ok 지금까지 맞음, done 끝까지 맞음, pos 다 친 글자 수, hit 맞은 키 수, next 다음에 누를 키
function plain(typed,target,split){
  const want=[],at=[];
  [...target].forEach((c,i)=>{for(const k of split(c)){want.push(k);at.push(i)}});
  const got=[...typed].flatMap(c=>[...split(c)]);
  let h=0;while(h<got.length&&got[h]===want[h])h++;
  return {ok:h===got.length,done:h===want.length&&got.length===h,pos:h<want.length?at[h]:[...target].length,hit:h,keys:got.length,next:want[h]||"",soft:split===jamo&&h<got.length&&making(got.slice(h),want[h])};
}

// ── 일본어: 가나로 쳐도, 로마자로 쳐도 됨
const R={};
const put=s=>s.trim().split(/\s+/).forEach(x=>{const [k,v]=x.split("=");R[k]=v.split(",")});
put(`あ=a い=i,yi う=u,wu え=e お=o か=ka,ca き=ki く=ku,cu,qu け=ke こ=ko,co さ=sa し=shi,si,ci す=su せ=se,ce そ=so
た=ta ち=chi,ti つ=tsu,tu て=te と=to な=na に=ni ぬ=nu ね=ne の=no は=ha ひ=hi ふ=fu,hu へ=he ほ=ho ま=ma み=mi む=mu め=me も=mo
や=ya ゆ=yu よ=yo ら=ra り=ri る=ru れ=re ろ=ro わ=wa を=wo が=ga ぎ=gi ぐ=gu げ=ge ご=go ざ=za じ=ji,zi ず=zu ぜ=ze ぞ=zo
だ=da ぢ=di づ=du で=de ど=do ば=ba び=bi ぶ=bu べ=be ぼ=bo ぱ=pa ぴ=pi ぷ=pu ぺ=pe ぽ=po ー=- 。=. 、=, ！=! ？=?
ぁ=xa,la ぃ=xi,li ぅ=xu,lu ぇ=xe,le ぉ=xo,lo ゃ=xya,lya ゅ=xyu,lyu ょ=xyo,lyo っ=xtu,ltu,xtsu,ltsu
ふぁ=fa ふぃ=fi ふぇ=fe ふぉ=fo てぃ=thi でぃ=dhi うぃ=wi うぇ=we しぇ=she,sye ちぇ=che,tye じぇ=je,zye`);
for(const [k,c] of Object.entries({き:"ky",ぎ:"gy",に:"ny",ひ:"hy",び:"by",ぴ:"py",み:"my",り:"ry",し:"sh,sy",ち:"ch,ty,cy",じ:"j,zy,jy"}))
  for(const [s,v] of [["ゃ","a"],["ゅ","u"],["ょ","o"]])R[k+s]=c.split(",").map(x=>x+v);
const hira=t=>t.replace(/[ァ-ヶ]/g,c=>String.fromCharCode(c.charCodeAt(0)-96));
function options(t,i){ // i번째 글자부터 칠 수 있는 [로마자, 글자 수]
  const out=[],two=t[i+1]&&R[t.slice(i,i+2)];
  if(t[i]==="っ"&&t[i+1])for(const [r,n] of options(t,i+1)){
    if(/^[^aiueon.,!?\-xl]/.test(r))out.push([r[0]+r,n+1]);
    if(r.startsWith("ch"))out.push(["t"+r,n+1]);
  }
  if(t[i]==="ん"){
    const free=options(t,i+1).every(([r])=>!/^[aiueoyn]/.test(r))&&i+1<t.length;
    return free?[["n",1],["nn",1],["n'",1],["xn",1]]:[["nn",1],["n'",1],["xn",1]];
  }
  if(two)two.forEach(r=>out.push([r,2]));
  (R[t[i]]||[]).forEach(r=>out.push([r,1]));
  return out;
}
function guide(t,i=0){let s="";while(i<t.length){const o=options(t,i)[0];if(!o){s+=t[i++];continue}s+=o[0];i+=o[1]}return s}
// 한자 표기를 읽는 법에 맞춰 나누기: 電車が / でんしゃが → 0번째 글자부터 4글자가 電車
function kanjiParts(kanji,t){
  const k=hira(clean(kanji).replace(/\s/g,"")),runs=k.split(/([一-龯々]+)/),esc=x=>x.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");
  const m=clean(t).match(new RegExp("^"+runs.map((x,i)=>i%2?"(.+?)":"("+esc(x)+")").join("")+"$")),out={};
  let at=0;
  if(m)runs.forEach((x,i)=>{if(i%2)out[at]=[x,m[i+1].length];at+=m[i+1].length});
  return out;
}
function walk(s,t,i,kan={}){ // s를 다 쓰면 {pos, next}, 틀리면 null
  if(!s)return {pos:i,next:guide(t,i)};
  if(i>=t.length)return null;
  if(s[0]===t[i]||clean(t[i])===s[0]){const r=walk(s.slice(1),t,i+1,kan);if(r)return r}
  if(kan[i]){
    const [x,n]=kan[i];
    if(s.startsWith(x)){const r=walk(s.slice(x.length),t,i+n,kan);if(r)return r}
    else if(x.startsWith(s))return {pos:i,next:guide(t,i)};
  }
  for(const [r,n] of options(t,i)){
    if(s.startsWith(r)){const x=walk(s.slice(r.length),t,i+n,kan);if(x)return x}
    else if(r.startsWith(s))return {pos:i,next:r.slice(s.length)+guide(t,i+n)};
  }
  return null;
}
function japanese(typed,item){
  const t=hira(item.text).replace(/\s/g,""),raw=clean(typed).replace(/\s/g,"");
  const s=hira(raw).toLowerCase(),roman=/^[\x21-\x7e]*$/.test(s),keys=s.length;
  const kan=item.kanji?kanjiParts(item.kanji,t):{};
  let n=s.length,r=null;
  while(!(r=walk(s.slice(0,n),t,0,kan)))n--;
  return {ok:n===s.length,done:n===s.length&&r.pos===t.length,pos:r.pos,hit:n,keys,next:r.next,roman,
    soft:n===s.length-1&&/[ぁ-ゖー]/.test(s[n]),kanji:/[一-龯々]/.test(s)};
}
function match(lang,typed,item){
  if(lang==="ja")return japanese(typed,item);
  return plain(clean(typed).replace(/^\s+/,""),item.text,lang==="ko"?jamo:c=>c);
}
return {match,guide:t=>guide(hira(t).replace(/\s/g,""))};
})();
