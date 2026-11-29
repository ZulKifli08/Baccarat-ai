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
function card(){const a=S.shoe.filter(r=>r!=='T');
 if(a.length<6)return '<div class="card"><h3>Pattern signal</h3><div class="big g">WAIT</div>Enter at least 6 Banker or Player hands.</div>';
 const r=read(a);let w=0,l=0,hist=[];
 for(let i=5;i<a.length;i++){const q=read(a.slice(0,i));if(!q)continue;const ok=q.side===a[i];ok?w++:l++;hist.push(ok)}
 const lq=read(a.slice(0,-1)),broke=lq&&lq.side!==a[a.length-1];
 const miss2=hist.length>=2&&!hist[hist.length-1]&&!hist[hist.length-2];
 const dots=a.slice(-12).map(x=>'<span class="'+x+'">●</span>').join(' ');
 const tot=w+l,fr=tot?Math.round(100*l/tot):0,hh=hist.slice(-10).map(x=>x?'✓':'✗').join(' ');
 let st;
 if(miss2)st='<div class="big B">STOP</div>The last 2 signals both missed. Stop for this shoe and keep your bankroll.';
 else if(broke)st='<div class="big g">WAIT</div>The pattern just broke. Wait for a new one before doing anything.';
 else if(r)st='<div class="big T">FOLLOW <span class="'+r.side+'">'+NM[r.side].toUpperCase()+'</span></div>Pattern: <b>'+r.pat+'</b><br><span class="k">It can change direction on any hand. If the next hand goes against it, the signal ends.</span>';
 else st='<div class="big g">WAIT</div>No good pattern right now. Sit this hand out.';
 return '<div class="card"><h3>Pattern signal</h3>'+st+
 '<div class="k" style="margin-top:10px">Last hands</div><div style="font-size:18px">'+dots+'</div>'+
 '<div style="margin-top:8px"><span class="g">Break risk on this shoe:</span> '+(tot?'signals failed '+l+' of '+tot+' ('+fr+'%). Last results: '+hh:'no signals yet')+'.<br>'+
 (tot<30?'Too few signals to trust the number yet.':'')+'</div>'+
 '<div class="k" style="margin-top:8px">A pattern helps you decide when to wait. It is not a reason the next hand will continue it.</div></div>'}
const o=V.ai;V.ai=function(){return card()+o()};
})();
