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
const status=document.querySelector('.form-status');
if(new URLSearchParams(window.location.search).get('submitted')==='1'&&status){
  status.textContent='Your message was sent successfully. We will get back to you soon.';
}
if(form){
  form.addEventListener('submit',async(e)=>{
    e.preventDefault();
    const submit=form.querySelector('button[type="submit"]');
    const honey=form.querySelector('[name="_honey"]');
    if(honey&&honey.value) return;
    if(status){
      status.textContent='Sending your message…';
      status.style.color='';
    }
    if(submit){
      submit.disabled=true;
      submit.textContent='Sending…';
    }
    const payload={
      name:form.querySelector('[name="Name / Company"]')?.value||'',
      email:form.querySelector('[name="Email"]')?.value||'',
      phone:form.querySelector('[name="Phone Number"]')?.value||'',
      message:form.querySelector('[name="Message"]')?.value||'',
      _honey:honey?.value||''
    };
    try{
      const res=await fetch('/api/contact',{
        method:'POST',
        headers:{'Content-Type':'application/json'},
        body:JSON.stringify(payload)
      });
      const result=await res.json().catch(()=>({}));
      if(!res.ok) throw new Error(result.error||'Failed to send message.');
      window.location.href='thank-you.html';
    }catch(err){
      if(status){
        status.textContent=err.message||'Failed to send message. Please try again.';
        status.style.color='#b42318';
      }
      if(submit){
        submit.disabled=false;
        submit.textContent='Send Message';
      }
    }
  });
}
