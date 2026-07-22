const progress=document.querySelector('.progress span');
const menu=document.querySelector('.menu');
const toggle=document.querySelector('.menu-toggle');

const observer=new IntersectionObserver((entries)=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
},{threshold:.14});

document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));

window.addEventListener('scroll',()=>{
  const max=document.documentElement.scrollHeight-window.innerHeight;
  progress.style.width=((window.scrollY/max)*100)+'%';
});

toggle?.addEventListener('click',()=>{
  const open=menu.classList.toggle('open');
  toggle.setAttribute('aria-expanded',String(open));
});

document.querySelectorAll('.menu a').forEach(link=>link.addEventListener('click',()=>{
  menu.classList.remove('open');
  toggle?.setAttribute('aria-expanded','false');
}));
