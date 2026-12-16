(function(){
  function fix(){
    var hero=document.querySelector('.pf-hero');
    if(hero){
      var st=hero.querySelector('.pf-avatar-stage');
      if(st){
        var s=Math.min(285, Math.round(window.innerWidth*0.73));
        st.style.setProperty('width',s+'px','important');
        st.style.setProperty('height',s+'px','important');
        st.style.setProperty('max-width','none','important');
        st.style.setProperty('max-height','none','important');
        st.style.setProperty('margin-bottom','60px','important');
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
