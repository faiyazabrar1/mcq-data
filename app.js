
(function(){
var scr=document.currentScript;
if(!scr){var ss=document.getElementsByTagName("script");for(var q=ss.length-1;q>=0;q--){if((ss[q].src||"").indexOf("app.js")>-1){scr=ss[q];break}}}
var BASE=(scr&&scr.src)?scr.src.replace(/[^\/]*$/,""):"";
var CSS=".mq{--p:#4f46e5;--ink:#1f2937;--mute:#6b7280;--line:#e5e7eb;max-width:760px;margin:16px auto;padding:14px;background:#f1f2fb;border-radius:22px;color:var(--ink);font-family:\"Hind Siliguri\",\"Noto Sans Bengali\",system-ui,sans-serif;font-size:16px;line-height:1.6;text-align:left}\n.mq *{box-sizing:border-box;font-family:inherit}\n.mq button{font:inherit;cursor:pointer;margin:0;-webkit-appearance:none;appearance:none}\n.mq h2,.mq h3,.mq p{margin:0;padding:0}\n.mq-hero{background:linear-gradient(135deg,#4f46e5,#7c3aed);color:#fff;border-radius:16px;padding:18px;margin-bottom:14px}\n.mq-hero h2{color:#fff;font-size:1.35rem;font-weight:700;line-height:1.35}\n.mq-hero p{margin-top:4px;opacity:.88;font-size:.92rem}\n.mq-back{background:none;border:0;color:var(--p);font-weight:600;font-size:.95rem;padding:2px 0 10px}\n.mq-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:12px}\n.mq-sub{display:flex;align-items:center;gap:12px;text-align:left;border:0;background:#fff;border-radius:16px;padding:14px;box-shadow:0 1px 3px rgba(0,0,0,.08);border-left:6px solid var(--c);color:var(--ink)}\n.mq-sub:hover,.mq-ch:hover{box-shadow:0 4px 12px rgba(79,70,229,.18)}\n.mq-ic{width:46px;height:46px;border-radius:14px;display:flex;align-items:center;justify-content:center;font-size:1.5rem;background:var(--c);background:color-mix(in srgb,var(--c) 15%,#fff);flex:none}\n.mq-sub b{display:block;font-size:1.02rem;font-weight:600;line-height:1.35}\n.mq-sub small{color:var(--mute);font-size:.85rem}\n.mq-list{display:flex;flex-direction:column;gap:9px}\n.mq-ch{display:flex;align-items:center;gap:12px;width:100%;text-align:left;border:0;background:#fff;border-radius:14px;padding:12px 14px;box-shadow:0 1px 3px rgba(0,0,0,.08);color:var(--ink)}\n.mq-ch .n{width:38px;height:38px;border-radius:50%;background:var(--c);color:#fff;font-weight:700;display:flex;align-items:center;justify-content:center;flex:none}\n.mq-ch .t{flex:1;font-weight:500;line-height:1.4}\n.mq-ch .g{color:var(--p);font-size:.85rem;font-weight:600;white-space:nowrap}\n.mq-ch.off{opacity:.55;box-shadow:none;cursor:default}\n.mq-ch.off .n{background:#9ca3af}\n.mq-ch.off .g{color:var(--mute);font-weight:400}\n.mq-sh{display:flex;align-items:center;gap:8px;margin:0 0 12px;font-size:.93rem;color:var(--mute)}\n.mq-card{background:#fff;border-radius:16px;padding:18px;box-shadow:0 1px 3px rgba(0,0,0,.08)}\n.mq-meta{color:var(--mute);font-size:.86rem;margin-bottom:8px}\n.mq-bar{height:8px;background:#e5e7eb;border-radius:4px;overflow:hidden;margin-bottom:14px}\n.mq-bar i{display:block;height:100%;background:linear-gradient(90deg,#4f46e5,#7c3aed);border-radius:4px;transition:width .3s}\n.mq-timer{display:flex;align-items:center;gap:10px;margin:0 0 14px}\n.mq-timer span{font-weight:700;min-width:84px;font-size:.98rem}\n.mq-tbar{flex:1;height:10px;background:#e5e7eb;border-radius:5px;overflow:hidden}\n.mq-tbar i{display:block;height:100%;width:100%;background:#16a34a;border-radius:5px}\n.mq-tout{background:#fdecec;color:#b91c1c;font-weight:600;border-radius:10px;padding:8px 12px;margin:0 0 14px}\n.mq-stem{background:#eef0ff;border-left:4px solid var(--p);border-radius:10px;padding:10px 12px;margin-bottom:14px;white-space:pre-line}\n.mq-qb{margin-bottom:6px}\n.mq-qb+.mq-qb{border-top:2px dashed #e5e7eb;padding-top:14px;margin-top:8px}\n.mq-qn{color:var(--p);font-weight:700;font-size:.88rem;margin-bottom:2px}\n.mq-q{font-size:1.1rem;font-weight:600;margin-bottom:14px;white-space:pre-line;line-height:1.7}\n.mq-opt{display:flex;align-items:center;gap:12px;width:100%;text-align:left;background:#fff;color:var(--ink);border:2px solid var(--line);border-radius:12px;padding:11px 13px;margin-bottom:10px}\n.mq-opt:hover{border-color:#a5b4fc;background:#f5f6ff}\n.mq-l{width:30px;height:30px;border-radius:50%;background:#eef0ff;color:var(--p);font-weight:700;font-size:.9rem;display:flex;align-items:center;justify-content:center;flex:none}\n.mq-opt.ok{border-color:#16a34a;background:#e8f8ee}\n.mq-opt.ok .mq-l{background:#16a34a;color:#fff}\n.mq-opt.bad{border-color:#dc2626;background:#fdecec}\n.mq-opt.bad .mq-l{background:#dc2626;color:#fff}\n.mq-opt[disabled]{cursor:default}\n.mq-fb{font-weight:600;margin:2px 0 10px}\n.mq-btn{background:linear-gradient(135deg,#4f46e5,#7c3aed);color:#fff;border:0;border-radius:12px;padding:12px 26px;font-weight:600;font-size:1rem;margin-top:6px}\n.mq-btn.alt{background:#fff;color:var(--p);border:2px solid var(--p)}\n.mq-score{text-align:center;padding:10px 0 6px}\n.mq-ring{width:130px;height:130px;border-radius:50%;margin:0 auto 10px;display:flex;align-items:center;justify-content:center;background:conic-gradient(#4f46e5 calc(var(--pc)*1%),#e5e7eb 0)}\n.mq-ring span{width:100px;height:100px;border-radius:50%;background:#fff;display:flex;align-items:center;justify-content:center;font-size:1.6rem;font-weight:700}\n.mq-wrong{border-left:4px solid #dc2626;background:#fff;border-radius:10px;padding:10px 12px;margin:0 0 10px;font-size:.95rem;white-space:pre-line}\n.mq-msg{background:#fff;border-radius:14px;padding:16px}";
var sty=document.createElement("style");sty.appendChild(document.createTextNode(CSS));document.head.appendChild(sty);
var USE_TIMER=true,TIME_FIRST=30,TIME_NEXT=40,SUBJECTS=[];
var root=document.getElementById("mcqApp");
if(!root){return}
var LET=["\u0995","\u0996","\u0997","\u0998"],DG=["\u09e6","\u09e7","\u09e8","\u09e9","\u09ea","\u09eb","\u09ec","\u09ed","\u09ee","\u09ef"];
var st={view:"home",sub:null,ch:0,qs:[],pages:[],p:0,ans:[],shuf:false,deadline:0,timer:null,expired:false};

function bn(n){return String(n).replace(/[0-9]/g,function(d){return DG[+d]})}
function dec(s){var t=document.createElement("textarea");t.innerHTML=s;return t.value}
function esc(s){return dec(String(s)).replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function pad(n){return n<10?"0"+n:""+n}
function shuffle(a){for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}
function math(){
  if(window.renderMathInElement){
    try{window.renderMathInElement(root,{delimiters:[{left:"$$",right:"$$",display:true},{left:"$",right:"$",display:false}],throwOnError:false})}catch(e){}
  }
}
function loadKatex(){
  var b="https://cdnjs.cloudflare.com/ajax/libs/KaTeX/0.16.9/";
  var l=document.createElement("link");l.rel="stylesheet";l.href=b+"katex.min.css";document.head.appendChild(l);
  var s=document.createElement("script");s.src=b+"katex.min.js";
  s.onload=function(){var a=document.createElement("script");a.src=b+"contrib/auto-render.min.js";a.onload=math;document.head.appendChild(a)};
  document.head.appendChild(s);
}
function chName(s,i){return (s.ch&&s.ch[i-1])?s.ch[i-1]:"\u0985\u09a7\u09cd\u09af\u09be\u09af\u09bc "+bn(i)}
function hero(t,p){return '<div class="mq-hero"><h2>'+esc(t)+'</h2><p>'+esc(p)+'</p></div>'}
function isReady(s,i){return (s.ready||[]).indexOf(i)!==-1}
function checkReady(s,cb){
  if(s.have&&s.have.length){s.ready=s.have;cb();return}
  var n=s.ch.length,left=n,res=[],fin=false;
  function finish(){if(fin){return}fin=true;s.ready=res;cb()}
  setTimeout(finish,6000);
  function one(i){
    fetch(BASE+s.id+"/ch"+pad(i)+".json",{method:"HEAD"})
    .then(function(r){if(r.ok){res.push(i)}})
    .catch(function(){})
    .then(function(){left--;if(left===0){finish()}});
  }
  for(var i=1;i<=n;i++){one(i)}
}

/* ---- \u099f\u09be\u0987\u09ae\u09be\u09b0 ---- */
function stopTimer(){if(st.timer){clearInterval(st.timer);st.timer=null}}
function startTimer(pg){
  stopTimer();
  if(!USE_TIMER){return}
  st.deadline=Date.now()+pg.time*1000;
  st.timer=setInterval(tick,250);
}
function tick(){
  var pg=st.pages[st.p];
  if(!pg||!st.timer){return}
  var ms=st.deadline-Date.now(),left=Math.max(0,Math.ceil(ms/1000));
  var t=document.getElementById("mqT"),b=document.getElementById("mqTB");
  if(t){t.textContent="\u23f1 "+bn(left)+" \u09b8\u09c7\u0995\u09c7\u09a8\u09cd\u09a1";t.style.color=left<=10?"#dc2626":"#1f2937"}
  if(b){b.style.width=Math.max(0,ms/(pg.time*1000)*100)+"%";b.style.background=left<=10?"#dc2626":"#16a34a"}
  if(ms<=0){expire()}
}
function expire(){
  stopTimer();
  var pg=st.pages[st.p];
  pg.idx.forEach(function(k){if(st.ans[k]===undefined){st.ans[k]=-1}});
  st.expired=true;
  quiz();
}

/* ---- \u09aa\u09c7\u099c \u0997\u09a0\u09a8: \u098f\u0995\u0987 \u0989\u09a6\u09cd\u09a6\u09c0\u09aa\u0995\u09c7\u09b0 \u09aa\u09cd\u09b0\u09b6\u09cd\u09a8\u0997\u09c1\u09b2\u09cb \u098f\u0995\u0987 \u09aa\u09c7\u099c\u09c7 ---- */
function buildPages(qs){
  var pages=[],last=null;
  qs.forEach(function(q,k){
    if(q.g!==undefined&&last&&last.g===q.g){last.idx.push(k)}
    else{last={g:q.g,idx:[k],stem:q.s||""};pages.push(last)}
  });
  pages.forEach(function(p){p.time=TIME_FIRST+TIME_NEXT*(p.idx.length-1)});
  return pages;
}
function pageDone(pg){
  for(var i=0;i<pg.idx.length;i++){if(st.ans[pg.idx[i]]===undefined){return false}}
  return true;
}

function home(){
  st.view="home";
  var h=hero("MCQ \u0985\u09a8\u09c1\u09b6\u09c0\u09b2\u09a8","\u09ac\u09bf\u09b7\u09af\u09bc \u09ac\u09c7\u099b\u09c7 \u09a8\u09bf\u09a8, \u09a4\u09be\u09b0\u09aa\u09b0 \u0985\u09a7\u09cd\u09af\u09be\u09af\u09bc \u09a7\u09b0\u09c7 \u0985\u09a8\u09c1\u09b6\u09c0\u09b2\u09a8 \u0995\u09b0\u09c1\u09a8");
  h+='<div class="mq-grid">';
  SUBJECTS.forEach(function(s,k){
    h+='<button class="mq-sub" style="--c:'+s.c+'" data-a="sub" data-v="'+k+'"><span class="mq-ic">'+s.ic+'</span><span><b>'+esc(s.name)+'</b><small>'+bn(s.ch.length)+'\u099f\u09bf \u0985\u09a7\u09cd\u09af\u09be\u09af\u09bc</small></span></button>';
  });
  root.innerHTML=h+'</div>';
}

function chapters(){
  stopTimer();
  var s=st.sub;st.view="chap";
  if(s.ready){drawChapters();return}
  root.innerHTML='<button class="mq-back" data-a="home">\u2190 \u09b8\u09ac \u09ac\u09bf\u09b7\u09af\u09bc</button>'+hero(s.name,"\u0985\u09a7\u09cd\u09af\u09be\u09af\u09bc \u09ac\u09c7\u099b\u09c7 \u09a8\u09bf\u09a8")+'<div class="mq-msg">\u0985\u09a7\u09cd\u09af\u09be\u09af\u09bc\u09c7\u09b0 \u09a4\u09be\u09b2\u09bf\u0995\u09be \u09af\u09be\u099a\u09be\u0987 \u09b9\u099a\u09cd\u099b\u09c7...</div>';
  checkReady(s,function(){if(st.view==="chap"&&st.sub===s){drawChapters()}});
}
function drawChapters(){
  var s=st.sub,n=s.ch.length;
  var h='<button class="mq-back" data-a="home">\u2190 \u09b8\u09ac \u09ac\u09bf\u09b7\u09af\u09bc</button>'+hero(s.name,"\u0985\u09a7\u09cd\u09af\u09be\u09af\u09bc \u09ac\u09c7\u099b\u09c7 \u09a8\u09bf\u09a8");
  h+='<label class="mq-sh"><input type="checkbox" id="mqShuf"'+(st.shuf?' checked':'')+'> \u09aa\u09cd\u09b0\u09b6\u09cd\u09a8 \u098f\u09b2\u09cb\u09ae\u09c7\u09b2\u09cb \u0995\u09b0\u09c7 \u09a6\u09bf\u09a8</label><div class="mq-list" style="--c:'+s.c+'">';
  for(var i=1;i<=n;i++){
    if(isReady(s,i)){
      h+='<button class="mq-ch" data-a="chap" data-v="'+i+'"><span class="n">'+bn(i)+'</span><span class="t">'+esc(chName(s,i))+'</span><span class="g">\u09b6\u09c1\u09b0\u09c1 \u0995\u09b0\u09c1\u09a8 \u2192</span></button>';
    }else{
      h+='<div class="mq-ch off"><span class="n">'+bn(i)+'</span><span class="t">'+esc(chName(s,i))+'</span><span class="g">\u09b6\u09c0\u0998\u09cd\u09b0\u0987 \u0986\u09b8\u099b\u09c7</span></div>';
    }
  }
  root.innerHTML=h+'</div>';
  document.getElementById("mqShuf").onchange=function(){st.shuf=this.checked};
}

function loadChap(i){
  st.ch=i;st.view="quiz";stopTimer();
  root.innerHTML='<div class="mq-msg">\u09b2\u09cb\u09a1 \u09b9\u099a\u09cd\u099b\u09c7...</div>';
  var url=BASE+st.sub.id+"/ch"+pad(i)+".json";
  fetch(url)
  .then(function(r){if(!r.ok){throw new Error("nf")}return r.json()})
  .then(function(d){
    if(!d.length){throw new Error("empty")}
    st.qs=d;st.ans=[];st.pages=buildPages(d);
    if(st.shuf){shuffle(st.pages)}
    st.p=0;enter();
  })
  .catch(function(e){
    root.innerHTML='<button class="mq-back" data-a="back">\u2190 \u0985\u09a7\u09cd\u09af\u09be\u09af\u09bc \u09a4\u09be\u09b2\u09bf\u0995\u09be</button><div class="mq-msg">\u098f\u0987 \u0985\u09a7\u09cd\u09af\u09be\u09af\u09bc\u09c7\u09b0 MCQ \u09b2\u09cb\u09a1 \u0995\u09b0\u09be \u09af\u09be\u09af\u09bc\u09a8\u09bf\u0964<br><small>\u09a0\u09bf\u0995\u09be\u09a8\u09be: '+esc(url)+'<br>\u0995\u09be\u09b0\u09a3: '+esc(String(e&&e.message?e.message:e))+'</small></div>';
  });
}

function enter(){
  st.expired=false;
  var pg=st.pages[st.p];
  if(pageDone(pg)){stopTimer()}else{startTimer(pg)}
  quiz();
}

function seenBefore(){var n=0;for(var i=0;i<st.p;i++){n+=st.pages[i].idx.length}return n}

function quiz(){
  var pg=st.pages[st.p],n=st.qs.length,s=st.sub,seen=seenBefore(),fin=pageDone(pg);
  var h='<button class="mq-back" data-a="back">\u2190 \u0985\u09a7\u09cd\u09af\u09be\u09af\u09bc \u09a4\u09be\u09b2\u09bf\u0995\u09be</button><div class="mq-card">';
  h+='<div class="mq-meta">'+esc(s.name)+' \u00b7 \u0985\u09a7\u09cd\u09af\u09be\u09af\u09bc '+bn(st.ch)+': '+esc(chName(s,st.ch))+'<br>\u09aa\u09cd\u09b0\u09b6\u09cd\u09a8 '+bn(seen+1)+(pg.idx.length>1?'\u2013'+bn(seen+pg.idx.length):'')+' / '+bn(n)+'</div>';
  h+='<div class="mq-bar"><i style="width:'+((seen+(fin?pg.idx.length:0))/n*100)+'%"></i></div>';
  if(USE_TIMER){
    if(!fin){h+='<div class="mq-timer"><span id="mqT"></span><div class="mq-tbar"><i id="mqTB"></i></div></div>'}
    else if(st.expired){h+='<div class="mq-tout">\u23f0 \u09b8\u09ae\u09af\u09bc \u09b6\u09c7\u09b7!</div>'}
  }
  if(pg.stem){h+='<div class="mq-stem"><b>\u0989\u09a6\u09cd\u09a6\u09c0\u09aa\u0995:</b> '+esc(pg.stem)+'</div>'}
  pg.idx.forEach(function(k,j){
    var q=st.qs[k],a=st.ans[k],done=(a!==undefined);
    h+='<div class="mq-qb">';
    if(pg.idx.length>1){h+='<div class="mq-qn">\u09aa\u09cd\u09b0\u09b6\u09cd\u09a8 '+bn(seen+j+1)+'</div>'}
    h+='<div class="mq-q">'+esc(q.q)+'</div>';
    q.o.forEach(function(t,o){
      var c="mq-opt";
      if(done){if(o===q.a){c+=" ok"}else if(o===a){c+=" bad"}}
      h+='<button class="'+c+'" data-a="pick" data-v="'+k+':'+o+'"'+(done?' disabled':'')+'><span class="mq-l">'+(LET[o]||"")+'</span><span>'+esc(t)+'</span></button>';
    });
    if(done){
      if(a===q.a){h+='<div class="mq-fb" style="color:#16a34a">\u2714 \u09b8\u09a0\u09bf\u0995 \u0989\u09a4\u09cd\u09a4\u09b0!</div>'}
      else if(a===-1){h+='<div class="mq-fb" style="color:#b45309">\u23f0 \u09b8\u09ae\u09af\u09bc \u09b6\u09c7\u09b7\u0964 \u09b8\u09a0\u09bf\u0995 \u0989\u09a4\u09cd\u09a4\u09b0: '+(LET[q.a]||"")+'</div>'}
      else{h+='<div class="mq-fb" style="color:#dc2626">\u2718 \u09ad\u09c1\u09b2 \u09b9\u09af\u09bc\u09c7\u099b\u09c7\u0964 \u09b8\u09a0\u09bf\u0995 \u0989\u09a4\u09cd\u09a4\u09b0: '+(LET[q.a]||"")+'</div>'}
    }
    h+='</div>';
  });
  if(fin){h+='<button class="mq-btn" data-a="next">'+(st.p===st.pages.length-1?"\u09ab\u09b2\u09be\u09ab\u09b2 \u09a6\u09c7\u0996\u09c1\u09a8":"\u09aa\u09b0\u09c7\u09b0 \u09aa\u09cd\u09b0\u09b6\u09cd\u09a8 \u2192")+'</button>'}
  root.innerHTML=h+'</div>';
  math();
  tick();
}

function result(){
  stopTimer();
  var n=st.qs.length,sc=0,to=0,w='';
  st.qs.forEach(function(q,k){
    var a=st.ans[k];
    if(a===q.a){sc++}
    else{
      if(a===-1||a===undefined){to++}
      w+='<div class="mq-wrong"><b>'+bn(k+1)+'. '+(q.s?esc(q.s)+'\n':'')+esc(q.q)+'</b>\n\u0986\u09aa\u09a8\u09be\u09b0 \u0989\u09a4\u09cd\u09a4\u09b0: '+((a===-1||a===undefined)?"\u09a6\u09c7\u09a8\u09a8\u09bf (\u09b8\u09ae\u09af\u09bc \u09b6\u09c7\u09b7)":esc(q.o[a]))+'\n\u09b8\u09a0\u09bf\u0995 \u0989\u09a4\u09cd\u09a4\u09b0: '+esc(q.o[q.a])+'</div>';
    }
  });
  var pc=Math.round(sc/n*100);
  var msg=pc>=80?"\u099a\u09ae\u09ce\u0995\u09be\u09b0! \ud83c\udf89":(pc>=50?"\u09ad\u09be\u09b2\u09cb, \u0986\u09b0\u09c7\u0995\u099f\u09c1 \u0985\u09a8\u09c1\u09b6\u09c0\u09b2\u09a8 \u0995\u09b0\u09c1\u09a8 \ud83d\udcaa":"\u0986\u09ac\u09be\u09b0 \u099a\u09c7\u09b7\u09cd\u099f\u09be \u0995\u09b0\u09c1\u09a8, \u09aa\u09be\u09b0\u09ac\u09c7\u09a8! \ud83d\udcda");
  var h='<div class="mq-card mq-score"><div class="mq-ring" style="--pc:'+pc+'"><span>'+bn(sc)+'/'+bn(n)+'</span></div><h3>'+msg+'</h3><p class="mq-meta">'+bn(pc)+'% \u09b8\u09a0\u09bf\u0995'+(to?' \u00b7 \u09b8\u09ae\u09af\u09bc \u09b6\u09c7\u09b7 \u09b9\u09af\u09bc\u09c7\u099b\u09c7 '+bn(to)+'\u099f\u09bf\u09a4\u09c7':'')+'</p><br>';
  h+='<button class="mq-btn" data-a="retry">\u0986\u09ac\u09be\u09b0 \u0995\u09b0\u09c1\u09a8</button> <button class="mq-btn alt" data-a="back">\u0985\u09a7\u09cd\u09af\u09be\u09af\u09bc \u09a4\u09be\u09b2\u09bf\u0995\u09be</button></div>';
  if(w){h+='<h3 style="margin:16px 4px 10px">\u09af\u09c7\u0997\u09c1\u09b2\u09cb \u09ad\u09c1\u09b2 \u09b9\u09af\u09bc\u09c7\u099b\u09c7</h3>'+w}
  root.innerHTML=h;
  math();
}

var actions={
  home:function(){stopTimer();home()},
  back:function(){chapters()},
  sub:function(k){st.sub=SUBJECTS[+k];chapters()},
  chap:function(i){loadChap(+i)},
  pick:function(v){
    var x=String(v).split(":"),k=+x[0],o=+x[1];
    if(st.ans[k]!==undefined||st.expired){return}
    st.ans[k]=o;
    if(pageDone(st.pages[st.p])){stopTimer()}
    quiz();
  },
  next:function(){
    stopTimer();
    if(st.p===st.pages.length-1){result()}else{st.p++;enter()}
  },
  retry:function(){loadChap(st.ch)}
};
root.onclick=function(e){
  var t=e.target.closest("[data-a]");
  if(t){actions[t.getAttribute("data-a")](t.getAttribute("data-v"))}
};

root.innerHTML='<div class="mq-msg">\u09b2\u09cb\u09a1 \u09b9\u099a\u09cd\u099b\u09c7...</div>';
fetch(BASE+"config.json?v="+Math.floor(Date.now()/60000))
.then(function(r){if(!r.ok){throw new Error("config.json "+r.status)}return r.json()})
.then(function(c){
  SUBJECTS=c.subjects||[];
  if(c.timer){USE_TIMER=c.timer.use!==false;if(c.timer.first){TIME_FIRST=+c.timer.first}if(c.timer.next){TIME_NEXT=+c.timer.next}}
  home();loadKatex();
})
.catch(function(e){
  root.innerHTML='<div class="mq-msg">\u0985\u09cd\u09af\u09be\u09aa \u099a\u09be\u09b2\u09c1 \u0995\u09b0\u09be \u09af\u09be\u09af\u09bc\u09a8\u09bf\u0964<br><small>\u0995\u09be\u09b0\u09a3: '+esc(String(e&&e.message?e.message:e))+'</small></div>';
});
})();

