const btn=document.querySelector('.menu'),nav=document.querySelector('.nav');
btn.addEventListener('click',()=>btn.setAttribute('aria-expanded',nav.classList.toggle('open')));

const q=document.querySelector('#q');
if(q){
  const years=[...document.querySelectorAll('.year')],none=document.querySelector('.none');
  const run=()=>{
    const s=q.value.trim().toLowerCase(),t=document.querySelector('[name=type]:checked').value;
    let n=0;
    years.forEach(y=>{
      let k=0;
      y.querySelectorAll('.pubs li').forEach(li=>{
        const ok=(!t||li.dataset.type===t)&&li.textContent.toLowerCase().includes(s);
        li.hidden=!ok;k+=ok;
      });
      y.hidden=!k;n+=k;
    });
    none.hidden=n>0;
  };
  q.addEventListener('input',run);
  document.querySelectorAll('[name=type]').forEach(r=>r.addEventListener('change',run));
}
