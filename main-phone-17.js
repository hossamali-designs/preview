(function(){
  function add(){
    var a=document.getElementById('about');
    if(!a) return;
    if(a.querySelector('.pf-about-cta')) return;
    var el=document.createElement('a');
    el.className='pf-about-cta';
    el.href='#contact';
    el.setAttribute('aria-label','Let us talk, go to contact');
    el.innerHTML='<span aria-hidden="true">\uD83D\uDCAC</span> Let\u2019s Talk <span aria-hidden="true">\u2197</span>';
    a.appendChild(el);
  }
  add();
  setInterval(add,900);
})();

(function(){
  function fixServices(){
    var s=document.querySelector('.pf-services');
    if(s){
      s.style.setProperty('height','auto','important');
      s.style.setProperty('max-height','none','important');
      s.style.setProperty('overflow','visible','important');
    }
  }
  fixServices();
  setInterval(fixServices,900);
})();
