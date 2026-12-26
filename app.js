// 主题切换（深色/浅色，记住选择）
(function(){
  var saved=null;
  try{saved=localStorage.getItem('theme');}catch(e){}
  if(saved){document.documentElement.setAttribute('data-theme',saved);}
  else if(window.matchMedia&&window.matchMedia('(prefers-color-scheme: dark)').matches){
    document.documentElement.setAttribute('data-theme','dark');
  }
  document.addEventListener('DOMContentLoaded',function(){
    var btn=document.getElementById('themeBtn');
    if(!btn)return;
    function icon(){btn.textContent=document.documentElement.getAttribute('data-theme')==='dark'?'☀':'☾';}
    icon();
    btn.addEventListener('click',function(){
      var next=document.documentElement.getAttribute('data-theme')==='dark'?'light':'dark';
      document.documentElement.setAttribute('data-theme',next);
      try{localStorage.setItem('theme',next);}catch(e){}
      icon();
    });
  });
})();

// 首页：文章列表渲染 + 标签筛选 + 站内搜索
(function(){
  var listEl=document.getElementById('postList');
  if(!listEl||typeof POSTS==='undefined')return;
  var tagsEl=document.getElementById('tagBar');
  var searchEl=document.getElementById('searchInput');
  var emptyEl=document.getElementById('emptyTip');
  var activeTag='全部';

  var allTags=['全部'];
  POSTS.forEach(function(p){p.tags.forEach(function(t){if(allTags.indexOf(t)<0)allTags.push(t);});});
  allTags.forEach(function(t){
    var b=document.createElement('button');
    b.className='tag'+(t===activeTag?' active':'');
    b.textContent=t;
    b.addEventListener('click',function(){
      activeTag=t;
      tagsEl.querySelectorAll('.tag').forEach(function(x){x.classList.toggle('active',x.textContent===t);});
      render();
    });
    tagsEl.appendChild(b);
  });

  function render(){
    var q=(searchEl.value||'').trim().toLowerCase();
    var html='';
    var count=0;
    POSTS.forEach(function(p){
      if(activeTag!=='全部'&&p.tags.indexOf(activeTag)<0)return;
      if(q&&(p.title+' '+p.summary+' '+p.tags.join(' ')).toLowerCase().indexOf(q)<0)return;
      count++;
      html+='<a class="card" href="'+p.url+'">'
        +'<div class="meta"><span>'+p.date+'</span>'
        +p.tags.map(function(t){return '<span class="t">'+t+'</span>';}).join('')
        +'</div><h2>'+p.title+'</h2><p>'+p.summary+'</p></a>';
    });
    listEl.innerHTML=html;
    emptyEl.style.display=count?'none':'block';
  }
  searchEl.addEventListener('input',render);
  render();
})();
