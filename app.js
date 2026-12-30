const contactDialog = document.querySelector('#contact-dialog');
const dialogTitle = document.querySelector('#dialog-title');
const dialogDescription = document.querySelector('#dialog-description');
function showContact(title = 'Запись на консультацию', description = 'Администратор поможет выбрать специалиста и удобное время.') { dialogTitle.textContent = title; dialogDescription.textContent = description; contactDialog.showModal(); }
document.querySelectorAll('[data-contact]').forEach(button => button.addEventListener('click', () => showContact()));
document.querySelectorAll('[data-gift]').forEach(button => button.addEventListener('click', () => showContact('Подарочный сертификат', 'Свяжитесь с администратором, чтобы выбрать номинал и оформить сертификат.')));
document.querySelectorAll('[data-offer]').forEach(button => button.addEventListener('click', () => { const gift = document.querySelector('.offer-grid').dataset.giftOffer === 'true'; showContact(gift ? 'Подарочный сертификат' : document.body.classList.contains('home-current') ? document.querySelector('.offer-grid h2').textContent : 'RF-лифтинг Scarlet — скидка 10%', gift ? 'Свяжитесь с администратором, чтобы выбрать номинал и оформить сертификат.' : document.body.classList.contains('home-current') ? 'Условия предложения и запись уточните у администратора.' : 'Акция 28.11.2026. Лицо + шея от 36 500 ₽ + ФДТ, зона вокруг глаз в подарок. Условия и запись уточните у администратора.'); }));
document.querySelectorAll('[data-service]').forEach(link => link.addEventListener('click', event => { event.preventDefault(); showContact(link.dataset.service, 'Расскажите администратору о вашей задаче — он поможет выбрать услугу и специалиста.'); }));
document.querySelectorAll('[data-document]').forEach(button => button.addEventListener('click', () => showContact(button.dataset.document, 'Для получения актуального документа или ответа на вопрос свяжитесь с администратором центра.')));
document.querySelector('[data-team]').addEventListener('click', () => { document.querySelector('.team-track').focus(); document.querySelector('.team-track').scrollLeft = 0; });
document.querySelectorAll('dialog').forEach(dialog => { dialog.querySelector('.dialog-close').addEventListener('click', () => dialog.close()); dialog.addEventListener('click', event => { if (event.target === dialog) { const rect = dialog.getBoundingClientRect(); if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close(); } }); });
const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#navigation');
menuButton.addEventListener('click', () => { const open = menuButton.getAttribute('aria-expanded') !== 'true'; menuButton.setAttribute('aria-expanded', String(open)); navigation.classList.toggle('is-open', open); menuButton.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню'); });
navigation.querySelectorAll('a').forEach(link => link.addEventListener('click', () => { navigation.classList.remove('is-open'); menuButton.setAttribute('aria-expanded', 'false'); }));
const reviewGrid = document.querySelector('#review-cards');
for (let i = 0; i < 4; i++) { const article = document.createElement('article'); article.className = 'review-card'; article.innerHTML = '<div class="review-author"><img src="assets/f40ca.png" width="40" height="40" alt="" loading="lazy"><span>Дарья Крашникова</span></div><img class="review-stars" src="assets/c7680.svg" width="66" height="10" alt="" loading="lazy"><div class="review-body"><p>Медицинский подход к эстетике: результат, подкреплённый безопасностью</p><a href="https://yandex.ru/maps/?text=Баланс%20Клуб%20Вернадского%2095">Читать на Яндекс Картах</a></div>'; if (i % 2) article.querySelector('.review-body p').textContent = Array(3).fill('Медицинский подход к эстетике: результат, подкреплённый безопасностью').join('. '); reviewGrid.append(article); }
const galleryDialog = document.createElement('dialog'); galleryDialog.className = 'gallery-dialog'; galleryDialog.setAttribute('aria-label', 'Фотография интерьера центра'); galleryDialog.innerHTML = '<button class="dialog-close" aria-label="Закрыть фотографию">×</button><img src="assets/940ae.png" alt="Интерьер центра Balance Club">'; document.body.append(galleryDialog); galleryDialog.querySelector('button').addEventListener('click', () => galleryDialog.close()); document.querySelectorAll('.gallery-track img').forEach(image => { image.tabIndex = 0; image.setAttribute('role', 'button'); image.setAttribute('aria-label', 'Открыть фотографию интерьера'); image.addEventListener('click', () => galleryDialog.showModal()); image.addEventListener('keydown', event => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); galleryDialog.showModal(); } }); });
const searchDialog = document.querySelector('#search-dialog'); document.querySelector('.search-toggle').addEventListener('click', () => searchDialog.showModal());
document.querySelector('#search-form').addEventListener('submit', event => { event.preventDefault(); const query = document.querySelector('#search-input').value.trim().toLocaleLowerCase('ru'); const sections = [...document.querySelectorAll('main section')]; const match = sections.find(section => section.textContent.toLocaleLowerCase('ru').includes(query)); if (match && query) { searchDialog.close(); match.scrollIntoView(); match.setAttribute('tabindex', '-1'); match.focus({ preventScroll: true }); } else document.querySelector('#search-status').textContent = 'Не нашли совпадений. Попробуйте другое слово.'; });
document.querySelector('#newsletter').addEventListener('submit', event => { event.preventDefault(); const form = event.currentTarget; if (!form.reportValidity()) return; const email = document.querySelector('#newsletter-email').value; const subject = encodeURIComponent('Подписка на новости Balance Club'); const body = encodeURIComponent('Согласен(на) получать новости и рекламу ООО «Баланс Клуб» по электронной почте на адрес ' + email + '.\n\nСогласен(на) на обработку этого адреса для подписки.\n\nУсловия рассылки: ' + new URL('mailing.html', location.href).href); const status = form.querySelector('.form-status'); status.textContent = 'Откроется письмо администратору для подтверждения подписки.'; window.location.href = 'mailto:balanceclub@bk.ru?subject=' + subject + '&body=' + body; });

// Restart the line from empty on every hover, including a focused link.
if (document.body.classList.contains('about-page')) {
  document.querySelectorAll('a, .text-button').forEach(link => {
    if (!link.classList.contains('button') && getComputedStyle(link).textDecorationLine.includes('underline')) link.classList.add('underline-replay');
  });
}
document.querySelectorAll('.document-links .text-button, .underline-replay').forEach(link => {
  const redraw = () => {
    link.classList.remove('is-underlining');
    void link.offsetWidth;
    link.classList.add('is-underlining');
  };
  link.addEventListener('pointerenter', redraw);
  link.addEventListener('focus', redraw);
  link.addEventListener('animationend', () => link.classList.remove('is-underlining'));
});

// Keep underline motion; tint only links with dark text on light surfaces.
(() => {
 const prepare = event => {
  const link = event.target.closest('a,button');
  if (!link || link.classList.contains('button')) return;
  link.classList.remove('light-underline-hover');
  const style = getComputedStyle(link);
  const rgb = style.color.match(/[\d.]+/g)?.map(Number);
  const line = ['::after','::before'].some(pseudo => {
   const s = getComputedStyle(link,pseudo);
   return s.content !== 'none' && s.content !== 'normal' && parseFloat(s.height) <= 3 && parseFloat(s.height) > 0;
  });
  if (!style.textDecorationLine.includes('underline') && !line) return;
  if (!rgb || .2126*rgb[0]+.7152*rgb[1]+.0722*rgb[2] > 190) return;
  for(let node=link;node;node=node.parentElement){
   const bg=getComputedStyle(node).backgroundColor.match(/[\d.]+/g)?.map(Number);
   if(bg && (bg.length<4 || bg[3]>.9)){
    if(.2126*bg[0]+.7152*bg[1]+.0722*bg[2]<190) return;
    break;
   }
  }
  link.classList.add('light-underline-hover');
 };
 document.addEventListener('pointerover',prepare);
 document.addEventListener('focusin',prepare);
})();
