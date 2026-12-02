/* Interactions for the current Figma screens. */
(() => {
 const $ = (q, root=document) => root.querySelector(q);
 const $$ = (q, root=document) => [...root.querySelectorAll(q)];
 $$('.catalog-goal-panel .goal-options a, .interior-contract, .certificate-link').forEach(link=>{
  const redraw=()=>{link.classList.remove('is-underlining');void link.offsetWidth;link.classList.add('is-underlining');};
  link.addEventListener('pointerenter',redraw);link.addEventListener('focus',redraw);
  link.addEventListener('animationend',()=>link.classList.remove('is-underlining'));
 });
 const hero=$('.catalog-hero');
 if(hero){
  const panel=$('#goal-panel',hero),open=$('[data-goal-open]',hero),close=$('[data-goal-close]',hero);
  let animations=[];
  function showGoals(show,focus=true){
   animations.forEach(a=>a.cancel());animations=[];
   hero.classList.toggle('is-selecting',show);panel.hidden=!show;open.setAttribute('aria-expanded',String(show));
   if(show){
    if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
     const elements=$$('.goal-heading p,.goal-heading h2,.goal-options h2,.goal-options a',panel);
     const rows=[...new Set(elements.map(e=>Math.round(e.getBoundingClientRect().top/16)*16))].sort((a,b)=>a-b);
     elements.forEach(e=>{const row=rows.indexOf(Math.round(e.getBoundingClientRect().top/16)*16);animations.push(e.animate([{opacity:0,transform:'translateY(-18px)',filter:'blur(5px)'},{opacity:1,transform:'translateY(0)',filter:'blur(0)'}],{duration:550,delay:150+row*90,easing:'cubic-bezier(.22,.61,.36,1)',fill:'both'}));});
    }
    if(focus)close.focus({preventScroll:true});
   }else if(focus)open.focus({preventScroll:true});
  }
  open.addEventListener('click',()=>showGoals(true));close.addEventListener('click',()=>showGoals(false));
  hero.addEventListener('keydown',e=>{if(e.key==='Escape'&&!panel.hidden)showGoals(false)});
  const params=new URLSearchParams(location.search);if(params.get('goal')==='1')showGoals(true,false);
 }
 const groups=$$('.catalog-group');
 const catalog=$('#catalog-content');
 function selectGroup(value){
  $$('[data-catalog-group]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.catalogGroup===value)));
  const exists=groups.some(g=>g.dataset.groupName===value);
  groups.forEach(g=>g.hidden=exists&&value!=='Все'&&g.dataset.groupName!==value);
  const empty=$('.empty-results');if(empty)empty.hidden=true;
 }
 $$('[data-catalog-group]').forEach(b=>b.addEventListener('click',()=>selectGroup(b.dataset.catalogGroup)));
 $$('[data-catalog-filter] button').forEach(b=>b.addEventListener('click',()=>{
  const row=b.closest('[data-catalog-filter]');
  if(row.dataset.catalogFilter==='category'){
   if(b.dataset.value==='Инъекционные методики'&&!document.body.classList.contains('page-injections')){location.href='injections.html#catalog-content';return;}
   if(document.body.classList.contains('page-injections')&&['Уход','Пилинг','Чистка лица','Brow Bar + Eyelashes'].includes(b.dataset.value)){location.href='catalog.html?group='+encodeURIComponent(b.dataset.value)+'#catalog-content';return;}
  }
  $$('button',row).forEach(x=>x.setAttribute('aria-pressed',String(x===b)));
  selectGroup('Все');
 }));
 if(catalog){
  const params=new URLSearchParams(location.search);
  if(params.has('group'))selectGroup(params.get('group'));
  const labels={hair:'Hair-студия',body:'Body-студия',nail:'Nail-студия',epilation:'Студия эпиляции',men:'Услуги для мужчин'};
  if(labels[params.get('direction')])$$('[data-catalog-filter="direction"] button').find(b=>b.dataset.value===labels[params.get('direction')])?.click();
  if(params.get('category')==='hardware')$$('[data-catalog-filter="category"] button').find(b=>b.dataset.value==='Аппаратные методики')?.click();
 }
})();
