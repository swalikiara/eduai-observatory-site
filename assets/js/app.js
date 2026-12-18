(function(){
  var doc=document.documentElement; doc.classList.add('js');
  var tabs=[].slice.call(document.querySelectorAll('.tabs [role="tab"]'));
  var panels={problem:document.getElementById('problem'),observatory:document.getElementById('observatory'),roadmap:document.getElementById('roadmap')};
  var order=['problem','observatory','roadmap','all'];

  function show(key,push){
    if(order.indexOf(key)<0)key='problem';
    Object.keys(panels).forEach(function(k){panels[k].hidden=!(key==='all'||k===key)});
    tabs.forEach(function(t){var on=t.dataset.tab===key;t.setAttribute('aria-selected',on);t.tabIndex=on?0:-1});
    var panelsWrap=document.getElementById('panels');
    // The "All" tab controls the whole continuous region
    if(push&&history.replaceState)history.replaceState(null,'','#'+key);
  }
  tabs.forEach(function(t,i){
    t.addEventListener('click',function(){show(t.dataset.tab,true)});
    t.addEventListener('keydown',function(e){
      var n=null;
      if(e.key==='ArrowRight')n=(i+1)%tabs.length;
      else if(e.key==='ArrowLeft')n=(i-1+tabs.length)%tabs.length;
      else if(e.key==='Home')n=0; else if(e.key==='End')n=tabs.length-1;
      if(n!==null){e.preventDefault();tabs[n].focus();show(tabs[n].dataset.tab,true)}
    });
  });
  window.addEventListener('hashchange',function(){show(location.hash.slice(1),false)});
  show(location.hash.slice(1),false);

  // profile details toggle (small screens)
  var btn=document.querySelector('.more-toggle'),more=document.getElementById('profile-more');
  if(btn&&more)btn.addEventListener('click',function(){var o=more.classList.toggle('open');btn.setAttribute('aria-expanded',o)});

  // optional GitHub link
  var cfg=window.EDUAI_CONFIG||{},link=document.getElementById('repo-link');
  if(link&&cfg.github){link.href=cfg.github;link.target='_blank';link.rel='noopener';link.hidden=false}
})();
