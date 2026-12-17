/* fluid hero: standalone. Runs once on load, once on resize. No observers, no intervals. */
(function(){
  var MARK_CLASS='pf-mark';
  function build(){
    var sec=document.querySelector('section.pf-hero');
    if(!sec) return false;
    // stop the long file's hero/mark from touching this section again
    sec.classList.remove('pf-hero');
    sec.classList.add('pf-hero-fluid');
    sec.id='pf-hero-fluid';

    var kick=sec.querySelector('.pf-kicker');
    var qa=sec.querySelector('.pf-qa');
    var intro=sec.querySelector('.pf-intro');
    var act=sec.querySelector('.pf-hero-actions');
    var stage=sec.querySelector('.pf-avatar-stage');
    if(!qa||!intro||!act||!stage) return false;

    // the question mark gets its own row, out of the stage
    var mk=sec.querySelector('img.pf-fx-mark, .pf-fx-mark');
    var slot=document.createElement('div');
    slot.className='pf-mark-slot';
    if(mk){
      mk.className=MARK_CLASS;
      slot.appendChild(mk);
      var ip=function(p,v){ mk.style.setProperty(p,v,'important'); };
      ip('position','static'); ip('top','auto'); ip('left','auto'); ip('right','auto'); ip('bottom','auto');
      ip('z-index','auto'); ip('transform','none'); ip('margin','0'); ip('display','block');
      ip('width','var(--pf-mark-w,52px)'); ip('height','auto'); ip('max-width','none'); ip('max-height','none');
      ip('opacity','1'); ip('visibility','visible');
    }

    // rebuild the order: kicker, heading, paragraph, buttons, mark, head
    var order=[kick, qa, intro, act, slot, stage];
    for(var i=0;i<order.length;i++){ if(order[i]) sec.appendChild(order[i]); }

    // one visible pose frame
    var imgs=stage.querySelectorAll('img');
    var active=stage.querySelector('img.pf-pose-on')||imgs[0]||null;
    for(var j=0;j<imgs.length;j++){
      imgs[j].style.setProperty('display', imgs[j]===active?'block':'none','important');
    }

    // the old build hid this row while the hero carried its class; keep it hidden
    var pk=sec.querySelector('.pf-hero-picker');
    if(pk) pk.style.setProperty('display','none','important');
    var ip2=function(p,v){ sec.style.setProperty(p,v,'important'); };
    // inline values win over whatever the page's own scripts already wrote
    function put(el,map){ if(!el) return; for(var k in map){ el.style.setProperty(k,map[k],'important'); } }
    put(kick,{'position':'static','margin':'0','padding':'0','height':'auto','transform':'none'});
    put(qa,{'position':'static','margin':'18px 0 0','padding':'0','height':'auto','max-height':'none','transform':'none'});
    put(sec.querySelector('.pf-question'),{'position':'static','margin':'0','padding':'0','height':'auto','max-height':'none',
      'font-size':'clamp(28px,9.2vw,46px)','line-height':'1.06','width':'100%','max-width':'100%'});
    put(intro,{'position':'static','margin':'18px 0 0','padding':'0','height':'auto','max-height':'none',
      'font-size':'clamp(13px,3.7vw,16px)','line-height':'1.45','width':'100%','max-width':'100%'});
    put(act,{'position':'static','margin':'22px 0 0','padding':'0','height':'auto','max-height':'none',
      'display':'grid','grid-template-columns':'1fr 1fr','gap':'10px','width':'100%'});
    var pri=act.querySelector('.pf-btn-primary'); if(pri) pri.style.setProperty('grid-column','1/-1','important');
    put(slot,{'display':'flex','align-items':'flex-end','justify-content':'flex-start','margin':'20px 0 0',
      'padding':'0 0 0 4%','height':'auto','width':'100%','position':'relative'});
    put(stage,{'position':'relative','inset':'auto','display':'block','width':'min(78vw,320px)','max-width':'min(78vw,320px)',
      'height':'auto','max-height':'none','aspect-ratio':'1/1','margin':'10px auto 0','padding':'0','transform':'none'});
    var si=stage.querySelectorAll('img');
    for(var k2=0;k2<si.length;k2++){ si[k2].style.setProperty('position','absolute','important');
      si[k2].style.setProperty('left','0','important'); si[k2].style.setProperty('top','0','important');
      si[k2].style.setProperty('width','100%','important'); si[k2].style.setProperty('height','100%','important');
      si[k2].style.setProperty('object-fit','contain','important'); si[k2].style.setProperty('object-position','50% 100%','important'); }

    ip2('min-height','0'); ip2('height','auto'); ip2('max-height','none');
    var st=document.createElement('style');
    st.id='pf-hero-fluid-css';
    st.textContent = [
      '#pf-hero-fluid{display:flex!important;flex-direction:column!important;justify-content:flex-start!important;',
      'align-items:stretch!important;height:auto!important;min-height:0!important;max-height:none!important;',
      'padding:72px 0 28px!important;margin:0!important;overflow:visible!important;box-sizing:border-box!important;',
      'position:relative!important;row-gap:0!important;background:transparent!important}',
      '#pf-hero-fluid .pf-kicker{position:static!important;margin:0!important;padding:0!important;height:auto!important;display:block!important}',
      '#pf-hero-fluid .pf-qa{position:static!important;margin:18px 0 0!important;padding:0!important;height:auto!important;',
      'max-height:none!important;transform:none!important;display:block!important;inset:auto!important}',
      '#pf-hero-fluid .pf-question{position:static!important;margin:0!important;padding:0!important;height:auto!important;',
      'max-height:none!important;font-size:clamp(28px,9.2vw,46px)!important;line-height:1.06!important;',
      'letter-spacing:-.02em!important;width:100%!important;max-width:100%!important;display:block!important;inset:auto!important}',
      '#pf-hero-fluid .pf-question span,#pf-hero-fluid .pf-question .pf-line{display:block!important;position:static!important}',
      '#pf-hero-fluid .pf-intro{position:static!important;margin:16px 0 0!important;padding:0!important;height:auto!important;',
      'max-height:none!important;font-size:clamp(13px,3.7vw,16px)!important;line-height:1.45!important;',
      'max-width:100%!important;width:100%!important;inset:auto!important}',
      '#pf-hero-fluid .pf-hero-actions{position:static!important;display:flex!important;flex-direction:row!important;',
      'flex-wrap:wrap!important;align-items:center!important;gap:10px!important;margin:20px 0 0!important;',
      'height:auto!important;max-height:none!important;inset:auto!important}',
      '#pf-hero-fluid .pf-mark-slot{display:flex!important;align-items:flex-end!important;justify-content:flex-start!important;',
      'width:100%!important;height:auto!important;margin:18px 0 0!important;padding:0 0 0 4%!important;',
      'position:relative!important;overflow:visible!important;box-sizing:border-box!important}',
      '#pf-hero-fluid img.pf-mark{position:static!important;display:block!important;left:auto!important;right:auto!important;',
      'top:auto!important;bottom:auto!important;width:var(--pf-mark-w,52px)!important;height:auto!important;',
      'max-width:none!important;max-height:none!important;min-width:0!important;transform:none!important;',
      'translate:none!important;opacity:1!important;visibility:visible!important;margin:0!important}',
      '#pf-hero-fluid .pf-avatar-stage{position:relative!important;inset:auto!important;display:block!important;',
      'width:min(78vw,320px)!important;max-width:min(78vw,320px)!important;height:auto!important;max-height:none!important;',
      'aspect-ratio:1/1!important;margin:8px auto 0!important;padding:0!important;transform:none!important;overflow:visible!important;',
      'box-sizing:border-box!important}',
      '#pf-hero-fluid .pf-avatar-stage img{position:absolute!important;left:0!important;top:0!important;',
      'width:100%!important;height:100%!important;max-width:none!important;max-height:none!important;',
      'object-fit:contain!important;object-position:50% 100%!important;transform:none!important}'
    ].join('');
    document.head.appendChild(st);
    return true;
  }
  function size(){
    var stage=document.querySelector('#pf-hero-fluid .pf-avatar-stage');
    var sec=document.getElementById('pf-hero-fluid');
    if(!stage||!sec) return;
    var w=stage.getBoundingClientRect().width||240;
    sec.style.setProperty('--pf-mark-w', Math.round(w*0.16)+'px');
  }
  function run(){ if(build()) size(); else size(); }
  if(document.readyState==='loading'){ document.addEventListener('DOMContentLoaded',run); } else { run(); }
  var t=null;
  window.addEventListener('resize',function(){ clearTimeout(t); t=setTimeout(run,120); });
  window.addEventListener('load',run);
})();
