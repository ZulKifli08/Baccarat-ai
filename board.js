(function(){
const NM={B:'Banker',P:'Player'};
function runs(a){const s=[];let c=0;a.forEach((r,i)=>{if(i&&r!==a[i-1]){s.push(c);c=0}c++});if(c)s.push(c);return s}
function read(a){const s=runs(a),n=s.length;if(n<4)return null;
 const last=a[a.length-1],opp=last==='B'?'P':'B',cur=s[n-1],p=s.slice(n-4,n-1);
 if(cur>=4)return{pat:'Dragon',side:last,why:'a streak of '+cur+' is running, so the reader follows it'};
 let k=null,name;
 if(p[0]===p[1]&&p[1]===p[2]&&cur<=p[0]){k=p[0];name=k===1?'Ping-pong (single chop)':k+'-'+k+' pattern'}
 else if(p[0]===p[2]&&p[0]!==p[1]&&cur<=p[1]){k=p[1];name=p[0]+'-'+p[1]+' rhythm'}
 if(!k)return null;
 return cur<k?{pat:name,side:last,why:'streaks here run '+k+' long, so it continues'}:{pat:name,side:opp,why:'streaks here run '+k+' long, so it flips now'}}
function card(){const a=S.shoe.filter(r=>r!=='T');
 if(a.length<8)return '<div class="card"><h3>Board reading</h3>Enter at least 8 Banker or Player hands to read the board.</div>';
 const r=read(a);let h=0,t=0,ab=0;
 for(let i=6;i<a.length;i++){const q=read(a.slice(0,i));if(!q)continue;t++;if(q.side===a[i])h++;if(a[i]==='B')ab++}
 const pct=t?(100*h/t).toFixed(1):'0',bp=t?(100*ab/t).toFixed(1):'0',z=t?(h-t/2)/Math.sqrt(t/4):0;
 return '<div class="card"><h3>Board reading</h3>'+(r?'Pattern: <b>'+r.pat+'</b><br>Road-reader lean: <b class="'+r.side+'">'+NM[r.side]+'</b> <span class="k">('+r.why+')</span>':'No clear pattern right now. A road reader would sit this hand out.')+
 '<div style="margin-top:10px"><span class="g">Backtest on this shoe:</span> the rule fired '+t+' times and matched '+h+' ('+pct+'%). Always picking Banker on those same hands: '+bp+'%.<br>'+(t<30?'Too few signals to mean anything yet.':Math.abs(z)<2?'That is no better than a coin flip.':'That gap is outside chance range, but with this few hands it is usually luck.')+'</div>'+
 '<div class="k" style="margin-top:8px">Road readers use this as tradition. It does not change the real odds, so treat it as a description of the board, not a prediction.</div></div>'}
const o=V.ai;V.ai=function(){return card()+o()};
})();
