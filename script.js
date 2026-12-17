const menu=document.querySelector('.menu'),nav=document.querySelector('nav');
function closeMenu(){nav.classList.remove('open');menu.setAttribute('aria-expanded','false')}
menu.addEventListener('click',()=>menu.setAttribute('aria-expanded',String(nav.classList.toggle('open'))));
nav.addEventListener('click',e=>{if(e.target.matches('a'))closeMenu()});
document.querySelectorAll('[data-filter]').forEach(btn=>btn.addEventListener('click',()=>{
document.querySelectorAll('[data-filter]').forEach(b=>b.setAttribute('aria-pressed',String(b===btn)));
document.querySelectorAll('.product').forEach(p=>p.hidden=btn.dataset.filter!=='all'&&!p.dataset.category.split(' ').includes(btn.dataset.filter));
}));
const dialog=document.querySelector('dialog');
document.querySelectorAll('[data-product]').forEach(btn=>btn.addEventListener('click',()=>{
const card=btn.closest('.product'),img=card.querySelector('img');
document.querySelector('#detail-img').src=img.src;
document.querySelector('#detail-img').alt=img.alt;
document.querySelector('#detail-title').textContent=card.querySelector('h3').textContent;
document.querySelector('#detail-text').textContent=card.querySelector('p').textContent;
dialog.showModal();
}));
dialog.querySelector('.close').addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
