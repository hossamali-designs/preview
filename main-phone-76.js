(function(){
  if(!document.getElementById('pf-mark-css')){
    var s0=document.createElement('style');
    s0.id='pf-mark-css';
    s0.textContent='@keyframes pf-mark-bob{0%,100%{translate:0 0}50%{translate:0 -9px}}';
    s0.textContent=s0.textContent+'@keyframes pf-mark-bob-s{0%,100%{translate:0 0}50%{translate:0 -2px}}';
    document.head.appendChild(s0);
  }
  if(window.innerWidth<=899){
    var fl=document.querySelector('.pf-footer-logo');
    if(fl&&fl.parentNode) fl.parentNode.removeChild(fl);
  }

  function set(el,prop,val){ if(el) el.style.setProperty(prop,val,'important'); }

  function hero(){
    var h=document.querySelector('.pf-hero');
    if(!h) return;
    // content height, no viewport height, no negative margins
    set(h,'min-height','0');
    set(h,'height','auto');
    set(h,'max-height','none');
    set(h,'justify-content','flex-start');
    set(h,'display','flex');
    set(h,'flex-direction','column');
    set(h,'padding','72px 8% 24px');
    set(h,'overflow','visible');
    set(h,'margin','0');

    // the create-filter row is not part of the phone hero: take it out
    var pk=h.querySelector('.pf-hero-picker');
    if(pk&&pk.parentNode) pk.parentNode.removeChild(pk);

    var qa=h.querySelector('.pf-qa'), intro=h.querySelector('.pf-intro'), act=h.querySelector('.pf-hero-actions');
    set(qa,'margin-top','18px');
    set(intro,'margin-top','18px');
    set(act,'margin-top','22px');
    if(act){
      set(act,'display','grid');
      set(act,'grid-template-columns','1fr 1fr');
      set(act,'gap','10px');
      var pri=act.querySelector('.pf-btn-primary');
      if(pri){
        set(pri,'grid-column','1/-1');
        if((pri.textContent||'').trim()!=='Explore My Work') pri.textContent='Explore My Work';
      }
    }
    var st=h.querySelector('.pf-avatar-stage');
    if(!st) return;
    // the head takes the height that is left in the viewport, and never more
    var vh=window.innerHeight||900;
    var hr=h.getBoundingClientRect();
    var stTop=st.getBoundingClientRect().top-hr.top;
    var reserve=20;
    var avail=vh-hr.top-stTop-reserve-24;
    var w=Math.min(Math.round(window.innerWidth*0.78),320);
    w=Math.max(120,Math.min(w,Math.round(avail)));
    set(st,'width',w+'px');
    set(st,'height',w+'px');
    set(st,'max-width',w+'px');
    set(st,'max-height',w+'px');
    set(st,'margin','10px auto 0');
    set(st,'transform','none');
    set(st,'transform-origin','50% 100%');
    set(st,'overflow','visible');
    var par=st.querySelector('.pf-avatar-parallax'), idle=st.querySelector('.pf-avatar-idle');
    if(par) set(par,'z-index','1');
    if(idle) set(idle,'z-index','1');
  }

  function mark(){
    var st=document.querySelector('.pf-avatar-stage'), mk=document.querySelector('.pf-fx-mark');
    if(!st||!mk) return;
    if(mk.parentNode!==st) st.appendChild(mk);
    var w=Math.round(parseFloat(st.style.width)||st.offsetWidth);
    if(!w) return;
    var shortH=window.innerHeight<820;
    set(mk,'left','3%');
    set(mk,'top','3%');
    set(mk,'right','auto');
    set(mk,'bottom','auto');
    set(mk,'width',Math.round(w*(shortH?0.12:0.15))+'px');
    set(mk,'height','auto');
    set(mk,'max-width','none');
    set(mk,'max-height','none');
    set(mk,'translate','none');
    set(mk,'transform','none');
    set(mk,'transform-origin','50% 50%');
    set(mk,'opacity','1');
    set(mk,'visibility','visible');
    set(mk,'z-index','30');
    set(mk,'pointer-events','none');
    set(mk,'filter','drop-shadow(0 0 14px rgba(255,214,90,.5))');
    set(mk,'animation',(shortH?'pf-mark-bob-s':'pf-mark-bob')+' 3.6s ease-in-out infinite');
  }

  function guard(el,prop,val){
    if(!el) return;
    set(el,prop,val);
    if(el.__pfG&&el.__pfG[prop]) return;
    if(!el.__pfG) el.__pfG={};
    el.__pfG[prop]=val;
    if(!el.__pfObs){
      el.__pfObs=new MutationObserver(function(){
        for(var p in el.__pfG){ if(el.style.getPropertyValue(p)!==el.__pfG[p]) set(el,p,el.__pfG[p]); }
      });
      el.__pfObs.observe(el,{attributes:true,attributeFilter:['style']});
    }
  }

  function setIcon(el,name){
    if(!el) return;
    var u="url('./assets/icons/"+name+".svg')";
    guard(el,'-webkit-mask-image',u);
    guard(el,'mask-image',u);
    guard(el,'-webkit-mask-size','contain');
    guard(el,'mask-size','contain');
    guard(el,'-webkit-mask-position','center');
    guard(el,'mask-position','center');
    guard(el,'-webkit-mask-repeat','no-repeat');
    guard(el,'mask-repeat','no-repeat');
  }

  function icons(){
    var s=document.getElementById('services');
    if(s){
      var rows=s.querySelectorAll('.pf-service');
      var rn=['advertising-campaign','photo-manipulation','product-visuals','branding','3d-cgi'];
      for(var i=0;i<rows.length&&i<rn.length;i++){ setIcon(rows[i].querySelector('i'),rn[i]); }
      var stats=s.querySelectorAll('.pf-stat');
      var sn=['creative-direction','branding','on-time-delivery'];
      for(var j=0;j<stats.length&&j<sn.length;j++){ setIcon(stats[j].querySelector('i'),sn[j]); }
    }
    var p=document.getElementById('process');
    if(p){
      var st=p.querySelectorAll('.pf-step');
      var tn=['something-else','creative-direction','high-quality-visuals','on-time-delivery'];
      for(var k=0;k<st.length&&k<tn.length;k++){ setIcon(st[k].querySelector('i'),tn[k]); }
    }
  }

  function services(){
    /* fit asserted by guard */
    var sec=document.getElementById('services');
    if(!sec) return;
    if(window.innerHeight>900){ set(sec,'gap','10px'); return; }
    for(var c=0;c<sec.children.length;c++){ set(sec.children[c],'margin-top','0'); set(sec.children[c],'margin-bottom','0'); }
    var rows=sec.querySelectorAll('.pf-service');
    for(var r=0;r<rows.length;r++){ set(rows[r],'padding-top','2px'); set(rows[r],'padding-bottom','2px'); }
    var gaps=[14,12,10,8,6,4,2,0];
    var fits=false;
    for(var i=0;i<gaps.length;i++){
      set(sec,'gap',gaps[i]+'px');
      if(sec.scrollHeight<=sec.clientHeight+1){ fits=true; break; }
    }
    if(!fits){
      for(var r2=0;r2<rows.length;r2++){ set(rows[r2],'padding-top','0px'); set(rows[r2],'padding-bottom','0px'); }
      var sg=sec.querySelector('.pf-statgrid');
      if(sg){ set(sg,'padding-top','0px'); set(sg,'padding-bottom','0px'); }
      var heads=sec.querySelectorAll('.file-group-head, .pf-subhead');
      for(var hd=0;hd<heads.length;hd++){ set(heads[hd],'padding-top','0px'); set(heads[hd],'padding-bottom','0px'); }
      for(var i2=0;i2<gaps.length;i2++){
        set(sec,'gap',gaps[i2]+'px');
        if(sec.scrollHeight<=sec.clientHeight+1) break;
      }
    }
    if(window.innerHeight>=820){
      var rows=sec.querySelectorAll('.pf-service');
      for(var ri=0;ri<rows.length;ri++){ guard(rows[ri],'row-gap','0px'); guard(rows[ri],'gap','0px'); }
      var tw=sec.querySelector('.pf-tools');
      if(tw){ guard(tw,'row-gap','4px'); guard(tw,'gap','4px');
        var ch=tw.querySelectorAll('span');
        for(var ci=0;ci<ch.length;ci++){ guard(ch[ci],'padding-top','5px'); guard(ch[ci],'padding-bottom','5px'); }
      }
    }
      var csf=getComputedStyle(sec);
    var avail=sec.clientHeight-parseFloat(csf.paddingTop||0)-parseFloat(csf.paddingBottom||0);
    var sum=0;
    for(var k=0;k<sec.children.length;k++){ sum+=sec.children[k].offsetHeight; }
    var gg=Math.max(6, Math.min(28, Math.floor((avail-sum)/Math.max(1,sec.children.length-1))));
    if(window.innerHeight>=820){ gg=20; }
    var over0=sec.scrollHeight-sec.clientHeight;
    if(over0>1){ gg=Math.max(8, gg-Math.ceil(over0/Math.max(1,sec.children.length-1))); }
    guard(sec,'gap',gg+'px');
    guard(sec,'row-gap',gg+'px');
    if(window.innerHeight<820){
      guard(sec.querySelector('.file-group-heading'),'font-size','30px');
      guard(sec.querySelector('.file-group-heading'),'line-height','1.08');
      var st0=sec.querySelector('.pf-stat');
      guard(st0,'padding-top','4px');
      guard(st0,'padding-bottom','4px');
    }
  }

  function skillsFit(){
    var sec=document.getElementById('services');
    if(!sec) return;
    var over=sec.scrollHeight-sec.clientHeight;
    if(over>1){
      var n=Math.max(1,sec.children.length-1);
      var cur=parseFloat(getComputedStyle(sec).rowGap)||10;
      var g2=Math.max(8, Math.floor(cur-Math.ceil(over/n)));
      guard(sec,'gap',g2+'px');
      guard(sec,'row-gap',g2+'px');
    }
  }

  function processFit(){
    var p=document.getElementById('process');
    if(!p) return;
    var av=p.querySelector('.pf-process-avatar');
    if(av){
      guard(av,'height',(window.innerHeight<820?140:160)+'px');
      guard(av,'min-height','0px');
      guard(av,'max-height','none');
    }
    guard(p,'justify-content','space-between');
  }

  function closing(){
    var cta=document.querySelector('.pf > .pf-reveal .pf-cta');
    if(!cta) return;
    var hh=Math.max(0, Math.round(window.innerHeight)-52);
    set(cta,'min-height','0');
    set(cta,'height',hh+'px');
    set(cta,'max-height',hh+'px');
  }

  function unsnap(){
    var root=document.getElementById('root');
    if(root){ root.style.setProperty('scroll-snap-type','none','important'); root.style.setProperty('scroll-behavior','auto','important'); }
    var all=document.querySelectorAll('#root *');
    for(var i=0;i<all.length;i++){
      all[i].style.setProperty('scroll-snap-align','none','important');
      all[i].style.setProperty('scroll-snap-stop','normal','important');
    }
  }
  unsnap();
  setTimeout(unsnap,600);
  setTimeout(unsnap,2000);

  function proc(){
    var p=document.getElementById('process');
    if(!p) return;
    var steps=p.querySelectorAll('.pf-step');
    if(!steps.length) return;
    var av=p.querySelector('.pf-process-avatar');
    var baseAv=window.innerHeight<820?140:160;
    var mb=window.innerHeight<820?6:14;
    if(av){ set(av,'height',baseAv+'px'); set(av,'max-height',baseAv+'px'); }
    for(var i=0;i<steps.length;i++){ set(steps[i],'margin-bottom',mb+'px'); }
    set(p,'gap','12px');
    set(p,'row-gap','12px');
    var cs=getComputedStyle(p);
    var pt=parseFloat(cs.paddingTop)||0, pb=parseFloat(cs.paddingBottom)||0;
    var baseOver=Math.max(0, p.scrollHeight-p.clientHeight);
    var avail=p.clientHeight-pt-pb-24;
    var sum=0;
    for(var k=0;k<p.children.length;k++){ sum+=p.children[k].offsetHeight; }
    var over0=sum-avail;
    if(over0>0 && av){
      var nh=Math.max(84, baseAv-over0-4);
      set(av,'height',nh+'px'); set(av,'max-height',nh+'px');
      sum=0;
      for(var k2=0;k2<p.children.length;k2++){ sum+=p.children[k2].offsetHeight; }
    }
    var left=avail-sum;
    if(left>0){
      var per=Math.floor(left/steps.length);
      for(var j=0;j<steps.length;j++){ set(steps[j],'margin-bottom',(mb+per)+'px'); }
    }
    for(var t=0;t<8;t++){
      var over=p.scrollHeight-p.clientHeight;
      if(over<=baseOver+1) break;
      var cur=parseFloat(getComputedStyle(steps[0]).marginBottom)||mb;
      var cut=Math.max(mb, cur-Math.ceil(over/steps.length));
      for(var q=0;q<steps.length;q++){ set(steps[q],'margin-bottom',cut+'px'); }
      if(cut<=mb) break;
    }
  }

  var bRaf=0, bOff=0, bLast=0;
  function brandCss(){
    if(document.getElementById('pf-brand-phase')) return;
    var st=document.createElement('style');
    st.id='pf-brand-phase';
    st.textContent='@media (max-width:900px){#brands .m26-rows>.m26-row{transform:translate3d(var(--pf-bx,0px),0,0)!important}}';
    document.head.appendChild(st);
  }
  function brandAlign(){
    // one clock for all three rows so they stay in phase; the strip still travels
    brandCss();
    if(bRaf) return;
    function step(ts){
      bRaf=requestAnimationFrame(step);
      var w=document.querySelector('#brands .m26-rows');
      if(!w||!w.children.length) return;
      if(window.innerWidth>900) return;
      if(!document.getElementById('pf-brand-phase')) brandCss();
      var b=document.getElementById('brands');
      if(b){ var r=b.getBoundingClientRect(); if(r.bottom<-200||r.top>window.innerHeight+200) return; }
      if(!bLast) bLast=ts;
      var dt=Math.min(64,ts-bLast)/1000; bLast=ts;
      bOff+=38*dt;
      var len=w.children[0].scrollWidth/2||1;
      var x=((bOff%len)+len)%len;
      w.style.setProperty('--pf-bx','-'+x.toFixed(2)+'px');
    }
    bRaf=requestAnimationFrame(step);
  }

  function brands(){
    var b=document.getElementById('brands'); if(!b) return;
    var H=window.innerHeight;
    var cs=getComputedStyle(b);
    var pt=parseFloat(cs.paddingTop)||0, pb=parseFloat(cs.paddingBottom)||0;
    var gh=Math.max(0,H-pt-pb);
    guard(b,'height',H+'px');
    guard(b,'min-height',H+'px');
    guard(b,'overflow','hidden');
    var g=b.querySelector('.file-group');
    if(g){
      guard(g,'height',gh+'px');
      guard(g,'min-height',gh+'px');
      guard(g,'justify-content','flex-start');
      guard(g,'overflow','hidden');
    }
    var mq=b.querySelector('.pf-brandmarquee');
    if(mq){
      guard(mq,'flex','1 1 0');
      guard(mq,'min-height','0px');
      guard(mq,'overflow','hidden');
    }
  }
  function contactFit(){
    var s=document.getElementById('contact'); if(!s) return;
    var tiles=s.querySelector('.pf-c2-tiles');
    if(tiles){
      guard(tiles,'gap','6px');
      var tk=tiles.children;
      for(var i=0;i<tk.length;i++){
        guard(tk[i],'padding-top','2px'); guard(tk[i],'padding-bottom','2px');
        guard(tk[i],'min-width','0');
      }
    }
    var chips=s.querySelector('.pf-c2-chips');
    if(chips){
      guard(chips,'display','grid');
      guard(chips,'grid-template-columns','repeat(3,1fr)');
      guard(chips,'gap','6px');
      var ck=chips.children;
      for(var j=0;j<ck.length;j++){ guard(ck[j],'padding-top','2px'); guard(ck[j],'padding-bottom','2px'); }
    }
    var prog=s.querySelector('.pf-c2-prog');
    if(prog){ guard(prog,'margin-bottom','4px'); }
    var nr=s.querySelector('.pf-c2-nextrow');
    if(nr){ guard(nr,'margin-top','2px'); }
    var ct=s.querySelector('.pf-c2-contacts');
    if(ct){ guard(ct,'margin-top','2px'); }
    var left=s.querySelector('.pf-c2-left'), right=s.querySelector('.pf-c2-right');
    if(left&&right){
      var cs2=getComputedStyle(s);
      var pt2=parseFloat(cs2.paddingTop)||0, pb2=parseFloat(cs2.paddingBottom)||0;
      var avail=s.clientHeight-pt2-pb2;
      guard(right,'display','flex');
      guard(right,'flex-direction','column');
      guard(right,'justify-content','space-between');
      var rh=Math.max(0, avail-left.offsetHeight);
      guard(right,'height',rh+'px');
      guard(right,'min-height',rh+'px');
    }
  }
  function about(){
    var secs=document.querySelectorAll('section'), sec=null;
    for(var i=0;i<secs.length;i++){ var h=secs[i].querySelector('h2'); if(h&&/person behind/i.test(h.textContent)){ sec=secs[i]; break; } }
    if(!sec) return;
    var h2=sec.querySelector('h2'), grid=sec.querySelector('.pf-about-grid');
    var rev=grid?grid.parentNode:null;
    if(!h2||!grid) return;
    set(grid,'margin-top','0px');
    var hb=h2.getBoundingClientRect().bottom, gt=grid.getBoundingClientRect().top;
    var delta=Math.round(gt-hb);
    if(delta>24 && rev){ set(rev,'margin-top',(-(delta-24))+'px'); }
  }

  function scrollMargin(){
    var secs=document.querySelectorAll('#root section, section');
    for(var i=0;i<secs.length;i++){ guard(secs[i],'scroll-margin-top','52px'); }
  }
  function fix(){ unsnapRootOnly(); if(window.innerWidth>899) return; hero(); mark(); services(); proc(); processFit(); icons(); closing(); brands(); brandAlign(); contactFit(); about(); scrollMargin(); }
  function unsnapRootOnly(){
    var root=document.getElementById('root');
    if(root) root.style.setProperty('scroll-snap-type','none','important');
  }
  fix();
  setInterval(fix,700);
  window.addEventListener('resize',fix);
})();
