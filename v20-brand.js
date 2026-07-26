
(() => {
  const logo = 'assets/eua-logo.png';
  document.querySelectorAll('.brand-icon,.brand-logo').forEach((el)=>{
    if(el.querySelector('img')) return;
    el.innerHTML = `<img src="${logo}" alt="Equila Pay" class="v20-logo-img">`;
    el.style.background='transparent'; el.style.padding='0';
  });
  const hasVisibleLogo = document.querySelector('.v20-logo-img, img[src*="eua-logo"]');
  if(!hasVisibleLogo){
    const img=document.createElement('img'); img.src=logo; img.alt='Equila Pay'; img.className='v20-corner-logo';
    document.body.appendChild(img);
  }
})();
