(function(){
const B=()=>S.bank,L=()=>B().log.slice(B().gi||0);
function streak(){let n=0;const l=L();for(let i=l.length-1;i>=0&&l[i].d<0;i--)n++;return n}
function state(){const b=B(),st=streak();
 if(b.cur<=b.start*.8)return{k:'STOP-LOSS HIT',c:'B',lock:1,m:'Down 20%. Bets are locked. Walk away, and reset the balance on the Bankroll tab when you start fresh.'};
 if(b.cur>=b.start*1.2)return{k:'TARGET HIT',c:'T',lock:1,m:'Up 20%. Bets are locked. Cash out and keep the win.'};
 if(st>=3)return{k:'COOLDOWN',c:'B',lock:1,br:1,m:st+' losses in a row. Bets are locked. Take a break first.'};
 return{k:'GUARD OK',c:'T',lock:0,m:'Bets allowed. Loss streak: '+st+' of 3.'}}
function sum(){const b=B(),l=L();let w=0,x=0,p=0,pk=b.start,dd=0;
 l.forEach(e=>{e.d>0?w++:e.d<0?x++:p++;pk=Math.max(pk,e.c);dd=Math.max(dd,pk-e.c)});
 return{n:l.length,w,x,p,dd,net:b.cur-b.start}}
window.proBreak=function(){B().gi=B().log.length;save();render()};
function card(){const s=state(),m=sum(),b=B(),sug=Math.min(b.unit,+(b.cur*.02).toFixed(2));
 return '<div class="card"><h3>Pro Guard</h3><div class="big '+s.c+'">'+s.k+'</div><div class="k">'+s.m+'</div>'+
 (s.br?'<button class="s" style="margin-top:10px;width:100%" onclick="proBreak()">I took a break, unlock</button>':'')+
 '<table style="margin-top:10px"><tr><td>Bets (this session)</td><td>'+m.n+'</td></tr><tr><td>Wins / losses / pushes</td><td>'+m.w+' / '+m.x+' / '+m.p+'</td></tr>'+
 '<tr><td>Net</td><td class="'+(m.net<0?'B':m.net>0?'T':'')+'">'+money(m.net)+'</td></tr><tr><td>Biggest drawdown</td><td>'+money(m.dd)+'</td></tr>'+
 '<tr><td>Suggested flat bet</td><td>'+money(sug)+'</td></tr></table>'+
 '<div class="k" style="margin-top:8px">Stop-loss '+money(b.start*.8)+' · target '+money(b.start*1.2)+' · max bet '+money(b.cur*.05)+'. The guard protects your money. It does not change the odds.</div></div>'}
const oa=window.add;
window.add=function(r){const b=B();
 if(bet.side&&state().lock){bet.side='';bet.amt=0;alert('Guard: bets are locked. This hand was recorded without a bet.')}
 else if(bet.side){const cap=+(b.cur*.05).toFixed(2),a=bet.amt||b.unit;if(a>cap){bet.amt=cap;alert('Guard: bet capped at '+money(cap)+' (5% of balance).')}}
 oa(r)};
const ot=V.table;V.table=function(){return card()+ot()};
const ob=V.bank;V.bank=function(){return card()+ob()};
const h=document.querySelector('header');if(h)h.textContent='BACCARAT AI PRO MAX';
})();
