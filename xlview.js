/* Xem file Excel báo cáo ngay trong case: giải mã bằng mật khẩu ngay trên trình duyệt */
(function(){
var S={pt:null,wb:null,rep:null,fails:0};
function b64(s){var r=atob(s),u=new Uint8Array(r.length);for(var i=0;i<r.length;i++)u[i]=r.charCodeAt(i);return u}
async function dec(pass,url,aad){
 var r=await fetch(url,{cache:'no-cache'});if(!r.ok)throw new Error('load');var j=await r.json();
 var km=await crypto.subtle.importKey('raw',new TextEncoder().encode(pass),'PBKDF2',false,['deriveKey']);
 var key=await crypto.subtle.deriveKey({name:'PBKDF2',salt:b64(j.salt),iterations:j.it,hash:'SHA-256'},km,{name:'AES-GCM',length:256},false,['decrypt']);
 return crypto.subtle.decrypt({name:'AES-GCM',iv:b64(j.iv),additionalData:new TextEncoder().encode(aad)},key,b64(j.ct));
}
function lib(){return window.XLSX?Promise.resolve():new Promise(function(res,rej){var s=document.createElement('script');s.src='https://cdn.jsdelivr.net/npm/xlsx@0.18.5/dist/xlsx.full.min.js';s.onload=res;s.onerror=function(){rej(new Error('lib'))};document.head.appendChild(s)})}
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
function render(sec){
 var view=sec.querySelector('.xl-view'),gate=sec.querySelector('.xl-gate');gate.hidden=true;view.hidden=false;view.innerHTML='';
 var tb=el('div','xl-tb'),tabs=el('div','xl-tabs'),body=el('div','xl-body');
 var names=S.wb.SheetNames,hid=(S.wb.Workbook&&S.wb.Workbook.Sheets)||[],btns=[];
 function show(i){btns.forEach(function(b){b.classList.toggle('on',b.dataset.i==String(i))});
  if(i==='rep'){body.innerHTML='';var f=document.createElement('iframe');f.className='xl-fr';f.setAttribute('sandbox','allow-scripts');f.srcdoc=S.rep;body.appendChild(f);return}
  body.innerHTML=XLSX.utils.sheet_to_html(S.wb.Sheets[names[i]],{header:'',footer:''});body.scrollTop=0;body.scrollLeft=0}
 var first=-1;
 if(S.rep){var rb=el('button','','📊 Báo cáo và biểu đồ');rb.type='button';rb.dataset.i='rep';rb.onclick=function(){show('rep')};btns.push(rb);tabs.appendChild(rb);first='rep'}
 names.forEach(function(n,i){if(hid[i]&&hid[i].Hidden)return;if(first===-1)first=i;var b=el('button','',n);b.type='button';b.dataset.i=i;b.onclick=function(){show(i)};btns.push(b);tabs.appendChild(b)});
 var act=el('div','xl-act'),dl=el('button','xl-dl','⬇ Tải file Excel'),lk=el('button','xl-lk','Khoá lại');dl.type=lk.type='button';
 dl.onclick=function(){var u=URL.createObjectURL(new Blob([S.pt],{type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'}));var a=document.createElement('a');a.href=u;a.download='TLC_Bao_cao_Digital_2026.xlsx';document.body.appendChild(a);a.click();a.remove();setTimeout(function(){URL.revokeObjectURL(u)},4000)};
 lk.onclick=function(){S.pt=null;S.wb=null;S.rep=null;view.innerHTML='';view.hidden=true;gate.hidden=false};
 act.appendChild(dl);act.appendChild(lk);tb.appendChild(tabs);tb.appendChild(act);view.appendChild(tb);view.appendChild(body);show(first);
}
window.tlcXl={open:async function(e,form){
 e.preventDefault();var sec=form.closest('section'),err=sec.querySelector('.xl-err'),btn=form.querySelector('button'),pw=form.pw,t=btn.textContent;
 err.textContent='';btn.disabled=true;btn.textContent='…';
 try{
  if(!window.crypto||!crypto.subtle)throw new Error('nocrypto');
  var P=pw.value.trim();S.pt=await dec(P,'assets/report/report.xlsx.enc.json','tlc-xlsx-v1');try{S.rep=new TextDecoder().decode(await dec(P,'assets/report/report.enc.json','tlc-report-v1'))}catch(_){S.rep=null}
  pw.value='';btn.textContent='Đang mở…';await lib();S.wb=XLSX.read(S.pt,{type:'array'});render(sec);
 }catch(x){
  var m=x.message;err.textContent=m==='nocrypto'?'Trình duyệt cần mở bằng https để giải mã.':m==='load'?'Không tải được file, thử tải lại trang.':m==='lib'?'Không tải được bộ đọc Excel, kiểm tra mạng rồi thử lại.':'Sai mật khẩu, thử lại nhé.';
  if(m!=='lib'&&m!=='load'&&m!=='nocrypto'){S.pt=null;S.fails++;if(S.fails>=3)await new Promise(function(r){setTimeout(r,Math.min(8000,S.fails*1500))})}
 }
 btn.disabled=false;btn.textContent=t;return false}};
})();
