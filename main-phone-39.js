(function(){
  if(!document.getElementById('pf-mark-css')){
    var s0=document.createElement('style');
    s0.id='pf-mark-css';
    s0.textContent='@keyframes pf-mark-bob{0%,100%{translate:0 0}50%{translate:0 -9px}}';
    s0.textContent=s0.textContent+'@keyframes pf-mark-bob-s{0%,100%{translate:0 0}50%{translate:0 -2px}}';
    document.head.appendChild(s0);
  }
  var fl=document.querySelector('.pf-footer-logo');
  if(fl&&fl.parentNode) fl.parentNode.removeChild(fl);

  function set(el,prop,val){ if(el) el.style.setProperty(prop,val,'important'); }

  function hero(){
    var h=document.querySelector('.pf-hero');
    if(!h) return;
    set(h,'justify-content','flex-start');
    var qa=h.querySelector('.pf-qa'), intro=h.querySelector('.pf-intro'), act=h.querySelector('.pf-hero-actions');
    set(qa,'margin-top','44px'); set(intro,'margin-top','34px'); set(act,'margin-top','76px');
    var st=h.querySelector('.pf-avatar-stage');
    if(!st) return;
    var shortH=window.innerHeight<820;
    var w=Math.min(330, Math.round(window.innerWidth*(shortH?0.73:0.80)));
    set(st,'width',w+'px');
    set(st,'height',w+'px');
    set(st,'max-width',w+'px');
    set(st,'max-height',w+'px');
    set(st,'transform','none');
    set(st,'transform-origin','50% 100%');
    var img=st.querySelector('.pf-avatar-img.pf-pose-on')||st.querySelector('.pf-avatar-img');
    var mk=st.querySelector('.pf-fx-mark');
    if(!img||!mk) return;
    if(mk.parentNode!==h){ h.appendChild(mk); }
    set(h,'position','relative');
    var sr=h.getBoundingClientRect(), ir=img.getBoundingClientRect();
    var mw=shortH?35:ir.width*0.17;
    set(mk,'display','block');
    set(mk,'position','absolute');
    set(mk,'right','auto');
    set(mk,'bottom','auto');
    set(mk,'height','auto');
    set(mk,'max-width','none');
    set(mk,'max-height','none');
    set(mk,'opacity','1');
    set(mk,'visibility','visible');
    set(mk,'transform','none');
    set(mk,'transform-origin','50% 50%');
    set(mk,'z-index','30');
    var par=st.querySelector('.pf-avatar-parallax'), idle=st.querySelector('.pf-avatar-idle');
    if(par) set(par,'z-index','1');
    if(idle) set(idle,'z-index','1');
    set(mk,'pointer-events','none');
    set(mk,'filter','drop-shadow(0 0 14px rgba(255,214,90,.5))');
    set(mk,'animation',(shortH?'pf-mark-bob-s':'pf-mark-bob')+' 3.6s ease-in-out infinite');
    set(mk,'width',Math.round(mw)+'px');
    set(mk,'left','0px');
    set(mk,'top','0px');
    var mb=mk.getBoundingClientRect();
    var wantLeft=ir.left+ir.width*0.28;
    var wantBottom=shortH?(ir.top-9):(ir.top+ir.height*0.13);
    set(mk,'left',Math.round(wantLeft-mb.left)+'px');
    set(mk,'top',Math.round(wantBottom-mb.bottom)+'px');
    for(var p=0;p<3;p++){
      var cur=mk.getBoundingClientRect();
      var dT=wantBottom-cur.bottom, dL=wantLeft-cur.left;
      if(Math.abs(dT)<2&&Math.abs(dL)<2) break;
      set(mk,'top',Math.round((parseFloat(mk.style.top)||0)+dT)+'px');
      set(mk,'left',Math.round((parseFloat(mk.style.left)||0)+dL)+'px');
    }
  }

  function services(){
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
    var mb=window.innerHeight<820?6:14;
    for(var i=0;i<steps.length;i++){ set(steps[i],'margin-bottom',mb+'px'); }
  }

  function fix(){ unsnapRootOnly(); hero(); services(); proc(); closing(); }
  function unsnapRootOnly(){
    var root=document.getElementById('root');
    if(root) root.style.setProperty('scroll-snap-type','none','important');
  }
  fix();
  setInterval(fix,700);
  window.addEventListener('resize',fix);
})();
