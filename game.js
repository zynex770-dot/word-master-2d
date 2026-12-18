"use strict";
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const DICT={
uz:"ona ota aka uka opa suv non osh qor yer kun tun son bor ish ilm til gul qil sal kal mol yol dam kam tom tor sir bir har par pul tur mis kir sor dor mor tog nok kuz yoz bar tab kat sat tana sana kema oyna oyoq bosh tish burun quloq soch yurak qon kasb sabr baxt xalq tanga tarvuz qovun piyoz sabzi olma anor uzum qish bahor osmon yulduz quyosh daryo dengiz eshik deraza stol rang qizil sariq qora yashil baliq qush mushuk sigir echki tuya arslon ayiq tulki quyon bulut shamol bog daraxt barg meva tuz qand choy sut yog tuxum mehr dost oila shahar qishloq maktab kitob qalam daftar dars bola toza qosh tosh salom baho rost kosa sabab nasib tabib bobo buva opa singil ukam kamar tarix sarkor bahor kitoblar mahsulot ayol ishchi dala tabiat mol qo hol hosil asal gilam tarozi tomosha qator qasr qush karam sirka kirpi qirol sovg sovuq issiq yaxshi katta kichik ayb bol dil don gap gaz nur tez uch yil yuz zar hid mil kul kur lab lak mos nam oda ora pir sim sin tan tub tik bilim bilak kishi odam ilon sher tush yosh tuman sumka hayot oltin kumush temir tilla kulba dalil rasm sinf sinfdosh sabzavot salqin shirin tuzuk uzun qisqa baland past tez sekin",
ru:"кот код дом сон нос рот год сад лес мир рак сок сыр лук мак бак вол лов ров лом сом том тон нот ток топ сор дар дух мох вор воз вес лак лед ель рис оса ось сто дым дно лоб лен лев нож рог рок тир тор тут уха хор шар шов рама мама папа нора гора лампа парта ворон корова сорока собака голова вода рука нога река ночь день дождь снег ветер мороз лето зима весна осень море озеро поле луг город двор стол стул окно дверь книга ручка школа класс урок слово буква песня сказка друг брат сестра семья мать отец сын дочь хлеб молоко масло яйцо мясо рыба сахар чай суп каша яблоко груша слива вишня арбуз дыня лимон огонь камень земля небо солнце луна звезда облако тучка цветок роза ромашка трава дерево лист ветка корень птица кошка лошадь овца коза волк лиса медведь заяц белка ежик слон тигр лев сила сало село волос голос колос полис лиса соль моль роль ступа столб сено соло лето отряд тарка торт порт сорт пост рост кость сосна сосед сова сокол корона колода молот морозко слог слон клен кран кора кровь аист баня барс бант бык вата вена вера вина вход гнев дача дело дед диван доля дорога дуб жук жир зал зуб игла игра идея имя иск кит клад клык ключ кнут кол ком конь корм краб лапа лень лодка лоза луна лыжи маска мост мех мяч мышь нить нота обед овес орех осел остров парк пень перо печь пила пир плод плот пол полка почта пояс право пуля пыль ряд сани свет сито смех соль спор стая стена тайга танец тень тетя тоска ткань тыква угол удар узел улей уют фея флаг фото халат холм цепь цирк чаша чудо шапка шаль шея шкаф шум щека эхо юла яма яхта язык ягода"
};
const I={uz:{pick:"Tilni tanlang / Выберите язык",play:"O'ynash",levels:"Bosqichlar",lang:"Til",level:"Bosqich",hint:"Maslahat",shuffle:"Aralash",win:"Ajoyib!",next:"Keyingi",retry:"Qayta",menu:"Menyu",bonus:"Bonus so'z!",have:"Bu so'z topilgan",coins:"Tanga yetmaydi!",lock:"Bosqich yopiq",done:"Bosqich tugadi!",sc:"Ball",all:"Hamma bosqichlar tugadi!"},
ru:{pick:"Tilni tanlang / Выберите язык",play:"Играть",levels:"Уровни",lang:"Язык",level:"Уровень",hint:"Подсказка",shuffle:"Смешать",win:"Отлично!",next:"Дальше",retry:"Заново",menu:"Меню",bonus:"Бонусное слово!",have:"Слово уже найдено",coins:"Не хватает монет!",lock:"Уровень закрыт",done:"Уровень пройден!",sc:"Очки",all:"Все уровни пройдены!"}};
const COLORS=["#ffd23f","#ff4d8d","#35e0c2","#7a5cff","#ff8a3d","#4ade80"];
const KEY="wm2d_v1";
let S;try{S=JSON.parse(localStorage.getItem(KEY))}catch(e){}
S=S||{lang:null,coins:50,score:0,p:{uz:{u:1,s:[]},ru:{u:1,s:[]}}};
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
let LV=[],cur=1,L,found,rev,err,hints,letters,sel=[],pts=[],drag=false,pos=[],busy=false;

const can=(w,base)=>{const m={};for(const ch of base)m[ch]=(m[ch]||0)+1;for(const ch of w){if(!m[ch])return false;m[ch]--}return true};
function build(lang){
  const words=[...new Set(DICT[lang].split(" ").filter(w=>w.length>=3))];
  let c=words.filter(w=>w.length>=4&&w.length<=7).map(w=>({w,subs:words.filter(x=>can(x,w))})).filter(o=>o.subs.length>=3);
  c.sort((a,b)=>a.w.length-b.w.length||a.subs.length-b.subs.length);
  LV=[];const used={};
  for(let i=0;i<100;i++){
    const o=c[Math.floor(i*(c.length-1)/99)];
    const cap=Math.min(3+Math.floor(i/8),12);
    const k=used[o.w]=(used[o.w]||0)+1,h=w=>[...w].reduce((a,ch)=>a+ch.charCodeAt(0)*k,0)%11;
    const t=[...o.subs].sort((a,b)=>k>1?h(a)-h(b):b.length-a.length).slice(0,cap).sort((a,b)=>a.length-b.length||a.localeCompare(b));
    LV.push({base:o.w,t,all:new Set(words.filter(x=>can(x,o.w)))});
  }
}
const tr=k=>I[S.lang||"uz"][k];
function i18n(){document.documentElement.lang=S.lang||"uz";$$("[data-t]").forEach(e=>{if(S.lang)e.textContent=tr(e.dataset.t)})}
function show(id){$$(".screen").forEach(s=>s.classList.toggle("on",s.id===id));if(id==="menu")menu();if(id==="levels")grid()}
function upd(){$$(".coins").forEach(e=>e.textContent=S.coins);$("#gScore").textContent=S.score;save()}
function bump(){$$(".coins").forEach(e=>{e.classList.remove("bump");void e.offsetWidth;e.classList.add("bump")})}
function toast(m){const t=$("#toast");t.textContent=m;t.classList.add("on");clearTimeout(toast.h);toast.h=setTimeout(()=>t.classList.remove("on"),1500)}
const P=()=>S.p[S.lang];
function menu(){const p=P();$("#curLv").textContent=tr("level")+" "+Math.min(p.u,100);$("#mStars").textContent=p.s.reduce((a,b)=>a+(b||0),0);$("#mScore").textContent=S.score;upd()}
function grid(){const p=P(),g=$("#grid");g.innerHTML="";
  for(let i=1;i<=100;i++){const b=document.createElement("button"),st=p.s[i-1]||0;
    b.className="lv"+(i>p.u?" lock":i===p.u?" cur":"");b.style.animationDelay=i*8+"ms";
    b.innerHTML=(i>p.u?"🔒":i)+"<small>"+(st?"★".repeat(st):"")+"</small>";
    b.onclick=()=>i>p.u?toast(tr("lock")):start(i);g.appendChild(b)}
  const c=g.querySelector(".cur");if(c)setTimeout(()=>c.scrollIntoView({block:"center",behavior:"smooth"}),300)}

function start(n){
  cur=n;L=LV[n-1];found=new Set();rev={};err=0;hints=0;busy=false;
  letters=L.base.split("");shuffle(letters);
  $("#lv").textContent=n;slots();wheel();prog();upd();show("game");
}
function shuffle(a){for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a}
function slots(){const box=$("#slots");box.innerHTML="";
  L.t.forEach(w=>{const d=document.createElement("div");d.className="w";d.id="w_"+w;
    for(let i=0;i<w.length;i++){const c=document.createElement("div");c.className="c";d.appendChild(c)}box.appendChild(d)});
  L.t.forEach(fill)}
function fill(w){const cs=$("#w_"+w).children;
  for(let i=0;i<w.length;i++){const c=cs[i],isF=found.has(w),h=i<(rev[w]||0);
    if((isF||h)&&!c.textContent){c.textContent=w[i].toUpperCase();c.classList.add(isF?"on":"hint");
      if(isF)c.style.animationDelay=i*70+"ms"}
    if(isF){c.classList.remove("hint");c.classList.add("on")}}}
function prog(){$("#pbar").style.width=found.size/L.t.length*100+"%"}
function wheel(){const W=$("#wheel");$$("#wheel .l").forEach(e=>e.remove());
  const S0=W.clientWidth,n=letters.length,R=S0*(n<=4?.3:.35),sz=Math.min(S0*.22,n>5?S0*.19:S0*.22);pos=[];
  letters.forEach((ch,i)=>{const a=-Math.PI/2+i*2*Math.PI/n,x=S0/2+R*Math.cos(a),y=S0/2+R*Math.sin(a);
    pos.push({x,y,r:sz/2+6});const e=document.createElement("div");e.className="l";e.textContent=ch;
    Object.assign(e.style,{left:x+"px",top:y+"px",width:sz+"px",height:sz+"px",fontSize:sz*.55+"px",animationDelay:i*50+"ms"});W.appendChild(e)});
  $("#svg").setAttribute("viewBox",`0 0 ${S0} ${S0}`);sel=[];line()}
function line(cur){const pl=sel.map(i=>pos[i].x+","+pos[i].y);if(cur)pl.push(cur.x+","+cur.y);
  $("#svg").innerHTML=pl.length>1?`<polyline points="${pl.join(" ")}"/>`:"";
  $$("#wheel .l").forEach((e,i)=>e.classList.toggle("s",sel.includes(i)));
  const p=$("#preview"),w=sel.map(i=>letters[i]).join("").toUpperCase();p.textContent=w;p.className=w?"show":""}
function pt(e){const r=$("#wheel").getBoundingClientRect();return{x:e.clientX-r.left,y:e.clientY-r.top}}
function hit(p){return pos.findIndex(o=>Math.hypot(o.x-p.x,o.y-p.y)<o.r)}
const W=$("#wheel");
W.addEventListener("pointerdown",e=>{if(busy)return;W.setPointerCapture(e.pointerId);const p=pt(e),i=hit(p);drag=true;sel=i>=0?[i]:[];line(p)});
W.addEventListener("pointermove",e=>{if(!drag)return;const p=pt(e),i=hit(p);
  if(i>=0){if(sel.length>1&&i===sel[sel.length-2])sel.pop();else if(!sel.includes(i))sel.push(i)}line(p)});
const end=()=>{if(!drag)return;drag=false;submit()};
W.addEventListener("pointerup",end);W.addEventListener("pointercancel",end);

function submit(){const w=sel.map(i=>letters[i]).join(""),p=$("#preview");
  sel=[];$("#svg").innerHTML="";$$("#wheel .l").forEach(e=>e.classList.remove("s"));
  if(w.length<2){p.className="";return}
  const flash=c=>{p.textContent=w.toUpperCase();p.className="show "+c;setTimeout(()=>p.className="",600)};
  if(found.has(w)){flash("bad");toast(tr("have"));return}
  if(L.t.includes(w)){found.add(w);fill(w);flash("ok");S.score+=w.length*10;S.coins+=w.length;bump();upd();prog();
    if(found.size===L.t.length)setTimeout(winLevel,700);return}
  if(L.all.has(w)&&!L.bonus?.has(w)){(L.bonus=L.bonus||new Set()).add(w);S.coins+=2;S.score+=5;bump();upd();flash("ok");toast(tr("bonus")+" +2🪙");return}
  err++;flash("bad")}
$("#bShuf").onclick=()=>{if(busy)return;shuffle(letters);wheel()};
$("#bHint").onclick=()=>{if(busy)return;
  if(S.coins<20){toast(tr("coins"));return}
  const r=L.t.filter(w=>!found.has(w));if(!r.length)return;
  const w=r[Math.random()*r.length|0];rev[w]=(rev[w]||0)+1;hints++;S.coins-=20;bump();upd();
  if(rev[w]>=w.length){found.add(w);prog()}fill(w);
  if(found.size===L.t.length)setTimeout(winLevel,700)};

function winLevel(){busy=true;
  const st=hints===0&&err<=2?3:hints<=1&&err<=6?2:1,p=P(),bonus=10+st*5;
  S.coins+=bonus;S.score+=cur*5;p.s[cur-1]=Math.max(p.s[cur-1]||0,st);if(cur===p.u&&cur<100)p.u++;upd();
  const el=$("#wStars");el.innerHTML="<span>⭐</span><span>⭐</span><span>⭐</span>";
  $("#wInfo").innerHTML=`${tr("done")}<br>🪙 +${bonus} &nbsp; 🏆 ${S.score}`;
  $("#win").classList.add("on");
  [...el.children].forEach((s,i)=>i<st&&setTimeout(()=>s.classList.add("on"),500+i*400));
  confetti();$("#bNext").style.display=cur>=100?"none":"";if(cur>=100)toast(tr("all"))}
function confetti(){for(let i=0;i<60;i++){const c=document.createElement("i");c.className="cf";
  Object.assign(c.style,{left:Math.random()*100+"vw",background:COLORS[i%6],animationDuration:1.8+Math.random()*2+"s",animationDelay:Math.random()*.6+"s",borderRadius:i%3?"2px":"50%"});
  document.body.appendChild(c);setTimeout(()=>c.remove(),4500)}}
$("#bNext").onclick=()=>{$("#win").classList.remove("on");start(cur+1)};
$("#bRetry").onclick=()=>{$("#win").classList.remove("on");start(cur)};
$("#bMenu").onclick=()=>{$("#win").classList.remove("on");show("levels")};
$("#bPlay").onclick=()=>start(Math.min(P().u,100));
$("#bLevels").onclick=()=>show("levels");
$("#bLang").onclick=()=>show("lang");
$$("[data-go]").forEach(b=>b.onclick=()=>show(b.dataset.go));
$$("[data-lang]").forEach(b=>b.onclick=()=>{S.lang=b.dataset.lang;save();build(S.lang);i18n();show("menu")});
addEventListener("resize",()=>{if($("#game").classList.contains("on")&&!drag)wheel()});
(function bubbles(){const b=$("#bg");for(let i=0;i<14;i++){const e=document.createElement("i"),s=30+Math.random()*90;
  Object.assign(e.style,{width:s+"px",height:s+"px",left:Math.random()*100+"%",animationDuration:12+Math.random()*18+"s",animationDelay:-Math.random()*20+"s"});b.appendChild(e)}})();
if(S.lang){build(S.lang);i18n();show("menu")}
upd();
if(typeof module!=="undefined")module.exports={DICT,build};
