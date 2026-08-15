document.addEventListener('DOMContentLoaded', function(){
  const els = document.querySelectorAll('.reveal, .stat');
  const obs = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('in'); } });
  }, {threshold:.15});
  els.forEach(el=>obs.observe(el));
});
