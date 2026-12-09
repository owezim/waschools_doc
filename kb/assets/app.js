
function filterTasks(){
  var q = document.getElementById('kb-search').value.trim().toLowerCase();
  document.querySelectorAll('.card').forEach(function(c){
    var hay = c.getAttribute('data-search');
    c.setAttribute('data-match', (!q || hay.indexOf(q) !== -1) ? '1' : '0');
  });
  document.querySelectorAll('.category').forEach(function(cat){
    var any = cat.querySelectorAll('.card[data-match="1"]').length > 0;
    cat.style.display = any ? '' : 'none';
  });
}
function setMode(mode){
  document.querySelectorAll('[data-mode]').forEach(function(el){
    el.style.display = (el.getAttribute('data-mode') === mode) ? '' : 'none';
  });
  document.querySelectorAll('.toggle button').forEach(function(b){
    b.classList.toggle('active', b.getAttribute('data-set') === mode);
  });
  var vw = document.querySelector('.video-wrap');
  if (vw) vw.classList.toggle('mobile-mode', mode === 'mobile');
  var vids = document.querySelectorAll('video[data-mode]');
  vids.forEach(function(v){
    if (v.getAttribute('data-mode') !== mode && !v.paused) v.pause();
  });
  try { localStorage.setItem('kb-mode', mode); } catch(e){}
}
document.addEventListener('DOMContentLoaded', function(){
  var saved = (function(){ try { return localStorage.getItem('kb-mode'); } catch(e){ return null; } })();
  if (document.querySelector('.toggle')) setMode(saved === 'mobile' ? 'mobile' : 'desktop');
});
