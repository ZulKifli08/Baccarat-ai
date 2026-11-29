(function(){
const NM={B:'Banker',P:'Player'};
function runs(a){const s=[];let c=0;a.forEach((r,i)=>{if(i&&r!==a[i-1]){s.push(c);c=0}c++});if(c)s.push(c);return s}
function read(a){const s=runs(a),n=s.length;if(n<3)return null;
 const last=a[a.length-1],opp=last==='B'?'P':'B',cur=s[n-1],rc=s.slice(-6),avg=rc.reduce((x,y)=>x+y,0)/rc.length;
 const trend=avg<=1.5?'Choppy':avg>=2.3?'Streaky':'Mixed';
 if(cur>=4)return{trend,pat:'Dragon',side:last,why:'a streak of '+cur+' is running, so it follows'};
 if(n>=4){const p=s.slice(n-4,n-1);let k=null,name;
  if(p[0]===p[1]&&p[1]===p[2]&&cur<=p[0]){k=p[0];name=k===1?'Ping-pong (single chop)':k+'-'+k+' pattern'}
  else if(p[0]===p[2]&&p[0]!==p[1]&&cur<=p[1]){k=p[1];name=p[0]+'-'+p[1]+' rhythm'}
  if(k)return{trend,pat:name,side:cur<k?last:opp,why:'streaks here run '+k+' long, so it '+(cur<k?'continues':'flips now')}}
 if(trend==='Choppy')return{trend,pat:'Choppy board',side:opp,why:'recent streaks are short, so it flips'};
 if(trend==='Streaky')return{trend,pat:'Streaky board',side:last,why:'recent streaks are long, so it follows'};
 return{trend,pat:'Mixed board, no repeating rhythm',side:null,why:''}}
function card(){const a=S.shoe.filter(r=>r!=='T');
 if(a.length<6)return '<div class="card"><h3>Board reading</h3>Enter at least 6 Banker or Player hands to read the board.</div>';
 const s=runs(a),r=read(a),dots=a.slice(-12).map(x=>'<span class="'+x+'">●</span>').join(' ');
 let h=0,t=0,ab=0;
 for(let i=6;i<a.length;i++){const q=read(a.slice(0,i));if(!q||!q.side)continue;t++;if(q.side===a[i])h++;if(a[i]==='B')ab++}
 const pct=t?(100*h/t).toFixed(1):'0',bp=t?(100*ab/t).toFixed(1):'0',z=t?(h-t/2)/Math.sqrt(t/4):0;
 return '<div class="card"><h3>Board reading</h3>'+
 '<div class="k">Last hands</div><div style="font-size:18px;margin-bottom:8px">'+dots+'</div>'+
 '<div class="k">Streak lengths (latest on the right)</div><div style="margin-bottom:8px"><b>'+s.slice(-10).join(' · ')+'</b></div>'+
 'Board: <b>'+r.trend+'</b><br>Pattern: <b>'+r.pat+'</b><br>'+
 (r.side?'Road-reader lean: <b class="'+r.side+'">'+NM[r.side]+'</b> <span class="k">('+r.why+')</span>':'Road-reader lean: <b>none</b> <span class="k">(no clear rhythm)</span>')+
 '<div style="margin-top:10px"><span class="g">Backtest on this shoe:</span> the rule fired '+t+' times and matched '+h+' ('+pct+'%). Always picking Banker on those same hands: '+bp+'%.<br>'+
 (t<30?'Too few signals to mean anything yet.':Math.abs(z)<2?'That is no better than a coin flip.':'That gap is outside chance range, but with this few hands it is usually luck.')+'</div>'+
 '<div class="k" style="margin-top:8px">This describes the board. It does not change the real odds, so it is not a prediction.</div></div>'}
const o=V.ai;V.ai=function(){return card()+o()};
})();
