(function(){
  function fix(){
    var s=document.querySelector('.pf-services');
    if(s){
      s.style.setProperty('height','auto','important');
      s.style.setProperty('max-height','none','important');
      s.style.setProperty('overflow','visible','important');
    }
    var sec=document.getElementById('services');
    if(sec){ sec.style.setProperty('gap','10px','important'); }
    var dup=document.querySelector('#about .pf-about-cta');
    if(dup&&dup.parentNode){ dup.parentNode.removeChild(dup); }
    var a=document.getElementById('about');
    if(a){
      var person=a.querySelector('.pf-about-person');
      if(person && a.firstElementChild!==person){ a.insertBefore(person, a.firstElementChild); }
    }
  }
  fix();
  setInterval(fix,700);
})();
