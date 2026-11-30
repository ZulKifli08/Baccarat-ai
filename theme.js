(function(){
const css=`
:root{--gold:#e2bd4a;--card:rgba(22,22,28,.72);--line:rgba(226,189,74,.16)}
body{background:radial-gradient(90% 40% at 50% -5%,#14402a 0,transparent 70%),radial-gradient(60% 30% at 100% 100%,#2a0d12 0,transparent 70%),#07070a!important}
header{font:700 20px Georgia,serif!important;letter-spacing:.28em;background:linear-gradient(90deg,#8f6f17,#f6e08a,#b8921f);-webkit-background-clip:text;background-clip:text;color:transparent!important;padding:14px 0 6px!important}
header::after{content:"";display:block;width:64px;height:2px;margin:8px auto 0;background:linear-gradient(90deg,transparent,#e2bd4a,transparent)}
#hud{display:flex;justify-content:space-between;margin:6px 14px 8px;padding:9px 14px;background:var(--card);border:1px solid var(--line);border-radius:14px;backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px)}
#hud div{display:flex;flex-direction:column;align-items:center}
#hud span{font-size:10px;letter-spacing:.14em;color:#8f8a7b}
#hud b{font-size:15px;margin-top:2px}
.card{background:var(--card)!important;backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);border:1px solid var(--line)!important;border-radius:18px!important;box-shadow:0 8px 24px rgba(0,0,0,.45),inset 0 1px 0 rgba(255,255,255,.05);padding:14px!important}
h3{font:600 12px -apple-system,system-ui,sans-serif!important;letter-spacing:.16em;text-transform:uppercase;color:var(--gold)!important}
.road{background:linear-gradient(#0b2a1c,#071d14)!important;border:1px solid var(--line)!important;border-radius:14px!important;box-shadow:inset 0 2px 12px rgba(0,0,0,.6)}
.dot.B{box-shadow:0 0 8px rgba(229,57,63,.6)}.dot.P{box-shadow:0 0 8px rgba(58,130,247,.6)}
button{transition:transform .08s,filter .08s}button:active{transform:scale(.96);filter:brightness(1.15)}
button.h{border-radius:18px!important;padding:20px 0!important;letter-spacing:.04em;box-shadow:0 6px 18px rgba(0,0,0,.5),inset 0 1px 0 rgba(255,255,255,.25)}
button.h.B{box-shadow:0 6px 20px rgba(229,57,63,.35),inset 0 1px 0 rgba(255,255,255,.25)}
button.h.P{box-shadow:0 6px 20px rgba(58,130,247,.35),inset 0 1px 0 rgba(255,255,255,.25)}
button.h.T{box-shadow:0 6px 20px rgba(31,163,90,.3),inset 0 1px 0 rgba(255,255,255,.25)}
button.s{border-radius:12px!important;background:rgba(255,255,255,.04)!important;border:1px solid var(--line)!important}
button.s.on{background:rgba(226,189,74,.12)!important;border-color:var(--gold)!important;box-shadow:0 0 12px rgba(226,189,74,.2)}
input{border-radius:12px!important;background:rgba(0,0,0,.4)!important}
input:focus{outline:0;border-color:var(--gold)!important;box-shadow:0 0 0 3px rgba(226,189,74,.15)}
nav{margin:0 10px 6px;padding-bottom:0!important;border:1px solid var(--line)!important;border-radius:22px;background:rgba(14,14,18,.88)!important;backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px);box-shadow:0 8px 24px rgba(0,0,0,.5)}
#app{padding-bottom:env(safe-area-inset-bottom)}
nav button{position:relative;font-size:11px!important;letter-spacing:.02em}
nav button.on{text-shadow:0 0 12px rgba(226,189,74,.7)}
nav button.on::after{content:"";position:absolute;top:0;left:30%;right:30%;height:2px;border-radius:2px;background:var(--gold)}
.big{letter-spacing:.02em}
table td,table th{border-bottom:1px solid rgba(255,255,255,.06)!important}
.pill{background:rgba(255,255,255,.04)}
`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
const hud=document.createElement('div');hud.id='hud';document.querySelector('header').after(hud);
function upd(){const c={B:0,P:0,T:0};S.shoe.forEach(r=>c[r]++);const b=S.bank,pl=b.cur-b.start;
 hud.innerHTML='<div><span>BALANCE</span><b class="'+(pl<0?'B':pl>0?'T':'')+'">'+money(b.cur)+'</b></div><div><span>HANDS</span><b>'+S.shoe.length+'</b></div><div><span class="B">BANKER</span><b>'+c.B+'</b></div><div><span class="P">PLAYER</span><b>'+c.P+'</b></div><div><span class="T">TIE</span><b>'+c.T+'</b></div>'}
const R=window.render;window.render=function(){R();upd()};
upd();
})();
