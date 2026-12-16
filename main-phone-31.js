(function(){
  if(!document.getElementById('pf-mark-css')){
    var s0=document.createElement('style');
    s0.id='pf-mark-css';
    s0.textContent='@keyframes pf-mark-bob{0%,100%{translate:0 0}50%{translate:0 -9px}}';
    document.head.appendChild(s0);
  }
  var fl=document.querySelector('.pf-footer-logo');
  if(fl&&fl.parentNode) fl.parentNode.removeChild(fl);

  function set(el,prop,val){ if(el) el.style.setProperty(prop,val,'important'); }

  var ctaMargin=76;
  function hero(){
    var h=document.querySelector('.pf-hero');
    if(!h) return;
    set(h,'justify-content','flex-start');
    set(h,'overflow','hidden');
    var st=h.querySelector('.pf-avatar-stage');
    if(!st) return;
    var S=Math.round(window.innerWidth*0.87);
    set(st,'width',S+'px');
    set(st,'height',S+'px');
    set(st,'max-width',S+'px');
    set(st,'max-height',S+'px');
    set(st,'transform','none');
    set(st,'transform-origin','50% 100%');
    set(st,'margin-bottom',Math.round(12+0.18*S)+'px');
    var img=st.querySelector('.pf-avatar-img.pf-pose-on')||st.querySelector('.pf-avatar-img');
    var mk=h.querySelector('.pf-fx-mark')||st.querySelector('.pf-fx-mark');
    var act=h.querySelector('.pf-hero-actions');
    if(!img||!mk) return;
    if(mk.parentNode!==h){ h.appendChild(mk); }
    set(h,'position','relative');
    var hr=h.getBoundingClientRect(), ir=img.getBoundingClientRect();
    var hairTop=ir.top+ir.height*0.25;
    if(act){
      var ab=act.getBoundingClientRect().bottom;
      var gap=hairTop-ab;
      if(Math.abs(gap-28)>3){
        ctaMargin=Math.max(30,Math.min(220,Math.round(ctaMargin-(28-gap))));
      }
      set(act,'margin-top',ctaMargin+'px');
      hr=h.getBoundingClientRect(); ir=img.getBoundingClientRect(); hairTop=ir.top+ir.height*0.25;
    }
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
    set(mk,'pointer-events','none');
    set(mk,'filter','drop-shadow(0 0 14px rgba(255,214,90,.5))');
    set(mk,'animation','pf-mark-bob 3.6s ease-in-out infinite');
    set(mk,'width',Math.round(ir.width*0.30)+'px');
    set(mk,'left','0px');
    set(mk,'top','0px');
    var mb=mk.getBoundingClientRect();
    set(mk,'left',Math.round(ir.left+ir.width*0.12-mb.left)+'px');
    set(mk,'top',Math.round(hairTop+10-mb.bottom)+'px');
  }

  function fitSection(sec){
    if(!sec) return;
    var wrap=sec.querySelector('.pf-fitwrap');
    if(!wrap){
      wrap=document.createElement('div');
      wrap.className='pf-fitwrap';
      while(sec.firstChild) wrap.appendChild(sec.firstChild);
      sec.appendChild(wrap);
      wrap.style.setProperty('display','flex','important');
      wrap.style.setProperty('flex-direction','column','important');
      wrap.style.setProperty('transform-origin','top center','important');
      wrap.style.setProperty('box-sizing','border-box','important');
    }
    wrap.style.setProperty('transform','none','important');
    wrap.style.setProperty('width','100%','important');
    wrap.style.setProperty('margin-left','0','important');
    var cs=getComputedStyle(sec);
    var avail=sec.clientHeight-(parseFloat(cs.paddingTop)||0)-(parseFloat(cs.paddingBottom)||0);
    var nat=wrap.scrollHeight;
    if(nat>avail+2){
      var k=Math.max(0.72,avail/nat);
      wrap.style.setProperty('transform','scale('+k.toFixed(4)+')','important');
      wrap.style.setProperty('width',(100/k).toFixed(3)+'%','important');
      wrap.style.setProperty('margin-left',(-(100/k-100)/2).toFixed(3)+'%','important');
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

  function fix(){ unsnapRootOnly(); hero(); services(); fitSection(document.getElementById('process')); closing(); }
  function unsnapRootOnly(){
    var root=document.getElementById('root');
    if(root) root.style.setProperty('scroll-snap-type','none','important');
  }
  fix();
  setInterval(fix,700);
  window.addEventListener('resize',fix);
})();
