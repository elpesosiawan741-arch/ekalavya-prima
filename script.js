document.querySelectorAll('[data-lightbox]').forEach(el=>{
  el.addEventListener('click',()=>{
    const img = el.querySelector('img');
    const box = document.querySelector('.lightbox');
    box.querySelector('img').src = img.src;
    box.querySelector('img').alt = img.alt || '';
    box.classList.add('open');
  });
});
const closeLightbox=()=>document.querySelector('.lightbox')?.classList.remove('open');
document.querySelector('.lightbox-close')?.addEventListener('click',closeLightbox);
document.querySelector('.lightbox')?.addEventListener('click',e=>{if(e.target.classList.contains('lightbox')) closeLightbox()});
document.addEventListener('keydown',e=>{if(e.key==='Escape') closeLightbox()});

const form=document.querySelector('#contact-form');
if(form){
  form.addEventListener('submit',()=>{
    const status=document.querySelector('.form-status');
    if(status) status.textContent='Sending your message…';
  });
}
