// 사이트 안의 가나 키보드. 휴대폰은 플릭, 컴퓨터는 JIS 가나 자판
const Kana=(()=>{
// ── 플릭: [누르기, 왼쪽, 위, 오른쪽, 아래]
const FLICK=["あいうえお","かきくけこ","さしすせそ","たちつてと","なにぬねの","はひふへほ","まみむめも","や ゆ よ","らりるれろ","mod","わをんー","、。？！"];
const CYCLE=["あぁ","いぃ","うぅ","えぇ","おぉ","かが","きぎ","くぐ","けげ","こご","さざ","しじ","すず","せぜ","そぞ","ただ","ちぢ","つっづ","てで","とど","はばぱ","ひびぴ","ふぶぷ","へべぺ","ほぼぽ","やゃ","ゆゅ","よょ"];
const family=c=>CYCLE.find(s=>s.includes(c))||c;
// ── JIS 가나: 키 위치(code) → [그냥, Shift]
// 한국·미국 자판에 없는 ろ·ー 키는 ` 와 Shift+- 로, ？·！는 Shift+/ 와 Shift+1 로 칠 수 있게 했어요
const ROWS=[
 "Backquote=ろ Digit1=ぬ！ Digit2=ふ Digit3=あぁ Digit4=うぅ Digit5=えぇ Digit6=おぉ Digit7=やゃ Digit8=ゆゅ Digit9=よょ Digit0=わを Minus=ほー Equal=へ",
 "KeyQ=た KeyW=て KeyE=いぃ KeyR=す KeyT=か KeyY=ん KeyU=な KeyI=に KeyO=ら KeyP=せ BracketLeft=゛ BracketRight=゜ Backslash=む",
 "KeyA=ち KeyS=と KeyD=し KeyF=は KeyG=き KeyH=く KeyJ=ま KeyK=の KeyL=り Semicolon=れ Quote=け",
 "KeyZ=つっ KeyX=さ KeyC=そ KeyV=ひ KeyB=こ KeyN=み KeyM=も Comma=ね、 Period=る。 Slash=め？"
].map(r=>r.split(" ").map(x=>{const [code,v]=x.split("=");return [code,...v]}));
const JIS={IntlYen:["ー"],IntlRo:["ろ"]};
ROWS.flat().forEach(([code,...v])=>JIS[code]=v);
const MARK={"゛":"\u3099","゜":"\u309a"};
const parts=c=>{const d=c.normalize("NFD");return d.length>1?[d[0],d[1]==="\u3099"?"゛":"゜"]:[c]};

// 지금까지 친 글자 buf에 키 하나를 더한 결과
function put(buf,k){
  const last=buf.slice(-1),head=buf.slice(0,-1);
  if(k==="back")return head;
  if(k==="clear")return "";
  if(k==="mod"){const f=family(last);return f.length>1?head+f[(f.indexOf(last)+1)%f.length]:buf}
  if(MARK[k]){const c=(last+MARK[k]).normalize("NFC");return last&&c.length===1?head+c:buf}
  return buf+k;
}
// 탁점·작은 글자를 아직 안 붙인 상태인지 (か → が 처럼)
const waiting=(kind,c,want)=>c!==want&&(kind==="flick"?family(c).includes(want):parts(want).length>1&&parts(want)[0]===c);
const strokes=(kind,t)=>[...t].reduce((n,c)=>n+(kind==="flick"?family(c).indexOf(c)+1:parts(c).length),0);
// 다음에 누를 키. 플릭 {key, dir}, JIS {key, shift}
function hint(kind,want,last){
  if(!want)return null;
  if(kind==="flick"){
    if(last)return {key:"mod",dir:0};
    const b=family(want)[0],i=FLICK.findIndex(s=>s!=="mod"&&s.includes(b));
    return i<0?null:{key:FLICK[i],dir:FLICK[i].indexOf(b)};
  }
  const p=parts(want),c=last?p[1]:p[0];
  for(const [code,...v] of ROWS.flat()){const i=v.indexOf(c);if(i>=0)return {key:code,shift:i===1}}
  return null;
}
return {FLICK,ROWS,JIS,put,waiting,strokes,hint};
})();
