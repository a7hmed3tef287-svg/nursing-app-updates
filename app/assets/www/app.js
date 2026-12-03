var META=[],WORDS={},QUIZ={},GL={},CONN=[],SUMM={},stack=[];var APPV=4,BUILTIN_V=1;
var $=function(i){return document.getElementById(i)};
var LS={get:function(k,d){try{var v=localStorage.getItem(k);return v?JSON.parse(v):d}catch(e){return d}},set:function(k,v){localStorage.setItem(k,JSON.stringify(v))}};
var saved=LS.get('saved',{}),cache=LS.get('trcache',{}),score=LS.get('score',{});
function J(u){var n=u.split('/').pop();if(LS.get('upd_v',0)>BUILTIN_V){var ov=LS.get('upd_'+n,null);if(ov)return Promise.resolve(ov)}return fetch(u).then(function(r){return r.json()})}
Promise.all([J('/data/meta.json'),J('/data/words.json'),J('/data/quiz.json'),J('/data/gloss.json'),J('/data/conn.json'),J('/data/summ.json')]).then(function(r){META=r[0];WORDS=r[1];QUIZ=r[2];GL=r[3];CONN=r[4];SUMM=r[5];home();setTimeout(function(){checkUpd(false)},1500)});
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function meta(id){return META.filter(function(m){return m.id==id})[0]}
function days(d){var t=new Date(d+'T09:00:00'),n=new Date();n.setHours(0,0,0,0);return Math.ceil((t-n)/864e5)}
function setTitle(t,back){document.body.classList.remove('dark');$('title').textContent=t;$('back').style.display=back?'block':'none'}
var curTab='home';
document.querySelectorAll('nav button').forEach(function(b){b.onclick=function(){stack=[];closeSheet();go(b.dataset.t)}});
function go(t){curTab=t;document.querySelectorAll('nav button').forEach(function(b){b.className=b.dataset.t==t?'on':''});({home:home,subjects:subjectsView,search:searchView,dict:dict,saved:function(){savedView()},settings:settingsView,conn:function(){connView()},mix:function(){startQuiz(null)}})[t]()}
$('back').onclick=function(){window.__back()};
window.__back=function(){if($('sheet').style.display=='block'){closeSheet();return true}if(stack.length){var f=stack.pop();f();return true}if(curTab!='home'){go('home');return true}return false};
/* v4 art: original vector icons */
var TROPHYV='<svg class="trophy" viewBox="0 0 120 120" aria-hidden="true"><defs><linearGradient id="tg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe680"/><stop offset="1" stop-color="#f0a000"/></linearGradient></defs><path d="M34 14h52v30c0 18-12 30-26 30S34 62 34 44z" fill="url(#tg)" stroke="#b36b00" stroke-width="2"/><path d="M34 22H18c0 18 8 28 20 30M86 22h16c0 18-8 28-20 30" fill="none" stroke="#f0a000" stroke-width="6" stroke-linecap="round"/><rect x="52" y="74" width="16" height="16" fill="#e69500"/><rect x="38" y="90" width="44" height="12" rx="4" fill="url(#tg)" stroke="#b36b00" stroke-width="2"/><path d="M60 26l5 10 11 1-8 8 2 11-10-6-10 6 2-11-8-8 11-1z" fill="#fff6c8"/></svg>';
var TROPHY='<img class="trophy" alt="" src="art/trophy.png" onerror="this.outerHTML=TROPHYV">';var _g=0;
function ICO(id){return '<img class="ico" alt="" src="art/'+id+'.png" onerror="this.outerHTML=ICOV(\''+id+'\')">'}
function ICOV(id){var k='g'+(++_g),d='';
  var G=function(a,b){return '<defs><linearGradient id="'+k+'" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="'+a+'"/><stop offset="1" stop-color="'+b+'"/></linearGradient></defs>'};
  var gl='<ellipse cx="22" cy="18" rx="9" ry="5" fill="#fff" opacity=".35" transform="rotate(-25 22 18)"/>';
  if(id=='physiology')d=G('#ff7a7a','#c4162a')+'<path d="M32 57C10 41 5 29 5 21 5 13 11 8 19 8c6 0 11 3 13 8 2-5 7-8 13-8 8 0 14 5 14 13 0 8-5 20-27 36z" fill="url(#'+k+')" stroke="#8c0f1f" stroke-width="1.5"/>'+gl+'<path d="M8 32h12l4-8 6 16 5-12 3 4h18" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>';
  else if(id=='medterm')d=G('#d58cff','#7a2bc7')+'<path d="M29 8v22c0 6-4 8-4 14-1 8-9 12-15 7-5-5-3-18 3-30 3-7 9-13 16-13z" fill="url(#'+k+')" stroke="#4d1a85" stroke-width="1.5"/><path d="M35 8v22c0 6 4 8 4 14 1 8 9 12 15 7 5-5 3-18-3-30-3-7-9-13-16-13z" fill="url(#'+k+')" stroke="#4d1a85" stroke-width="1.5"/><path d="M32 4v20M32 24l-8 8M32 24l8 8" stroke="#fff" stroke-width="2.4" stroke-linecap="round" fill="none"/>'+gl;
  else if(id=='english')d=G('#6fc0ff','#1565c0')+'<path d="M8 10h48a4 4 0 0 1 4 4v28a4 4 0 0 1-4 4H30l-12 10V46H8a4 4 0 0 1-4-4V14a4 4 0 0 1 4-4z" fill="url(#'+k+')" stroke="#0d3f7f" stroke-width="1.5"/><text x="32" y="38" text-anchor="middle" font-family="sans-serif" font-weight="800" font-size="26" fill="#fff">Aa</text>';
  else if(id=='anatomy')d=G('#ff9fb5','#e0457b')+'<path d="M32 7C21 5 11 11 11 22 6 26 7 36 13 40c0 8 8 15 17 13h4c9 2 17-5 17-13 6-4 7-14 2-18 0-11-10-17-21-15z" fill="url(#'+k+')" stroke="#a02356" stroke-width="1.5"/><path d="M32 8v44M32 20c-6 0-10 4-10 8M32 32c-6 0-10 4-9 9M32 20c6 0 10 4 10 8M32 32c6 0 10 4 9 9" fill="none" stroke="#fff" stroke-width="2" opacity=".75" stroke-linecap="round"/>'+gl;
  else if(id=='biochem')d=G('#7be08a','#2a9d3e')+'<path d="M25 6h14v4h-3v16l14 24c3 5 0 9-5 9H19c-5 0-8-4-5-9l14-24V10h-3z" fill="#e8f7ff" stroke="#1d6f2d" stroke-width="2"/><path d="M19 42h26l5 8c2 4 0 7-4 7H18c-4 0-6-3-4-7z" fill="url(#'+k+')"/><circle cx="27" cy="48" r="2.4" fill="#fff" opacity=".8"/><circle cx="35" cy="45" r="1.8" fill="#fff" opacity=".8"/><circle cx="38" cy="51" r="2.2" fill="#fff" opacity=".8"/>';
  else if(id=='micro')d=G('#5ee6d2','#00796b')+'<g transform="rotate(-30 32 32)"><rect x="10" y="22" width="44" height="20" rx="10" fill="url(#'+k+')" stroke="#00453d" stroke-width="1.5"/></g><g stroke="#00796b" stroke-width="2.4" stroke-linecap="round" fill="none"><path d="M10 40c-4 2-5 5-3 8M16 46c-3 3-3 6-1 9M52 14c4-2 5-5 3-8M46 8c3-3 6-3 8-1"/></g><ellipse cx="26" cy="26" rx="8" ry="3.5" fill="#fff" opacity=".4" transform="rotate(-30 26 26)"/>';
  else d=G('#9aa9ff','#3949ab')+'<rect x="6" y="6" width="52" height="52" rx="10" fill="#fff" stroke="#2a3585" stroke-width="1.5"/><rect x="14" y="36" width="9" height="16" rx="2" fill="url(#'+k+')"/><rect x="27" y="26" width="9" height="26" rx="2" fill="url(#'+k+')"/><rect x="40" y="14" width="9" height="38" rx="2" fill="url(#'+k+')"/><path d="M12 30l14-10 10 6 16-16" fill="none" stroke="#ff7043" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>';
  return '<svg class="ico" viewBox="0 0 64 64" aria-hidden="true">'+d+'</svg>'}
var BG={physiology:['#ffe3e6','#ffc7cf'],medterm:['#f1e3ff','#dfc4ff'],english:['#e0efff','#c4defc'],anatomy:['#fff0d9','#ffd9a8'],biochem:['#e1f7e3','#bfeac4'],micro:['#d8f6f1','#b4ece2'],stats:['#e3e6ff','#c7cdfb']};
function totalCh(){var n=0;for(var k in SUMM)n+=SUMM[k].chapters.length;return n}
var seen=LS.get('seen',{});
function seenCount(){return Object.keys(seen).length}
function ringSvg(p){var r=40,c=2*Math.PI*r;return '<svg viewBox="0 0 96 96"><circle cx="48" cy="48" r="'+r+'" fill="none" stroke="rgba(255,255,255,.22)" stroke-width="9"/><circle cx="48" cy="48" r="'+r+'" fill="none" stroke="#3be6a0" stroke-width="9" stroke-linecap="round" stroke-dasharray="'+(c*p/100).toFixed(1)+' '+c.toFixed(1)+'"/></svg>'}
function home(){
  setTitle('Medical Study');stack=[];document.body.classList.add('dark');
  var tot=totalCh(),sn=seenCount(),pc=tot?Math.min(100,Math.round(sn/tot*100)):0;
  var lastv=LS.get('last',null),lastH='';
  if(lastv&&SUMM[lastv.id]&&SUMM[lastv.id].chapters[lastv.ci]){var lc=SUMM[lastv.id].chapters[lastv.ci];lastH='<div class="glass last" onclick="summCh(\''+lastv.id+'\','+lastv.ci+',\''+lastv.lang+'\')">'+ICO(lastv.id)+'<div style="flex:1"><small>آخر ما ذاكرته</small><b dir="auto">'+esc(lc.en_title)+'</b><small>'+esc(meta(lastv.id).ar)+'</small></div><span class="ch" style="width:30px;height:30px;border-radius:50%;background:#2c4fd0;display:flex;align-items:center;justify-content:center"><i class="ic i-back" style="width:14px;height:14px;background-color:#fff"></i></span></div>'}
  var list=META.slice().sort(function(a,b){return a.date<b.date?-1:1});
  var nxt=list.filter(function(m){return days(m.date)>=0})[0]||list[0];
  var h='<div class="hero"><img class="heroart" alt="" src="art/hero.png" onerror="this.remove()"><div class="hrow"><div class="tt"><b>Medical Study</b><span>Learn · Revise · Excel</span></div><div class="ring">'+ringSvg(pc)+'<div class="pc">'+pc+'%<small>تقدمك</small></div></div></div>'+
  '<div class="glass"><h4>وصول سريع</h4><div class="qa">'+
  '<button onclick="document.getElementById(\'sl\').scrollIntoView({behavior:\'smooth\'})"><i class="ic i-book"></i>المواد والشرح</button>'+
  '<button onclick="connView()"><i class="ic i-link"></i>الربط بين المواد</button>'+
  '<button onclick="startQuiz(\''+nxt.id+'\')"><i class="ic i-pencil"></i>اختبار المادة</button>'+
  '<button onclick="go(\'dict\')"><i class="ic i-dict"></i>الترجمة الطبية</button>'+
  '<button onclick="go(\'saved\')"><i class="ic i-star"></i>المصطلحات المحفوظة</button>'+
  '<button onclick="startQuiz(null)"><i class="ic i-trophy"></i>اختبار شامل</button></div></div>'+lastH+'</div>'+
  '<div class="sub-h" id="sl">المواد (بترتيب الامتحانات)</div><div class="slist">';
  list.forEach(function(m){var d=days(m.date),nc=(SUMM[m.id]||{chapters:[]}).chapters.length,nq=(QUIZ[m.id]||[]).length,bg=BG[m.id]||['#eee','#ddd'];
    h+='<div class="sc" style="--c:'+m.color+';--bg1:'+bg[0]+';--bg2:'+bg[1]+'" onclick="subject(\''+m.id+'\')"><div class="bd"><b>'+(d>0?d:(d==0?'اليوم':'تم'))+'</b><small>'+(d>0?'يوم':'')+'</small></div>'+ICO(m.id)+'<div class="t"><b>'+m.ar+'</b><small>'+m.en+'</small><small>'+nc+' chapters . '+nq+' questions</small></div><span class="ch"><i class="ic i-back" style="width:14px;height:14px;background-color:#fff"></i></span></div>'});
  h+='</div><button class="upd" onclick="checkUpd(true)"><i class="ic i-refresh"></i> البحث عن تحديثات</button><button class="upd" onclick="aboutView()"><i class="ic i-cube"></i> مصادر النماذج ثلاثية الأبعاد</button>';
  $('main').innerHTML=h;window.scrollTo(0,0)}
function subjectsView(){setTitle('المواد الدراسية');stack=[];document.body.classList.add('dark');var list=META.slice().sort(function(a,b){return a.date<b.date?-1:1});var h='<div class="wrap"><div class="hero2">'+ICO('anatomy')+'<div><b>المواد الدراسية</b><small>اختر مادة لفتح ملخصاتها واختباراتها ومواردها</small></div></div>';list.forEach(function(m){var nc=(SUMM[m.id]||{chapters:[]}).chapters.length,nq=(QUIZ[m.id]||[]).length,bg=BG[m.id]||['#eee','#ddd'];h+='<div class="sc" style="--c:'+m.color+';--bg1:'+bg[0]+';--bg2:'+bg[1]+'" onclick="subject(\''+m.id+'\',\'subjects\')"><div class="bd"><b>'+nc+'</b><small>فصل</small></div>'+ICO(m.id)+'<div class="t"><b>'+esc(m.ar)+'</b><small>'+esc(m.en)+'</small><small>'+nq+' سؤال متاح</small></div><span class="ch"><i class="ic i-back" style="width:14px;height:14px;background-color:#fff"></i></span></div>'});$('main').innerHTML=h+'</div>';window.scrollTo(0,0)}
function subject(id,returnView){
  var m=meta(id);setTitle(m.ar,true);stack=[returnView=='subjects'?subjectsView:home];
  var q=QUIZ[id]||[],sc=score[id];
  var h='<div class="wrap" style="--c:'+m.color+'"><div class="hero2">'+ICO(id)+'<div><b dir="ltr">'+m.en+'</b><small>الامتحان: '+m.date+' (باقي '+days(m.date)+' يوم)</small></div></div><div class="grid">'+
  (SUMM[id]?'<button class="btn" style="background:#00897b" onclick="summList(\''+id+'\')"><i class="ic i-book"></i> الفصول والشرح المبسط<br><small>ملخص + رسومات + اختبار لكل فصل</small></button>':'')+
  (q.length?'<button class="btn" style="background:#43a047" onclick="startQuiz(\''+id+'\')"><i class="ic i-pencil"></i> اختبار ('+q.length+' سؤال)'+(sc?'<br><small>آخر نتيجة '+sc+'</small>':'')+'</button>':'<button class="btn" style="background:#8e24aa" onclick="qpages(\''+id+'\')"><i class="ic i-pencil"></i> صفحات الأسئلة</button>')+
  (SUMM[id]?'<button class="btn o" onclick="quickRev(\''+id+'\')"><i class="ic i-bolt"></i> المراجعة السريعة</button>':'<button class="btn o" onclick="reader(\''+id+'\','+m.last+')"><i class="ic i-bolt"></i> المراجعة السريعة</button>')+
  (id=='anatomy'?'<button class="btn" style="background:#3949ab" onclick="open3d()"><i class="ic i-cube"></i> نماذج ثلاثية الأبعاد<br><small>هيكل عظمي • عضلات • أعضاء</small></button>':'')+
  '<button class="btn o" onclick="savedView(\''+id+'\')"><i class="ic i-star"></i> كلماتي ('+nSaved(id)+')</button>'+
  '<button class="btn o" style="--c:#78909c" onclick="reader(\''+id+'\',LS.get(\'pos_'+id+'\',0))"><i class="ic i-list"></i> الملف الأصلي (صور الصفحات)</button></div>'
+prog(id);
  $('main').innerHTML=h+'</div>';window.scrollTo(0,0)}
function bidiAr(l){return esc(l).replace(/\(?[A-Za-z0-9][A-Za-z0-9 \-\/%+.,'()\u2192=&;:]*[A-Za-z0-9%)]|[A-Za-z0-9]/g,function(m){return '<bdi dir="ltr" class="lt'+(m.length<=60?' nw':'')+'">'+m+'</bdi>'})}
function quickRev(id){var m=meta(id),chs=(SUMM[id]||{}).chapters||[];setTitle(m.ar+' - مراجعة سريعة',true);stack=[function(){subject(id)}];
  var h='<div class="wrap bk" style="--c:'+m.color+'"><div class="hero2" style="direction:rtl">'+ICO(id)+'<div><b>مراجعة سريعة</b><small>أهم الحفظ والعناوين لكل فصل</small></div></div>';
  chs.forEach(function(c,ci){var hooks=[];(c.ar||[]).forEach(function(s){(s.lines||[]).forEach(function(l){if(/^(احفظها|احفظ|Memory)/.test(l))hooks.push(l)})});
    h+='<div class="chap"><span class="pill" onclick="summCh(\''+id+'\','+ci+',\'ar\')">'+esc(c.ar_title)+'</span></div>';
    if(hooks.length)hooks.forEach(function(l){h+='<div class="ln hook" dir="rtl"><span>'+bidiAr(l)+'</span></div>'});
    else{(c.ar||[]).forEach(function(s){h+='<div class="ln" dir="rtl"><span>'+bidiAr(s.h)+'</span></div>'})}});
  $('main').innerHTML=h+'</div>'}
function pageList(id){var m=meta(id);setTitle(m.ar+' - الصفحات',true);stack=[function(){subject(id)}];
  var h='<div class="wrap" style="--c:'+m.color+'">';for(var i=0;i<m.pages;i++)h+='<span class="chip" onclick="reader(\''+id+'\','+i+')">'+(i+1)+'</span>';$('main').innerHTML=h+'</div>'}
function qpages(id){var m=meta(id);setTitle(m.ar+' - الأسئلة',true);stack=[function(){subject(id)}];
  var h='<div class="wrap" style="--c:'+m.color+'"><p>صفحات فيها أسئلة وإجابات:</p>';m.quizPages.forEach(function(i){h+='<span class="chip" onclick="reader(\''+id+'\','+i+')">'+(i+1)+'</span>'});$('main').innerHTML=h+'</div>'}
/* reader */
var phrase=false,selA=null,curSub=null,curCh=null;
function reader(id,start){
  var m=meta(id);curSub=id;curCh=null;setTitle(m.ar,true);stack=[function(){subject(id)}];
  var h='<div style="--c:'+m.color+';padding:8px"><span class="tgl" id="tg" onclick="togglePhrase()">تحديد عبارة: '+(phrase?'شغال':'مقفول')+'</span> <small style="color:#888">اضغط على كلمة إنجليزي</small>';
  for(var i=0;i<m.pages;i++){var n=('0'+(i+1)).slice(-2);
    h+='<div class="pgn">'+(i+1)+' / '+m.pages+'</div><div class="pg" id="p'+i+'" data-i="'+i+'"><img loading="lazy" src="/pages/'+id+'-'+n+'.webp"></div>'}
  $('main').innerHTML=h+'</div>';
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting&&!e.target.dataset.d){e.target.dataset.d=1;overlay(e.target,id)}})},{rootMargin:'400px'});
  document.querySelectorAll('.pg').forEach(function(p){io.observe(p)});
  setTimeout(function(){var el=$('p'+start);if(el)el.scrollIntoView()},60);
  var track=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting&&e.intersectionRatio>.5)LS.set('pos_'+id,+e.target.dataset.i)})},{threshold:[.5]});
  document.querySelectorAll('.pg').forEach(function(p){track.observe(p)})}
function togglePhrase(){phrase=!phrase;selA=null;clearSel();$('tg').className='tgl'+(phrase?' on':'');$('tg').textContent='تحديد عبارة: '+(phrase?'شغال (اضغط أول كلمة وآخر كلمة)':'مقفول')}
function clearSel(){document.querySelectorAll('.w.sel').forEach(function(e){e.classList.remove('sel')})}
function overlay(box,id){var i=+box.dataset.i,ws=WORDS[id][i]||[];
  ws.forEach(function(w,k){var d=document.createElement('div');d.className='w';d.dataset.k=k;
    d.style.cssText='left:'+(w[1]/10-.2)+'%;top:'+(w[2]/10-.2)+'%;width:'+((w[3]-w[1])/10+.4)+'%;height:'+((w[4]-w[2])/10+.4)+'%';
    d.onclick=function(e){e.stopPropagation();wordTap(box,ws,k)};box.appendChild(d)})}
function wordTap(box,ws,k){
  if(!phrase){clearSel();box.querySelector('[data-k="'+k+'"]').classList.add('sel');showWord(ws[k][0]);return}
  if(selA===null||selA.box!==box){clearSel();selA={box:box,k:k};box.querySelector('[data-k="'+k+'"]').classList.add('sel');return}
  var a=Math.min(selA.k,k),b=Math.max(selA.k,k),t=[];clearSel();
  for(var j=a;j<=b;j++){box.querySelector('[data-k="'+j+'"]').classList.add('sel');t.push(ws[j][0])}selA=null;showWord(t.join(' '))}
/* translate */
function norm(w){return w.toLowerCase().replace(/^[^a-z]+|[^a-z]+$/g,'')}
function look(w){w=norm(w);if(GL[w])return GL[w];
  var c=[];if(w.slice(-3)=='ies')c.push(w.slice(0,-3)+'y');if(w.slice(-2)=='es')c.push(w.slice(0,-2));if(w.slice(-1)=='s')c.push(w.slice(0,-1));
  if(w.slice(-2)=='ed'){c.push(w.slice(0,-2));c.push(w.slice(0,-1))}if(w.slice(-3)=='ing'){c.push(w.slice(0,-3));c.push(w.slice(0,-3)+'e')}if(w.slice(-2)=='ly')c.push(w.slice(0,-2));
  for(var i=0;i<c.length;i++)if(GL[c[i]])return GL[c[i]];return null}
var cbs={};window.__tr=function(id,r){if(cbs[id]){cbs[id](r);delete cbs[id]}};
function online(t,cb){if(cache[t])return cb(cache[t]);if(!window.Native){cb('');return}var id='t'+Date.now();
  var to=setTimeout(function(){if(cbs[id]){delete cbs[id];cb('')}},12000);
  cbs[id]=function(r){clearTimeout(to);if(r){cache[t]=r;LS.set('trcache',cache)}cb(r)};Native.translate(id,t)}
var curW='';
function showWord(t){t=t.replace(/\s+/g,' ').trim();curW=t;var multi=t.indexOf(' ')>0,off=multi?null:look(t);
  var s=$('sheet');s.style.display='block';var col=(curSub&&meta(curSub).color)||'#1e88e5';s.style.setProperty('--c',col);
  s.innerHTML='<div class="en">'+esc(t)+'</div><div class="ar" id="ar">'+(off?esc(off):'<small>جاري الترجمة...</small>')+'</div><small id="src">'+(off?'من القاموس المدمج (بدون إنترنت)':'')+'</small>'+
  '<div class="row"><button class="p" onclick="saveW()"><i class="ic i-star"></i> احفظ</button><button onclick="closeSheet()">إغلاق</button></div>';
  if(!off||multi)online(t,function(r){if(curW!=t)return;if(r){$('ar').textContent=r;$('src').textContent='ترجمة تلقائية (أونلاين) - ممكن تكون مش دقيقة 100%'}else if(!off){var parts=t.split(' ').map(function(w){return look(w)||'?'});$('ar').textContent=multi?parts.join(' • '):'مفيش ترجمة (محتاج إنترنت)';$('src').textContent=multi?'ترجمة كلمة بكلمة (بدون إنترنت)':''}})}
function closeSheet(){$('sheet').style.display='none';clearSel();selA=null}
function saveW(){var t=curW,a=$('ar').textContent;saved[t.toLowerCase()]={en:t,ar:a,s:curSub,c:curCh};LS.set('saved',saved);$('src').innerHTML='<i class="ic i-check"></i> اتحفظت في كلماتي'}

function searchView(){setTitle('بحث');stack=[];$('main').innerHTML='<div class="wrap"><input class="input-search" id="appq" type="search" placeholder="ابحث في المواد والفصول والمصطلحات" oninput="searchRun()"><div class="search-hint">بحث محلي في بيانات التطبيق — يعمل دون اتصال</div><div id="appresults"></div></div>';setTimeout(function(){if($('appq'))$('appq').focus()},80)}
function searchRun(){var q=$('appq').value.trim().toLowerCase(),h='',n=0;if(!q){$('appresults').innerHTML='';return}META.forEach(function(m){if((m.ar+' '+m.en).toLowerCase().indexOf(q)>=0){h+='<div class="card" onclick="subject(\''+m.id+'\',\'search\')"><div class="t"><b>'+esc(m.ar)+' · '+esc(m.en)+'</b><small>مادة دراسية</small></div></div>';n++}var chs=(SUMM[m.id]||{}).chapters||[];chs.forEach(function(c,i){if(n<30&&(c.ar_title+' '+c.en_title).toLowerCase().indexOf(q)>=0){h+='<div class="card" onclick="summCh(\''+m.id+'\','+i+',\'ar\')"><div class="t"><b>'+esc(c.ar_title)+'</b><small>'+esc(m.en)+' · '+esc(c.en_title)+'</small></div></div>';n++}})});var wc=0;for(var k in GL){if(wc>=20||n>=40)break;if(k.toLowerCase().indexOf(q)>=0||String(GL[k]).toLowerCase().indexOf(q)>=0){h+='<div class="item"><b dir="ltr">'+esc(k)+'</b><span>'+esc(GL[k])+'</span></div>';wc++;n++}}$('appresults').innerHTML=h||'<div class="card"><div class="t"><b>لا توجد نتائج مطابقة</b><small>جرّب كلمة أخرى بالعربية أو الإنجليزية</small></div></div>'}
function prefFont(v){document.body.classList.toggle('large-text',v=='large');LS.set('pref_font',v);settingsView()}
function prefMotion(v){document.body.classList.toggle('reduce-motion',v=='reduced');LS.set('pref_motion',v);settingsView()}
function settingsView(){setTitle('الإعدادات');stack=[];var f=LS.get('pref_font','normal'),m=LS.get('pref_motion','full');document.body.classList.toggle('large-text',f=='large');document.body.classList.toggle('reduce-motion',m=='reduced');$('main').innerHTML='<div class="wrap"><div class="hero2">'+ICO('stats')+'<div><b>إعدادات الدراسة</b><small>تفضيلات عرض تُحفظ على هذا الجهاز</small></div></div><div class="card" style="display:block"><div class="pref-title">حجم خط الشرح</div><div class="pref-row"><button class="'+(f=='normal'?'on':'')+'" onclick="prefFont(\'normal\')">عادي</button><button class="'+(f=='large'?'on':'')+'" onclick="prefFont(\'large\')">كبير</button></div><div class="pref-title">الحركة والانتقالات</div><div class="pref-row"><button class="'+(m=='full'?'on':'')+'" onclick="prefMotion(\'full\')">مفعّلة</button><button class="'+(m=='reduced'?'on':'')+'" onclick="prefMotion(\'reduced\')">تقليل الحركة</button></div></div><div class="card" style="display:block"><b>Medical Study</b><div class="sline">الإعدادات لا تمسح تقدمك أو كلماتك المحفوظة أو بيانات المواد.</div></div></div>'}
function dict(){setTitle('ترجمة');stack=[];
  $('main').innerHTML='<div class="wrap"><input class="s" id="q" placeholder="اكتب كلمة أو جملة إنجليزي..." oninput="dq()"><div id="res"></div></div>'}
var dt;function dq(){clearTimeout(dt);var v=$('q').value.trim(),r=$('res');if(!v){r.innerHTML='';return}
  var o=v.indexOf(' ')<0?look(v):null,h='';if(o)h+='<div class="item"><b>'+esc(v)+'</b><span>'+esc(o)+'</span></div>';
  if(v.indexOf(' ')<0){var n=norm(v),c=0;for(var k in GL){if(k.indexOf(n)==0&&k!=n&&c<25){h+='<div class="item"><b>'+esc(k)+'</b><span>'+esc(GL[k])+'</span></div>';c++}}}
  r.innerHTML=h;
  if(v.indexOf(' ')>0||!o)dt=setTimeout(function(){online(v,function(a){if($('q').value.trim()==v&&a)r.insertAdjacentHTML('afterbegin','<div class="item"><b>'+esc(v)+'</b><span>'+esc(a)+'<br><small>تلقائي (أونلاين)</small></span></div>')})},500)}
function savedView(sid,cid){sid=(typeof sid=='string')?sid:null;cid=(typeof cid=='string'&&cid)?cid:null;setTitle(sid?meta(sid).ar+' - كلماتي':'كلماتي',!!sid);stack=sid?[function(){cid?summCh(sid,chIdx(sid,cid),'ar'):subject(sid)}]:[];var ks=Object.keys(saved).filter(function(k){return (!sid||saved[k].s==sid)&&(!cid||saved[k].c==cid)}),h='<div class="wrap">'+(cid?'<div class="pgref">'+esc(chOf(sid,cid).en_title)+'</div>':'');
  if(!ks.length)h+='<p style="color:#777">لسه محفظتش كلمات. اضغط على كلمة في الملخص واختار <i class="ic i-star"></i> احفظ.</p>';
  else{h+='<button class="btn" style="width:100%;margin-bottom:10px" onclick="cards(\''+(sid||'')+'\',\''+(cid||'')+'\')"><i class="ic i-cards"></i> بطاقات مراجعة ('+ks.length+')</button>';
    ks.forEach(function(k){h+='<div class="item"><b>'+esc(saved[k].en)+'</b><span>'+esc(saved[k].ar)+' <a onclick="delW(\''+esc(k).replace(/'/g,'')+'\',\''+(sid||'')+'\',\''+(cid||'')+'\')"><i class="ic i-trash"></i></a></span></div>'})}
  $('main').innerHTML=h+'</div>'}
function delW(k,sid,cid){delete saved[k];LS.set('saved',saved);savedView(sid||undefined,cid||undefined)}
function chOf(id,cid){return SUMM[id].chapters.filter(function(c){return c.id==cid})[0]}
function chIdx(id,cid){return SUMM[id].chapters.findIndex(function(c){return c.id==cid})}
function cards(sid,cid){sid=sid||null;cid=cid||null;var ks=Object.keys(saved).filter(function(k){return (!sid||saved[k].s==sid)&&(!cid||saved[k].c==cid)}).sort(function(){return Math.random()-.5}),i=0,sh=false;stack=[function(){savedView(sid,cid)}];setTitle('بطاقات',true);
  function draw(){if(i>=ks.length){$('main').innerHTML='<div class="wrap big"><i class="ic i-star"></i><p style="font-size:18px">خلصت البطاقات</p></div>';return}var w=saved[ks[i]];
    $('main').innerHTML='<div class="wrap"><div class="card" style="--c:#fb8c00;min-height:180px;justify-content:center;text-align:center" onclick="window.__f()"><div class="t"><b dir="ltr" style="font-size:26px">'+esc(w.en)+'</b><div style="font-size:24px;margin-top:14px">'+(sh?esc(w.ar):'اضغط لإظهار المعنى')+'</div></div></div><div class="row"><button class="p" onclick="window.__n()">التالية ←</button></div><p style="text-align:center;color:#999">'+(i+1)+' / '+ks.length+'</p></div>'}
  window.__f=function(){sh=!sh;draw()};window.__n=function(){i++;sh=false;draw()};draw()}
/* quiz */
function startQuiz(id,cid){var items=[];cid=cid||null;
  if(id&&cid){var cc=chOf(id,cid);items=(cc.q||[]).map(function(i){return QUIZ[id][i]})}else if(id)items=QUIZ[id].slice();else{for(var k in QUIZ)QUIZ[k].forEach(function(x){var y=Object.assign({},x);y.s=k;items.push(y)})}
  items.sort(function(){return Math.random()-.5});var n=cid?items.length:id?Math.min(items.length,20):20;items=items.slice(0,n);
  if(!items.length){$('main').innerHTML='<div class="wrap">مفيش أسئلة</div>';return}
  var i=0,ok=0,wrong=[];setTitle(id?meta(id).ar:'اختبار شامل',!!id);if(id&&cid)stack=[function(){summCh(id,chIdx(id,cid),'ar')}];else if(id)stack=[function(){subject(id)}];else stack=[];
  var t0=Date.now(),tmr=null;function fmt(){var s=Math.floor((Date.now()-t0)/1000);return ('0'+Math.floor(s/60)).slice(-2)+':'+('0'+s%60).slice(-2)}
  function draw(){if(i>=items.length){clearInterval(tmr);var r=ok+' / '+items.length;if(id&&!cid){score[id]=r;LS.set('score',score)}else if(cid){score[id+':'+cid]=r;LS.set('score',score)}
      document.body.classList.add('dark');var pc=Math.round(ok/items.length*100);
      var cf='';for(var k=0;k<18;k++)cf+='<i style="left:'+(k*5.5+2)+'%;animation-delay:'+(k%6*.25)+'s;background:'+['#ffd54f','#ff7043','#3be6a0','#64b5f6','#f06292'][k%5]+'"></i>';
      var h='<div class="res"><div class="confetti">'+cf+'</div>'+TROPHY+'<div class="ribbon">'+esc(id?meta(id).en:'Full Test')+'</div><div class="rbox"><div class="pcn">'+pc+'%</div><div class="ln2"><span style="color:#3be6a0">'+ok+' correct</span><span style="color:#ff8a80">'+(items.length-ok)+' wrong</span><span>'+fmt()+'</span></div></div>';
      h+='<div class="rb-row">'+(wrong.length?'<button class="rb" id="rv">Review</button>':'')+'<button class="rb v" onclick="startQuiz('+(id?"'"+id+"'":'null')+(cid?",'"+cid+"'":'')+')">Retry</button></div><div id="wl" style="margin-top:14px"></div></div>';
      $('main').innerHTML=h;window.scrollTo(0,0);
      var rv=document.getElementById('rv');if(rv)rv.onclick=function(){var w='';wrong.forEach(function(x){w+='<div class="item" dir="auto" style="display:block;background:#fff;color:#111"><div>'+esc(x.q)+'</div><b style="color:#2e7d32">'+esc(x.t=='mcq'?x.o[x.a]:(x.a?'True':'False'))+'</b></div>'});document.getElementById('wl').innerHTML=w};return}
    var x=items[i],col=meta(x.s||id).color,h='<div class="wrap" style="--c:'+col+'"><div class="qtop"><span class="chip2" id="tm">'+fmt()+'</span><span class="chip2">'+(i+1)+' / '+items.length+'</span></div><div class="prog"><i style="width:'+(i/items.length*100)+'%"></i></div><div class="qcard"><span class="pill">Question '+(i+1)+'</span><div class="q" id="qq" dir="auto">'+esc(x.q)+'</div></div>';
    if(x.t=='mcq')x.o.forEach(function(o,j){h+='<button class="opt" dir="auto" data-l="'+'ABCD'[j]+'" data-j="'+j+'">'+esc(o)+'</button>'});
    else h+='<button class="opt" data-l="" data-j="1">True <i class="ic i-check"></i></button><button class="opt" data-l="" data-j="0">False <i class="ic i-cross"></i></button>';
    $('main').innerHTML=h+'<div id="nx"></div></div>';clearInterval(tmr);tmr=setInterval(function(){var e=document.getElementById('tm');if(e)e.textContent=fmt()},1000);
    document.querySelectorAll('.opt').forEach(function(b){b.onclick=function(){var j=+b.dataset.j,corr=x.t=='mcq'?x.a:(x.a?1:0);
      document.querySelectorAll('.opt').forEach(function(o){o.onclick=null;if(+o.dataset.j==corr)o.classList.add('ok')});
      if(j==corr)ok++;else{b.classList.add('no');wrong.push(x)}
      $('nx').innerHTML='<button class="btn" style="width:100%;margin-top:8px">التالي ←</button>';$('nx').firstChild.onclick=function(){i++;draw();window.scrollTo(0,0)}}});
    document.querySelectorAll('.q').forEach(function(q){q.onclick=function(){}})}
  draw()}

function nSaved(id){var c=0;for(var k in saved)if(saved[k].s==id)c++;return c}
function prog(id){var m=meta(id),pos=LS.get('pos_'+id,0),pc=Math.round((pos+1)/m.pages*100);
  return '<div class="card" style="--c:'+m.color+'"><div class="t"><b>تقدمك في المادة</b><small>وصلت لصفحة '+(pos+1)+' من '+m.pages+(score[id]?' • آخر اختبار '+score[id]:'')+'</small><div class="prog"><i style="width:'+pc+'%"></i></div></div></div>'}
/* easy summaries */
function summList(id){var m=meta(id),chs=(SUMM[id]||{}).chapters||[];setTitle(m.ar+' - الشرح المبسط',true);stack=[function(){subject(id)}];
  var h='<div class="wrap" style="--c:'+m.color+'"><div class="hero2">'+ICO(id)+'<div><b>'+m.ar+'</b><small>'+chs.length+' فصول . كل فصل له ملخص واختبار وكلمات</small></div></div>';
  chs.forEach(function(c,i){h+='<div class="sc" style="--c:'+m.color+';--bg1:'+(BG[id]||['#eee','#ddd'])[0]+';--bg2:'+(BG[id]||['#eee','#ddd'])[1]+'" onclick="summCh(\''+id+'\','+i+',\'en\')"><div class="bd"><b>'+(i+1)+'</b>'+(seen[id+':'+c.id]?'<small>تمت</small>':'')+'</div><div class="t"><b>'+c.ar_title+'</b><small>'+esc(c.en_title)+'</small><small>'+(c.q||[]).length+' questions</small></div><span class="ch"><i class="ic i-back" style="width:14px;height:14px;background-color:#fff"></i></span></div>'});
  $('main').innerHTML=h+'</div>';window.scrollTo(0,0)}
function summCh(id,ci,lang){var m=meta(id),c=SUMM[id].chapters[ci];lang=lang||'ar';curSub=id;curCh=c.id;setTitle(m.ar,true);stack=[function(){summList(id)}];
  var sec=c[lang]||[];
  seen[id+':'+c.id]=1;LS.set('seen',seen);LS.set('last',{id:id,ci:ci,lang:lang});
  var tc=SUMM[id].chapters.length,bgc=BG[id]||['#eee','#ddd'];
  var h='<div class="wrap bk"'+(lang=='en'?' style="direction:ltr"':'')+'><div class="hero2" style="direction:rtl;--c:'+m.color+'">'+ICO(id)+'<div><b dir="ltr">'+esc(m.en)+'</b><small>Chapter '+(ci+1)+' / '+tc+'</small></div></div><div class="row" style="margin-bottom:12px"><button class="'+(lang=='ar'?'p':'')+'" onclick="summCh(\''+id+'\','+ci+',\'ar\')">عربي مبسط</button><button class="'+(lang=='en'?'p':'')+'" onclick="summCh(\''+id+'\','+ci+',\'en\')">English</button></div>';
  h+='<div class="chap"><span class="pill">'+esc(lang=='ar'?c.ar_title:c.en_title)+'</span></div><span class="pgref">'+esc(lang=='ar'?c.en_title:c.ar_title)+' • صفحات '+(c.pages[0]+1)+'-'+(c.pages[1]+1)+' في الملف</span>';
  var nq=(c.q||[]).length,nw=Object.keys(saved).filter(function(k){return saved[k].s==id&&saved[k].c==c.id}).length,sc=score[id+':'+c.id];
  h+='<div class="cbar">'+(nq?'<button onclick="startQuiz(\''+id+'\',\''+c.id+'\')"><i class="ic i-pencil"></i> اختبار الفصل<br><small>'+nq+' سؤال'+(sc?' • '+sc:'')+'</small></button>':'')+'<button onclick="savedView(\''+id+'\',\''+c.id+'\')"><i class="ic i-star"></i> كلمات الفصل<br><small>'+nw+'</small></button><button onclick="cards(\''+id+'\',\''+c.id+'\')"><i class="ic i-cards"></i> مراجعة<br><small>بطاقات</small></button></div>';
  sec.forEach(function(s){h+='<h3 class="sec">'+esc(s.h)+'</h3>';
    if(s.fig)h+='<div class="fig">'+s.fig+(s.cap?'<div class="cap">'+esc(s.cap)+'</div>':'')+'</div>';
    if(s.table){h+='<table class="tb" dir="auto"><tr>';s.table.head.forEach(function(x){h+='<th>'+esc(x)+'</th>'});h+='</tr>';
      s.table.rows.forEach(function(r){h+='<tr>';r.forEach(function(x){h+='<td>'+esc(x)+'</td>'});h+='</tr>'});h+='</table>'}
    (s.lines||[]).forEach(function(l){var hook=/^(احفظها|احفظ|Memory)/.test(l);h+='<div class="ln'+(hook?' hook':'')+'" dir="'+(lang=='ar'?'rtl':'ltr')+'">'+'<span>'+(lang=='en'?twrap(l):bidiAr(l))+'</span></div>'})});
  h+='<button class="btn o" style="--c:#00897b;width:100%;margin-top:14px" onclick="reader(\''+id+'\','+c.pages[0]+')"><i class="ic i-book"></i> افتح صفحات الفصل في الملف</button>';
  h+='<div class="pgbar" style="direction:ltr"><button '+(ci>0?'onclick="summCh(\''+id+'\','+(ci-1)+',\''+lang+'\')"':'disabled')+'><i class="ic i-back"></i> Prev</button><span>'+(ci+1)+' / '+tc+'</span><button '+(ci<tc-1?'onclick="summCh(\''+id+'\','+(ci+1)+',\''+lang+'\')"':'disabled')+'>Next <i class="ic i-fwd"></i></button></div>';
  $('main').innerHTML=h+'</div>';
  document.querySelectorAll('.fig svg text').forEach(function(t){t.style.cursor='pointer';t.addEventListener('click',function(){showWord(t.textContent.trim())})});
  window.scrollTo(0,0)}
function twrap(l){return esc(l).replace(/[A-Za-z][A-Za-z'-]{2,}/g,function(w){return '<span class="tw" data-w="'+w+'">'+w+'</span>'})}
document.addEventListener('click',function(e){var t=e.target;if(t.classList&&t.classList.contains('tw'))showWord(t.dataset.w)});
/* 3D viewer */
function open3d(){var m=meta('anatomy');setTitle('تشريح ثلاثي الأبعاد',true);stack=[function(){subject('anatomy')}];
  $('main').innerHTML='<iframe src="/3d/index.html" style="position:fixed;top:64px;left:0;right:0;bottom:56px;width:100%;border:0"></iframe>'}
function aboutView(){setTitle('مصادر النماذج 3D',true);stack=[home];
  $('main').innerHTML='<div class="wrap"><div class="card" style="--c:#3949ab;display:block"><b>النماذج ثلاثية الأبعاد</b><div class="sline" dir="auto">Models: Z-Anatomy - z-anatomy.com - License CC BY-SA 4.0</div><div class="sline" dir="auto">Source data: BodyParts3D, The Database Center for Life Science (DBCLS), Japan - CC BY-SA 2.1 JP</div><div class="sline" dir="auto">3D engine: three.js - MIT License</div><div class="sline" dir="auto">Viewer adapted from anatomi-simulatoru by Dr. Murat Altun - MIT License</div></div><div class="card" style="--c:#00897b;display:block"><b>الشرح المبسط</b><div class="sline">مكتوب من محتوى ملفات المذاكرة بتاعتك، بأسلوب أسهل: جمل قصيرة وأمثلة من الحياة اليومية.</div></div></div>'}
/* connections */
function connView(sid){sid=(typeof sid=='string')?sid:null;setTitle(sid?'الربط: '+meta(sid).ar:'الربط بين المواد',!!sid);stack=sid?[function(){subject(sid)}]:[];
  var h='<div class="wrap"><p style="margin:0 0 12px;color:#666">مواضيع مشتركة بين المواد. اضغط على أي مادة تروح لجزئها.</p>';
  CONN.forEach(function(t,ti){if(sid&&!t.items.some(function(x){return x.s==sid}))return;
    h+='<div class="card cc" style="--c:#8e24aa;display:block"><b style="font-size:17px">'+t.ic+' '+t.ar+'</b> <small dir="ltr" style="color:#777">'+t.en+'</small>';
    t.items.forEach(function(x){var m=meta(x.s);h+='<div class="lk" style="--c:'+m.color+'" onclick="goConn(\''+x.s+'\','+x.p+','+ti+')"><span class="dot"></span><span><b>'+m.ar+'</b> <small dir="ltr">p.'+(x.p+1)+'</small><br><small dir="ltr" style="color:#555">'+esc(x.t)+'</small></span></div>'});
    h+='</div>'});
  $('main').innerHTML=h+'</div>';window.scrollTo(0,0)}
function goConn(s,p,ti){var back=function(){connView()};reader(s,p);stack=[back]}
/* updates */
function msg(t){var d=document.createElement('div');d.className='toast';d.textContent=t;document.body.appendChild(d);setTimeout(function(){d.remove()},3500)}
function sha(buf){return crypto.subtle.digest('SHA-256',buf).then(function(h){return Array.prototype.map.call(new Uint8Array(h),function(b){return('0'+b.toString(16)).slice(-2)}).join('')})}
function checkUpd(manual){var url=LS.get('upd_url','https://raw.githubusercontent.com/a7hmed3tef287-svg/nursing-app-updates/main/manifest.json');
  if(!url){if(manual)msg('نظام التحديث جاهز لكن لسه مفيش رابط تحديثات متضبط');return}
  var base=url.replace(/[^\/]*$/,'');
  fetch(url+(url.indexOf('?')<0?'?':'&')+'t='+Date.now()).then(function(r){if(r.status===404)return null;return r.json()}).then(function(mf){
    if(!mf){if(manual)msg('مفيش تحديثات متاحة دلوقتي');return}
    if(mf.apk&&mf.apk.v>APPV){LS.set('apk_new',mf.apk);showApk()}
    var cur=LS.get('upd_v',0);if(mf.v<=Math.max(cur,BUILTIN_V)){if(manual)msg('أنت على آخر تحديث');return}
    var names=Object.keys(mf.files||{});var got={};
    return Promise.all(names.map(function(n){return fetch((mf.base||base)+n).then(function(r){return r.arrayBuffer()}).then(function(b){
      var chk=(mf.files[n]&&mf.files[n].sha256)?sha(b).then(function(h){if(h!=mf.files[n].sha256)throw new Error('bad hash '+n)}):Promise.resolve();
      return chk.then(function(){got[n]=JSON.parse(new TextDecoder().decode(b))})})})).then(function(){
        names.forEach(function(n){LS.set('upd_'+n,got[n])});LS.set('upd_v',mf.v);msg('تم تحديث المحتوى');setTimeout(function(){location.reload()},900)})
  }).catch(function(e){if(manual)msg('تعذر التحديث، جرّب لاحقا')})}
function showApk(){var a=LS.get('apk_new',null);if(!a||a.v<=APPV)return;var d=$('apkb');if(!d){d=document.createElement('div');d.id='apkb';document.body.insertBefore(d,$('main'))}
  d.innerHTML='<div class="card" style="--c:#e53935;margin:10px 14px"><div class="t"><b>نسخة جديدة من التطبيق</b><small>اضغط للتحميل ثم ثبّتها فوق القديمة</small></div><button class="btn" style="padding:10px" onclick="window.open(LS.get(\'apk_new\',{}).url,\'_blank\')">تحميل</button></div>'}
setTimeout(showApk,800);
