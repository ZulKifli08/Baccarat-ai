(function(){
const LS='bacLang';let L;try{L=localStorage.getItem(LS)}catch(e){}
L=L==='en'?'en':'vi';
const t=(v,e)=>L==='vi'?v:e;
const VN={B:'CÁI',P:'CON'},EN={B:'BANKER',P:'PLAYER'};
const NAV={table:['Bàn','Table'],ai:['Phân tích','Analysis'],scan:['Quét','Scan'],hist:['Lịch sử','History'],bank:['Vốn','Bankroll']};

function runs(a){const s=[];let c=0;a.forEach((r,i)=>{if(i&&r!==a[i-1]){s.push(c);c=0}c++});if(c)s.push(c);return s}

function det(a){const s=runs(a),n=s.length;if(n<3)return null;
 const last=a[a.length-1],opp=last==='B'?'P':'B',cur=s[n-1];
 // k-k pattern (2-2, 3-3...)
 if(s[n-3]===s[n-2]&&s[n-2]>=2&&cur<=s[n-2]){const k=s[n-2];
  return{id:k+'-'+k,v:'Cầu '+k+'-'+k,e:k+'-'+k+' pattern',side:cur<k?last:opp}}
 // dragon
 if(cur>=3)return{id:'dragon',v:'Cầu bệt',e:'Dragon',side:last};
 // ping-pong
 if(cur===1&&s[n-2]===1&&s[n-3]===1)return{id:'1-1',v:'Cầu 1-1',e:'Ping-pong',side:opp};
 // rhythm x-y-x-y
 if(n>=4&&s[n-4]===s[n-2]&&s[n-4]!==s[n-3]&&cur<=s[n-3]){const x=s[n-4],y=s[n-3];
  return{id:x+'-'+y,v:'Cầu '+x+'-'+y,e:x+'-'+y+' rhythm',side:cur<y?last:opp}}
 // staircase up 1-2-3
 if(s[n-2]===s[n-3]+1&&cur<=s[n-2]+1){const g=s[n-2]+1;
  return{id:'up',v:'Cầu bậc thang lên',e:'Stairs up',side:cur<g?last:opp}}
 // staircase down 3-2-1
 if(s[n-2]===s[n-3]-1&&s[n-2]>=2&&cur<=s[n-2]-1){const g=s[n-2]-1;
  return{id:'down',v:'Cầu bậc thang xuống',e:'Stairs down',side:cur<g?last:opp}}
 // lean (7 of last 10 on one side)
 const w=a.slice(-10),b=w.filter(x=>x==='B').length;
 if(w.length>=10&&(b>=7||b<=3)){const d=b>=7?'B':'P';
  return{id:'lean'+d,v:'Cầu nghiêng '+(d==='B'?'Cái':'Con'),e:'Lean '+EN[d].toLowerCase(),side:d}}
 return{id:'mess',v:'Cầu loạn',e:'Messy board',side:null}}

window.vnDet=function(a){const d=det(a);return d&&d.side?{pat:d.e,side:d.side}:null};

function card(){const a=S.shoe.filter(r=>r!=='T');
 if(a.length<8)return '<div class="card"><h3>'+t('Cầu Việt','Vietnamese Roads')+'</h3>'+
  t('Cần ít nhất 8 ván Cái/Con. Hiện có '+a.length+'.','Enter at least 8 Banker or Player hands. You have '+a.length+'.')+'</div>';
 const d=det(a),T={},H=[];let tot=0,hit=0;
 for(let i=7;i<a.length;i++){const q=det(a.slice(0,i));if(!q||!q.side)continue;
  const x=T[q.id]=T[q.id]||{n:0,h:0,v:q.v,e:q.e},ok=q.side===a[i];x.n++;tot++;H.push(ok);if(ok){x.h++;hit++}}
 const risk=Math.round(100*(tot-hit+10)/(tot+20)),miss2=H.length>=2&&!H[H.length-1]&&!H[H.length-2];
 const rows=Object.values(T).sort((x,y)=>y.n-x.n).slice(0,6).map(x=>
  '<tr><td>'+t(x.v,x.e)+'</td><td>'+x.n+'</td><td>'+Math.round(100*x.h/x.n)+'%</td></tr>').join('');
 const dots=a.slice(-12).map(x=>'<span class="'+x+'">●</span>').join(' ');
 const hh=H.slice(-10).map(h=>h?'✓':'✗').join(' ');
 const nm=s=>L==='vi'?VN[s]:EN[s];
 let m;
 if(miss2)m='<div class="big B">'+t('DỪNG','STOP')+'</div><div class="k">'+t('2 tín hiệu sai liên tiếp. Nghỉ shoe này.','The last 2 signals missed. Stop for this shoe.')+'</div>';
 else if(d.side)m='<div class="big T">'+t('THEO CẦU','FOLLOW')+': <span class="'+d.side+'">'+nm(d.side)+'</span></div><div class="k">'+(L==='vi'?EN[d.side]:VN[d.side])+'</div>';
 else m='<div class="big g">'+t('ĐỨNG NGOÀI','SKIP')+'</div><div class="k">'+t('Cầu loạn, chờ cầu đẹp.','Messy board, wait for a clear pattern.')+'</div>';
 return '<div class="card"><h3>'+t('Cầu Việt','Vietnamese Roads')+'</h3>'+m+
 '<div style="margin-top:10px">'+t('Cầu hiện tại','Current pattern')+': <b>'+t(d.v,d.e)+'</b></div>'+
 '<div class="k" style="margin-top:8px">'+t('Chuỗi cầu','Streaks')+': '+runs(a).slice(-10).join(' - ')+'</div>'+
 '<div style="font-size:18px;margin:4px 0 8px">'+dots+'</div>'+
 '<div class="k">'+t('Xác suất bẻ cầu','Chance it breaks')+'</div><div class="big '+(risk>=50?'B':'T')+'">'+risk+'%</div>'+
 '<div class="k">'+(tot?t('Trên bàn này, '+(tot-hit)+'/'+tot+' tín hiệu sai.',(tot-hit)+' of '+tot+' signals failed on this shoe.'):t('Chưa có tín hiệu.','No signals yet.'))+
 (tot<20?t(' Quá ít để tin.',' Too few to trust yet.'):'')+' '+t('Thực tế mỗi ván gần 50%, cầu dài bao nhiêu cũng vậy.','Real odds are about 50% each hand, however long the pattern.')+'</div>'+
 (hh?'<div class="k" style="margin-top:8px">'+t('Kết quả gần đây','Recent results')+': '+hh+'</div>':'')+
 (rows?'<table style="margin-top:10px"><tr><th>'+t('Cầu','Pattern')+'</th><th>'+t('Lần','Times')+'</th><th>'+t('Theo đúng','Hit')+'</th></tr>'+rows+'</table>':'')+
 '<div class="k" style="margin-top:8px">'+t('Cái = Banker · Con = Player · Hòa = Tie. Công cụ đọc cầu, không dự đoán ván sau, và không đổi tỷ lệ thắng thật.','Cái = Banker · Con = Player · Hòa = Tie. This tool reads patterns. It does not predict the next hand or change the real odds.')+'</div></div>'}

const o=V.ai;V.ai=function(){return card()+o()};

// language button + nav labels
function nav(){document.querySelectorAll('nav button').forEach(b=>{const x=NAV[b.dataset.t];if(x)b.textContent=L==='vi'?x[0]:x[1]})}
function btn(){const b=document.getElementById('lg');if(b)b.innerHTML=(L==='vi'?'<b style="color:#d4af37">VI</b> | EN':'VI | <b style="color:#d4af37">EN</b>')}
const b=document.createElement('button');b.id='lg';
b.style.cssText='position:fixed;top:calc(env(safe-area-inset-top) + 8px);right:12px;z-index:9;background:#1b1b21;border:1px solid #2a2a31;color:#f1ece0;border-radius:10px;padding:6px 10px;font-size:13px';
b.onclick=function(){L=L==='vi'?'en':'vi';try{localStorage.setItem(LS,L)}catch(e){}nav();btn();render()};
document.body.appendChild(b);nav();btn();
})();
