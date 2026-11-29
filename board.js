(function(){
const NM={B:'Banker',P:'Player'};
function runs(a){const s=[];let c=0;a.forEach((r,i)=>{if(i&&r!==a[i-1]){s.push(c);c=0}c++});if(c)s.push(c);return s}
function read(a){const s=runs(a),n=s.length;if(n<4)return null;
 const last=a[a.length-1],opp=last==='B'?'P':'B',cur=s[n-1];
 if(cur>=3)return{pat:'Dragon ('+cur+' in a row)',side:last};
 if(cur===1&&s[n-2]===1&&s[n-3]===1)return{pat:'Ping-pong (single chop)',side:opp};
 const p=s.slice(n-4,n-1);
 if(p[0]===p[1]&&p[1]===p[2]&&p[0]>=2&&cur<=p[0])return{pat:p[0]+'-'+p[0]+' pattern',side:cur<p[0]?last:opp};
 if(p[0]===p[2]&&p[0]!==p[1]&&cur<=p[1])return{pat:p[0]+'-'+p[1]+' rhythm',side:cur<p[1]?last:opp};
 return null}
function sig(a){const r=read(a);if(r)return{t:'P',pat:r.pat,side:r.side};
 const b=a.slice(-6).filter(x=>x==='B').length;
 return{t:'R',pat:'Random board, no pattern',side:b>3?'B':b<3?'P':a[a.length-1]}}
function card(){const a=S.shoe.filter(r=>r!=='T');
 if(a.length<6)return '<div class="card"><h3>Signal</h3><div class="big g">WAIT</div>Enter at least 6 Banker or Player hands.</div>';
 const q=sig(a),H=[];
 for(let i=6;i<a.length;i++){const x=sig(a.slice(0,i));H.push({t:x.t,ok:x.side===a[i]})}
 const tot=H.length,l=H.filter(h=>!h.ok).length,risk=Math.round(100*(l+10)/(tot+20));
 const st=t=>{const z=H.filter(h=>h.t===t),w=z.filter(h=>h.ok).length;return z.length?w+' of '+z.length+' ('+Math.round(100*w/z.length)+'%)':'none yet'};
 const miss2=H.length>=2&&!H[H.length-1].ok&&!H[H.length-2].ok;
 const dots=a.slice(-12).map(x=>'<span class="'+x+'">●</span>').join(' ');
 const hh=H.slice(-10).map(h=>h.ok?'✓':'✗').join(' ');
 let m;
 if(miss2)m='<div class="big B">STOP</div>The last 2 signals both missed. Stop for this shoe and keep your bankroll.';
 else if(q.t==='P')m='<div class="big T">FOLLOW <span class="'+q.side+'">'+NM[q.side].toUpperCase()+'</span></div>Pattern: <b>'+q.pat+'</b>';
 else m='<div class="big g">LEAN <span class="'+q.side+'">'+NM[q.side].toUpperCase()+'</span></div>Random board, no pattern. Low confidence, half a unit at most ('+money(S.bank.unit/2)+').';
 return '<div class="card"><h3>Signal</h3>'+m+
 '<div style="margin:12px 0 4px"><span class="k">Change risk (chance it goes the other way)</span><div class="big '+(risk>=50?'B':'T')+'">'+risk+'%</div></div>'+
 '<div class="k">Real odds: about 50% on every hand, however long the pattern has run. On this shoe, '+l+' of '+tot+' signals failed'+(tot<20?', too few to trust yet':'')+'.</div>'+
 '<div class="k" style="margin-top:10px">Last hands</div><div style="font-size:18px">'+dots+'</div>'+
 '<div style="margin-top:8px"><span class="g">Hit rate on this shoe</span><br>Pattern signals: '+st('P')+'<br>Random-board leans: '+st('R')+'<br>Last results: '+(hh||'none yet')+'</div></div>'}
const o=V.ai;V.ai=function(){return card()+o()};
})();
