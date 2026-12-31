// Мобильное меню Balance Club. Ссылки и логотип берём из текущей шапки.
(() => {
  const trigger = document.querySelector('.menu-toggle');
  const header = document.querySelector('.site-header');
  if (!trigger || !header) return;
  const media = matchMedia('(max-width: 850px)');
  const arrow = '<svg class="bc-arrow" aria-hidden="true" viewBox="0 0 8 10"><path d="M4 10C3.55816 10 3.2 9.60642 3.2 9.12088V3.04853L1.37432 5.11745C1.06672 5.46602 0.560237 5.47464 0.243116 5.13662C-0.0740842 4.79859 -0.0819242 4.24202 0.225676 3.89354L3.42568 0.267121C3.57632 0.0963694 3.78352 0 4 0C4.21648 0 4.42368 0.0963694 4.57432 0.267121L7.77432 3.89354C8.08192 4.24202 8.07409 4.79859 7.75689 5.13662C7.43976 5.47464 6.93328 5.46602 6.62568 5.11745L4.8 3.04853V9.12088C4.8 9.60642 4.44184 10 4 10Z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/></svg>';
  const names = ['Косметология','Массаж и тело','Волосы','Маникюр и педикюр','Лазерная эпиляция','Услуги для мужчин'];
  const items = [
    ['Эстетическая косметология','Аппаратные методики','Инъекционные методики'],
    ['Массаж','LPG-массаж','Программы ухода за телом'],
    ['Лечение волос','Укладка','Окрашивание'],
    ['Маникюр','Педикюр'],
    ['Лазерная эпиляция','Электроэпиляция','Шугаринг'],
    ['Уточнить услуги по телефону']
  ];
  const url = (i,j) => i===5 ? 'tel:+79264790550' :
    (i===0 && j===2 ? 'injections.html' : 'catalog.html')+'?section='+i+'-'+j;
  const nav = [...document.querySelectorAll('#navigation a')].map(a=>[a.textContent.trim(),a.getAttribute('href')]);
  const link = (text,href) => '<a href="'+href+'">'+text+'</a>';
  const dialog = document.createElement('dialog');
  dialog.id = 'bc-mobile';
  dialog.setAttribute('aria-label','Меню сайта');
  dialog.innerHTML = `<div class="bc-shell">
    <div class="bc-top"><button class="bc-close" aria-label="Закрыть меню" autofocus></button></div>
    <label class="bc-find"><svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><circle cx="8" cy="8" r="6.4"/><path d="m13 13 5 5"/></svg><input type="search" placeholder="Поиск по сайту" aria-label="Поиск по сайту" autocomplete="off"></label>
    <div class="bc-scroll">
      <nav class="bc-main" aria-label="Разделы сайта"><button>Услуги${arrow}</button>${nav.filter(([t])=>t!=='Услуги').map(a=>link(...a)).join('')}</nav>
      <div class="bc-list" hidden><button class="bc-back" aria-label="Вернуться в меню">${arrow}Услуги</button>
      ${names.map((name,i)=>`<button class="bc-parent" aria-expanded="false" aria-controls="bc-group-${i}">${name}</button><div id="bc-group-${i}" class="bc-sub" hidden>${items[i].map((item,j)=>link(item+arrow,url(i,j))).join('')}</div>`).join('')}
      <a class="bc-all" href="catalog.html">Весь каталог</a></div>
      <div class="bc-search" hidden><button class="bc-back">${arrow}Назад в меню</button><div aria-live="polite"></div></div>
    </div>
    <div class="bc-bottom"><a href="tel:+79264790550">+7 (926) 479-05-50</a><button>Запись на приём</button></div>
  </div>`;
  document.body.append(dialog);
  const find = s=>dialog.querySelector(s);
  const logo = header.querySelector('.header-logo').cloneNode(true);
  logo.className='bc-logo';
  find('.bc-top').prepend(logo);
  const main=find('.bc-main'), list=find('.bc-list'), search=find('.bc-search'), input=find('input');
  const parents=[...list.querySelectorAll('.bc-parent')];
  const index=[...nav,['Абонементы','subscriptions.html'],['Подарочные сертификаты','certificates.html'],['Релатокс','service.html'],['Чистка лица',url(0,0)+'&type=clean'],['Пилинг',url(0,0)+'&type=peel'],['Уход',url(0,0)+'&type=care'],['Лицензии и документы','documents.html'],...items.flatMap((row,i)=>row.map((t,j)=>[t,url(i,j),names[i]]))];
  const normalize=s=>s.toLowerCase().replace(/ё/g,'е').trim();
  function results(){
    const q=normalize(input.value);
    const found=q ? index.filter(row=>normalize(row[0]+' '+(row[2]||'')).includes(q)) :
      ['Чистка лица','LPG-массаж','Укладка','Пилинг'].map(t=>index.find(r=>r[0]===t));
    search.querySelector('div').innerHTML='<p>'+(q?'Результаты поиска':'Часто ищут')+'</p>'+
      (found.length?found.map(([t,h])=>link(t,h)).join(''):'Ничего не найдено. Попробуйте другое название.');
    find('.bc-scroll').scrollTop=0;
  }
  function expand(i){
    parents.forEach((b,k)=>{b.setAttribute('aria-expanded',String(i===k));b.nextElementSibling.hidden=i!==k});
  }
  function show(panel,i=-1){
    main.hidden=panel!==main;list.hidden=panel!==list;search.hidden=panel!==search;
    find('.bc-bottom').hidden=panel===search;
    if(panel===search) results(); else input.value='';
    if(panel===list) expand(i);
    find('.bc-scroll').scrollTop=0;
  }
  function open(i=-1){
    show(i<0?main:list,i);
    document.documentElement.classList.add('bc-open');
    dialog.showModal();
    trigger.setAttribute('aria-expanded','true');
    if(i>=0)parents[i].scrollIntoView({block:'nearest'});
  }
  trigger.setAttribute('aria-controls',dialog.id);
  trigger.setAttribute('aria-haspopup','dialog');
  trigger.addEventListener('click',e=>{
    if(!media.matches)return;
    e.stopImmediatePropagation();
    open();
  },true);
  dialog.addEventListener('close',()=>{
    document.documentElement.classList.remove('bc-open');
    trigger.setAttribute('aria-expanded','false');
  });
  find('.bc-close').onclick=()=>dialog.close();
  dialog.addEventListener('click',e=>{if(e.target.closest('a'))dialog.close()});
  find('.bc-bottom button').onclick=()=>{dialog.close();header.querySelector('.button-header').click()};
  main.querySelector('button').onclick=()=>{show(list);list.querySelector('button').focus()};
  list.querySelector('.bc-back').onclick=()=>{show(main);main.querySelector('button').focus()};
  search.querySelector('.bc-back').onclick=()=>show(main);
  parents.forEach((b,i)=>b.onclick=()=>{
    const active=b.getAttribute('aria-expanded')!=='true';
    expand(active?i:-1);
    if(active) {
      const sc=find('.bc-scroll'),bottom=b.nextElementSibling.getBoundingClientRect().bottom;
      sc.scrollTop+=Math.max(0,Math.min(bottom-sc.getBoundingClientRect().bottom,b.getBoundingClientRect().top-sc.getBoundingClientRect().top));
    }
  });
  input.onfocus=()=>show(search);
  input.oninput=results;
  input.onkeydown=e=>{if(e.key==='Enter')search.querySelector('a')?.click()};
  media.addEventListener('change',()=>{if(dialog.open)dialog.close()});

  const params=new URLSearchParams(location.search);
  const pick=/^([0-4])-([0-2])$/.exec(params.get('section'));
  const layout=document.querySelector('.catalog-layout');
  if(!pick||!layout)return;
  const i=Number(pick[1]),j=Number(pick[2]),title=items[i][j];
  if(!title)return;
  const category=document.createElement('div');
  category.className='bc-category';
  category.innerHTML='<button class="bc-back">'+arrow+names[i]+'</button><h1>'+title+'</h1>';
  layout.before(category);
  category.querySelector('button').onclick=()=>open(i);
  const groups=[...layout.querySelectorAll('.catalog-group')];
  const chips=[...layout.querySelectorAll('[data-catalog-group]')];
  const aesthetic=i===0&&j===0;
  const available=aesthetic||i===0&&j===2;
  const empty=document.createElement('div');
  empty.className='bc-empty';
  empty.innerHTML='<p>По этому направлению пока нет карточек. Уточнить услуги и стоимость можно у администратора.</p><a href="tel:+79264790550">+7 (926) 479-05-50</a><a href="catalog.html">Весь каталог</a>';
  layout.after(empty);
  const labels={'Уход':'Уходы','Чистка лица':'Чистки','Пилинг':'Пилинги'};
  const filter=button=>{
    if(!media.matches)return;
    const value=button?.dataset.catalogGroup||'Все';
    let count=0;
    groups.forEach(g=>{
      g.hidden=!available||value!=='Все'&&g.dataset.groupName!==value;
      if(!g.hidden)count++;
    });
    chips.forEach(c=>c.setAttribute('aria-pressed',String(c.dataset.catalogGroup===value)));
    empty.hidden=!!count;
  };
  chips.forEach(c=>c.addEventListener('click',()=>filter(c)));
  const initial={clean:'Чистка лица',peel:'Пилинг',care:'Уход'}[params.get('type')];
  function adapt(){
    const mobile=media.matches;
    document.body.classList.toggle('bc-detail',mobile);
    header.classList.toggle('site-header-dark',mobile);
    header.classList.toggle('site-header-light',!mobile);
    layout.hidden=mobile&&!available;
    for(const c of chips)if(labels[c.dataset.catalogGroup])c.firstChild.textContent=mobile?labels[c.dataset.catalogGroup]:c.dataset.catalogGroup;
    if(mobile)filter(chips.find(c=>c.dataset.catalogGroup===initial));
    else{groups.forEach(g=>g.hidden=false);chips.forEach(c=>c.setAttribute('aria-pressed',String(c.dataset.catalogGroup==='Все')))}
  }
  adapt();
  media.addEventListener('change',adapt);
})();
