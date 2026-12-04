document.addEventListener('DOMContentLoaded',()=>{
const menu=document.querySelector('.menu-btn'),nav=document.querySelector('.nav-links');
menu.addEventListener('click',()=>nav.classList.toggle('open'));
document.querySelectorAll('.nav-links a').forEach(a=>a.addEventListener('click',()=>nav.classList.remove('open')));
const bar=document.querySelector('.navbar');window.addEventListener('scroll',()=>bar.classList.toggle('scrolled',scrollY>50),{passive:true});
const reveal=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');reveal.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>reveal.observe(el));
const list=document.getElementById('playlist');const step=()=>list.querySelector('.playlist-card').getBoundingClientRect().width+14;
document.getElementById('next').addEventListener('click',()=>list.scrollBy({left:step(),behavior:'smooth'}));
document.getElementById('prev').addEventListener('click',()=>list.scrollBy({left:-step(),behavior:'smooth'}));


const player=document.getElementById('player'),
    playerTitle = document.getElementById('player-title');
const names={'videos/lesson1.mp4':'လက်လွှဲခါးလှည့်အက',
    'videos/lesson2.mp4':'ခြေနောက်ထိုးအက',
    'videos/lesson3.mp4':'စင်ရော်တောင်လက်ပစ်အက',
    'videos/lesson4.mp4':'ခရုပတ်အက',
    'videos/lesson5.mp4':'ဘယ်လှန်ညာမှောက်တစ်ဆင့်အက'};
function load(src){if(!src)return;player.pause();
    player.src=src;
    player.load();
    title.textContent=names[src]||'အကသင်ခန်းစာ';
    player.play().catch(()=>{});
    document.querySelector('.player').scrollIntoView({behavior:'smooth',block:'center'})}
    document.querySelectorAll('.playlist-card,.popular-row button').forEach(el=>el.addEventListener('click',()=>load(el.dataset.video)));


const modal=document.getElementById('modal'),mv=document.getElementById('modal-video');
function close(){mv.pause();mv.removeAttribute('src');mv.load();modal.classList.remove('show');document.body.style.overflow=''}
document.querySelectorAll('.modal-open').forEach(el=>el.addEventListener('click',()=>{player.pause();mv.src=el.dataset.video;modal.classList.add('show');document.body.style.overflow='hidden';mv.play().catch(()=>{})}));
document.getElementById('close').addEventListener('click',close);modal.addEventListener('click',e=>{if(e.target===modal)close()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&modal.classList.contains('show'))close()});
});

