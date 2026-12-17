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
    guard(h,'display','flex');
    guard(h,'flex-direction','column');
    guard(h,'justify-content','flex-start');
    guard(h,'align-content','normal');
    guard(h,'height','auto');
    guard(h,'min-height','0px');
    guard(h,'max-height','none');
    guard(h,'padding-top','72px');
    guard(h,'padding-bottom','24px');
    guard(h,'overflow','visible');
    guard(h,'row-gap','0px');
    var kick=h.querySelector('.pf-kicker');
    if(kick){ guard(kick,'position','static'); guard(kick,'margin-top','0px'); guard(kick,'height','auto'); }
    var qa=h.querySelector('.pf-qa');
    if(qa){ guard(qa,'position','static'); guard(qa,'margin','18px 0 0'); guard(qa,'padding','0'); guard(qa,'height','auto'); guard(qa,'max-height','none'); guard(qa,'transform','none'); }
    var q=h.querySelector('.pf-question');
    if(q){ guard(q,'position','static'); guard(q,'margin','0'); guard(q,'padding','0'); guard(q,'height','auto'); guard(q,'max-height','none');
           guard(q,'font-size','clamp(28px, 9.2vw, 46px)'); guard(q,'line-height','1.06'); guard(q,'letter-spacing','-.02em');
           guard(q,'width','100%'); guard(q,'max-width','100%'); }
    var lines=h.querySelectorAll('.pf-question .pf-line, .pf-question span');
    for(var i=0;i<lines.length;i++){ guard(lines[i],'display','block'); guard(lines[i],'position','static'); }
    var intro=h.querySelector('.pf-intro');
    if(intro){ guard(intro,'position','static'); guard(intro,'margin','16px 0 0'); guard(intro,'padding','0');
               guard(intro,'height','auto'); guard(intro,'max-height','none');
               guard(intro,'font-size','clamp(13px, 3.7vw, 16px)'); guard(intro,'line-height','1.45');
               guard(intro,'max-width','100%'); guard(intro,'width','100%'); }
    var act=h.querySelector('.pf-hero-actions');
    if(act){ guard(act,'position','static'); guard(act,'display','flex'); guard(act,'flex-direction','row');
             guard(act,'flex-wrap','wrap'); guard(act,'align-items','center'); guard(act,'gap','10px');
             guard(act,'margin','20px 0 0'); guard(act,'height','auto'); guard(act,'max-height','none'); }
    var st=h.querySelector('.pf-avatar-stage');
    if(st){
      guard(st,'position','relative'); guard(st,'inset','auto');
      guard(st,'width','min(74vw, 320px)'); guard(st,'max-width','min(74vw, 320px)');
      guard(st,'height','auto'); guard(st,'max-height','none');
      guard(st,'aspect-ratio','1 / 1');
      guard(st,'margin','max(52px, 13vw) auto 0');
      guard(st,'padding','0'); guard(st,'transform','none'); guard(st,'overflow','visible');
      guard(st,'display','block'); guard(st,'z-index','1');
      var ims=st.querySelectorAll('img');
      var active=st.querySelector('.pf-avatar-img.pf-pose-on')||st.querySelector('.pf-avatar-img')||null;
      for(var j=0;j<ims.length;j++){
        var el=ims[j];
        if(el.className && String(el.className).indexOf('pf-fx-mark')>=0) continue;
        if(el!==active){ guard(el,'display','none'); guard(el,'opacity','0'); guard(el,'visibility','hidden'); continue; }
        guard(el,'display','block'); guard(el,'opacity','1'); guard(el,'visibility','visible');
        guard(el,'position','absolute'); guard(el,'left','0'); guard(el,'top','0');
        guard(el,'width','100%'); guard(el,'height','100%');
        guard(el,'object-fit','contain'); guard(el,'object-position','50% 100%');
        guard(el,'max-width','none'); guard(el,'max-height','none');
      }
    }
  }

  function mark(){
    var st=document.querySelector('.pf-avatar-stage'), mk=document.querySelector('.pf-fx-mark');
    if(!st||!mk) return;
    if(mk.parentNode!==st) st.appendChild(mk);
    guard(mk,'display','block');
    guard(mk,'position','absolute');
    guard(mk,'left','6%');
    guard(mk,'right','auto');
    guard(mk,'top','auto');
    guard(mk,'bottom','calc(100% + 2px)');
    guard(mk,'width','17%');
    guard(mk,'height','auto');
    guard(mk,'max-width','none'); guard(mk,'max-height','none');
    guard(mk,'translate','none'); guard(mk,'transform','none');
    guard(mk,'opacity','1'); guard(mk,'visibility','visible');
    guard(mk,'z-index','3'); guard(mk,'pointer-events','none');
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

  function brandsGrid(){
    var mq=document.querySelector('#brands .pf-brandmarquee');
    if(!mq) return;
    var uniq=[], seen={};
    var cells=document.querySelectorAll('#brands .pf-brandcell img');
    for(var i=0;i<cells.length;i++){
      var s=cells[i].getAttribute('src')||'';
      if(!s||seen[s]) continue; seen[s]=1; uniq.push({src:s, alt:cells[i].getAttribute('alt')||''});
    }
    if(uniq.length<4) return;
    var cols=4, rowsN=3, need=cols*rowsN;
    var grid=mq.querySelector('.pf-brandgrid');
    if(!grid){
      grid=document.createElement('div');
      grid.className='pf-brandgrid';
      mq.appendChild(grid);
      for(var r=0;r<rowsN;r++){
        var row=document.createElement('div');
        row.className='pf-brandgrid-row';
        for(var c=0;c<cols;c++){
          var pick=uniq[Math.floor((r*cols+c)*uniq.length/need)];
          var card=document.createElement('div');
          card.className='pf-brandgrid-card';
          var im=document.createElement('img');
          im.src=pick.src; im.alt=pick.alt; im.loading='lazy'; im.decoding='async';
          card.appendChild(im); row.appendChild(card);
        }
        grid.appendChild(row);
      }
    }
    var oldRows=mq.querySelector('.m26-rows');
    if(oldRows){ guard(oldRows,'display','none'); }
    guard(grid,'display','grid'); guard(grid,'grid-template-columns','repeat(1, minmax(0,1fr))');
    guard(grid,'gap','8px'); guard(grid,'width','100%'); guard(grid,'height','auto');
    guard(grid,'max-height','none'); guard(grid,'overflow','visible'); guard(grid,'position','relative');
    var rows=grid.children;
    for(var q=0;q<rows.length;q++){
      var rowEl=rows[q];
      guard(rowEl,'display','grid');
      guard(rowEl,'grid-template-columns','repeat('+cols+', minmax(0,1fr))');
      guard(rowEl,'gap','8px');
      guard(rowEl,'transform','none');
      guard(rowEl,'width','100%'); guard(rowEl,'height','auto');
      var cs=rowEl.children;
      for(var z=0;z<cs.length;z++){
        var card2=cs[z];
        guard(card2,'display','flex'); guard(card2,'align-items','center'); guard(card2,'justify-content','center');
        guard(card2,'width','auto'); guard(card2,'height','auto');
        guard(card2,'aspect-ratio','2.2 / 1');
        guard(card2,'border-radius','10px');
        guard(card2,'overflow','hidden');
        guard(card2,'background','rgba(255,255,255,.03)');
        var img2=card2.querySelector('img');
        if(img2){
          guard(img2,'display','block'); guard(img2,'width','100%'); guard(img2,'height','100%');
          guard(img2,'max-width','100%'); guard(img2,'max-height','100%');
          guard(img2,'object-fit','contain'); guard(img2,'object-position','50% 50%');
          guard(img2,'padding','9px'); guard(img2,'box-sizing','border-box');
        }
      }
    }
    guard(mq,'height','auto'); guard(mq,'max-height','none'); guard(mq,'overflow','visible');
  }

  function caseCard(){
    var card=document.querySelector('#root .pf-cav-card');
    var clip=document.querySelector('#root .pf-cav-clip');
    if(!card) return;
    var img=card.querySelector('img');
    if(img){
      set(img,'width','100%'); set(img,'height','100%');
      set(img,'object-fit','cover'); set(img,'object-position','50% 50%');
      set(img,'display','block');
    }
    set(card,'overflow','hidden');
    if(clip){ set(clip,'overflow','hidden'); }
  }

  function scrollMargin(){
    var secs=document.querySelectorAll('#root section, section');
    for(var i=0;i<secs.length;i++){ guard(secs[i],'scroll-margin-top','52px'); }
  }
  function fix(){ unsnapRootOnly(); hero(); mark(); services(); proc(); processFit(); icons(); closing(); brands(); brandsGrid(); caseCard(); contactFit(); about(); scrollMargin(); }
  function unsnapRootOnly(){
    var root=document.getElementById('root');
    if(root) root.style.setProperty('scroll-snap-type','none','important');
  }
  fix();
  setInterval(fix,700);
  window.addEventListener('resize',fix);
})();
