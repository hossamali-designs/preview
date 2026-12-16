(function(){
  if(!document.getElementById('pf-mark-css')){
    var s0=document.createElement('style');
    s0.id='pf-mark-css';
    s0.textContent='@keyframes pf-mark-bob{0%,100%{translate:0 0}50%{translate:0 -11px}}';
    document.head.appendChild(s0);
  }
  var SCALE=1.3;
  function fix(){
    var hero=document.querySelector('.pf-hero');
    if(hero){
      var st=hero.querySelector('.pf-avatar-stage');
      if(st){
        var w=Math.min(285, Math.round(window.innerWidth*0.73));
        st.style.setProperty('width',w+'px','important');
        st.style.setProperty('height',w+'px','important');
        st.style.setProperty('max-width','none','important');
        st.style.setProperty('max-height','none','important');
        st.style.setProperty('margin-bottom','60px','important');
        st.style.setProperty('transform','scale('+SCALE+')','important');
        st.style.setProperty('transform-origin','50% 100%','important');
        var sr=st.getBoundingClientRect();
        var cx=sr.left+sr.width/2;
        var bottom=sr.bottom;
        var mk=st.querySelector('.pf-fx-mark');
        if(mk){
          var markTop=(w-(bottom-352)/SCALE);
          var markLeft=(w/2+(88-cx)/SCALE);
          mk.style.setProperty('display','block','important');
          mk.style.setProperty('position','absolute','important');
          mk.style.setProperty('left',Math.round(markLeft)+'px','important');
          mk.style.setProperty('right','auto','important');
          mk.style.setProperty('top',Math.round(markTop)+'px','important');
          mk.style.setProperty('bottom','auto','important');
          mk.style.setProperty('width',Math.round(86/SCALE)+'px','important');
          mk.style.setProperty('height','auto','important');
          mk.style.setProperty('max-width','none','important');
          mk.style.setProperty('max-height','none','important');
          mk.style.setProperty('opacity','1','important');
          mk.style.setProperty('visibility','visible','important');
          mk.style.setProperty('transform','none','important');
          mk.style.setProperty('transform-origin','50% 50%','important');
          mk.style.setProperty('z-index','4','important');
          mk.style.setProperty('pointer-events','none','important');
          mk.style.setProperty('filter','drop-shadow(0 0 14px rgba(255,214,90,.5))','important');
          mk.style.setProperty('animation','pf-mark-bob 3.6s ease-in-out infinite','important');
        }
      }
    }
    var cta=document.querySelector('.pf > .pf-reveal .pf-cta');
    if(cta){
      var h=Math.max(0, Math.round(window.innerHeight)-52);
      cta.style.setProperty('min-height','0','important');
      cta.style.setProperty('height',h+'px','important');
      cta.style.setProperty('max-height',h+'px','important');
    }
  }
  fix();
  setInterval(fix,700);
  window.addEventListener('resize',fix);
})();
