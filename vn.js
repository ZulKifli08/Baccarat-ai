(function(){
const VN={B:'CÁI',P:'CON'},EN={B:'Banker',P:'Player'};
function runs(a){const s=[];let c=0;a.forEach((r,i)=>{if(i&&r!==a[i-1]){s.push(c);c=0}c++});if(c)s.push(c);return s}
function det(a){const s=runs(a),n=s.length;if(n<3)return null;
 const last=a[a.length-1],opp=last==='B'?'P':'B',cur=s[n-1];
 if(s[n-3]===s[n-2]&&s[n-2]>=2&&cur<=s[n-2]){const k=s[n-2];return{v:'Cầu '+k+'-'+k,e:k+'-'+k+' pattern',side:cur<k?last:opp}}
 if(cur>=3)return{v:'Cầu bệt',e:'Dragon',side:last};
 if(cur===1&&s[n-2]===1&&s[n-3]===1)return{v:'Cầu 1-1',e:'Ping-pong',side:opp};
 if(n>=4&&s[n-4]===s[n-2]&&s[n-4]!==s[n-3]&&cur<=s[n-3]){const x=s[n-4],y=s[n-3];return{v:'Cầu '+x+'-'+y,e:x+'-'+y+' rhythm',side:cur<y?last:opp}}
 const w=a.slice(-10),b=w.filter(x=>x==='B').length;
 if(w.length>=10&&(b>=7||b<=3)){const d=b>=7?'B':'P';return{v:'Cầu nghiêng '+(d==='B'?'Cái':'Con'),e:'Lean',side:d}}
 return{v:'Cầu loạn',e:'Messy board',side:null}}
function card(){const a=S.shoe.filter(r=>r!=='T');
 if(a.length<8)return '<div class="card"><h3>Cầu Việt</h3>Cần ít nhất 8 ván Cái/Con. Hiện có '+a.length+'.<div class="k">Enter at least 8 Banker or Player hands.</div></div>';
 const d=det(a),T={},H=[];let tot=0,hit=0;
 for(let i=7;i<a.length;i++){const q=det(a.slice(0,i));if(!q||!q.side)continue;const t=T[q.v]=T[q.v]||{n:0,h:0},ok=q.side===a[i];t.n++;tot++;H.push(ok);if(ok){t.h++;hit++}}
 const risk=Math.round(100*(tot-hit+10)/(tot+20)),miss2=H.length>=2&&!H[H.length-1]&&!H[H.length-2];
 const rows=Object.entries(T).sort((x,y)=>y[1].n-x[1].n).slice(0,6).map(([k,t])=>'<tr><td>'+k+'</td><td>'+t.n+'</td><td>'+Math.round(100*t.h/t.n)+'%</td></tr>').join('');
 const dots=a.slice(-12).map(x=>'<span class="'+x+'">●</span>').join(' ');
 let m;
 if(miss2)m='<div class="big B">DỪNG</div><div class="k">2 tín hiệu sai liên tiếp. Nghỉ ván này. (Last 2 signals missed. Stop for this shoe.)</div>';
 else if(d.side)m='<div class="big T">THEO CẦU: <span class="'+d.side+'">'+VN[d.side]+'</span></div><div class="k">'+EN[d.side]+'</div>';
 else m='<div class="big g">ĐỨNG NGOÀI</div><div class="k">Cầu loạn, chờ cầu đẹp. (Messy board, wait for a clear pattern.)</div>';
 return '<div class="card"><h3>Cầu Việt</h3>'+m+
 '<div style="margin-top:10px">Cầu hiện tại: <b>'+d.v+'</b> <span class="k">('+d.e+')</span></div>'+
 '<div class="k" style="margin-top:8px">Chuỗi cầu (streaks): '+runs(a).slice(-10).join(' - ')+'</div><div style="font-size:18px;margin:4px 0 8px">'+dots+'</div>'+
 '<div class="k">Xác suất bẻ cầu (chance it breaks)</div><div class="big '+(risk>=50?'B':'T')+'">'+risk+'%</div>'+
 '<div class="k">'+(tot?'Trên bàn này, '+(tot-hit)+'/'+tot+' tín hiệu sai.':'Chưa có tín hiệu.')+(tot<20?' Quá ít để tin.':'')+' Thực tế mỗi ván gần 50%, cầu dài bao nhiêu cũng vậy.</div>'+
 (rows?'<table style="margin-top:10px"><tr><th>Cầu</th><th>Lần</th><th>Theo đúng</th></tr>'+rows+'</table>':'')+
 '<div class="k" style="margin-top:8px">Cái = Banker · Con = Player · Hòa = Tie. Công cụ đọc cầu, không dự đoán ván sau, và không đổi tỷ lệ thắng thật.</div></div>'}
 window.vnDet=function(a){const d=det(a);return d&&d.side?{pat:d.e,side:d.side}:null};
const o=V.ai;V.ai=function(){return card()+o()};
})();
