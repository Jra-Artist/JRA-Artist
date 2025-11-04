document.querySelectorAll('.card').forEach(card=>{
card.addEventListener('click',()=>{
const url=card.dataset.full||card.querySelector('img').src;
const lb=document.getElementById('lightbox');
const img=document.getElementById('lb-img');
img.src=url; lb.classList.add('open');
});
});
document.getElementById('lb-close').addEventListener('click',()=>{
document.getElementById('lightbox').classList.remove('open');
document.getElementById('lb-img').src='';
});
document.getElementById('lightbox').addEventListener('click',e=>{ if(e.target.id==='lightbox') document.getElementById('lb-close').click(); });
document.addEventListener('keydown',e=>{ if(e.key==='Escape') document.getElementById('lb-close').click(); });