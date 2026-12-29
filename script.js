const navToggle=document.querySelector('.nav-toggle');
const navLinks=document.querySelector('.nav-links');
navToggle?.addEventListener('click',()=>{
  const open=navLinks.classList.toggle('open');
  navToggle.setAttribute('aria-expanded',String(open));
});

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

// Home hero: pointing at a need lights its ring on the target and shoots the arrow again.
const arrow=document.querySelector('.hero .arrow');
const rings=document.querySelector('.hero .rings');
const calmMotion=window.matchMedia('(prefers-reduced-motion:reduce)');
document.querySelectorAll('.hero-needs a').forEach(need=>{
  const ring=document.querySelector(`.hero .ring-${need.dataset.ring}`);
  const aim=()=>{
    if(ring.classList.contains('is-active')) return;
    ring.classList.add('is-active');
    if(calmMotion.matches) return;
    arrow.getAnimations().forEach(a=>a.cancel());
    rings.getAnimations().forEach(a=>a.cancel());
    arrow.animate([
      {transform:'translateX(0)',easing:'ease-out'},
      {transform:'translateX(-90px)',offset:.6,easing:'ease-in'},
      {transform:'translateX(0)'}
    ],{duration:420});
    rings.animate([{transform:'scale(1)'},{transform:'scale(1.025)'},{transform:'scale(1)'}],{duration:260,delay:400,easing:'ease-out'});
  };
  const rest=()=>{
    if(!need.matches(':hover,:focus-visible')) ring.classList.remove('is-active');
  };
  need.addEventListener('pointerenter',aim);
  need.addEventListener('focus',aim);
  need.addEventListener('pointerleave',rest);
  need.addEventListener('blur',rest);
});

const form=document.querySelector('#contact-form');
const status=document.querySelector('.form-status');
if(new URLSearchParams(window.location.search).get('submitted')==='1'&&status){
  status.textContent='Your message was sent successfully. We will get back to you soon.';
}
// Links such as contact.html?topic=training start the message for the visitor.
const topics={
  consulting:'HR & Organization Consulting',
  training:'Training & People Development',
  talent:'Talent & Competency Solutions',
  workforce:'Workforce Development & Placement',
  msdm:'the next schedule for Sertifikasi MSDM (BNSP)',
  interpretasi:'the next schedule for Interpretasi Hasil Pengujian Lingkungan',
  mining:'the next schedule for Mining Maintenance Strategies',
  sampling:'the next schedule for Standardisasi Teknik Sampling Lingkungan Mutakhir',
  uae:'the Housekeeping Internship in the United Arab Emirates',
  taiwan:'the Hospitality Internship in Taiwan',
  thailand:'the Hospitality & Culinary Internship in Thailand',
  'phu-quoc':'the Hospitality Internship in Phu Quoc'
};
if(form){
  const topic=new URLSearchParams(window.location.search).get('topic');
  const message=form.querySelector('[name="Message"]');
  if(topic&&Object.hasOwn(topics,topic)&&message&&!message.value){
    message.value=`I would like to ask about ${topics[topic]}.\n\n`;
  }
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
