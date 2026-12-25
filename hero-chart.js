// Decorative price series. Match the cover crop of the 1344 × 470 banner.
(() => {
  const hero = document.querySelector('.hero-banner');
  const content = hero.querySelector('.hero-banner-inner');
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('aria-hidden', 'true');
  svg.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;pointer-events:none';
  content.style.position = 'relative';
  hero.prepend(svg);
  const prices = [32,39,36,43,53,47,51,42,31,34,27,39,48,44,57,65,59,68,78,73,60,65,56,46,49,41,50,62,57,68,73,65,74,83,72,68,58,62,52,57,69,65,76,71,80];
  function paint() {
    const w = hero.clientWidth;
    const mobile = w <= 820;
    const h = mobile ? 158 : hero.clientHeight;
    const scale = Math.max(w/1344,h/470);
    const left = (w - 1344 * scale) * (mobile ? .28 : 1);
    hero.style.backgroundPosition = mobile ? 'center, 28% '+((h-470*scale)/2)+'px' : '';
    hero.style.backgroundSize = mobile ? '100% 100%, '+1344*scale+'px '+470*scale+'px' : '';
    hero.style.backgroundRepeat = 'no-repeat';
    hero.style.backgroundImage = mobile ? 'linear-gradient(#0b193044, #0b193077 112px, #0b1930 158px), url("assets/hero_banner.jpg")' : '';
    const start = mobile ? 123 : 0;
    const end = left + 593 * scale;
    const series = mobile ? prices.slice(-Math.max(9,Math.floor((end-start)/7))) : prices;
    const step = (end-start) / (series.length - 1);
    const y = price => h * (.99 - price * .0102);
    let art = '<defs><linearGradient id="fade"><stop stop-color="white" stop-opacity=".63"/><stop offset=".14" stop-color="white" stop-opacity=".42"/><stop offset=".25" stop-color="white" stop-opacity=".09"/><stop offset=".41" stop-color="white" stop-opacity=".12"/><stop offset=".5" stop-color="white" stop-opacity=".37"/></linearGradient><mask id="depth"><rect width="100%" height="100%" fill="url(#fade)"/></mask></defs><g mask="url(#depth)">';
    if (mobile) art = '<g opacity=".58">';
    const line = (a,b,c,d,color,width,alpha=1) =>
      '<line x1="'+a+'" y1="'+b+'" x2="'+c+'" y2="'+d+'" stroke="'+color+'" stroke-width="'+width+'" opacity="'+alpha+'"/>';
    for(let i=0;i<series.length;i+=4) art+=line(start+i*step,0,start+i*step,h,'#94bacd',.6,.22);
    for(let i=1;i<7;i++) art+=line(start,h*i/7,end,h*i/7,'#94bacd',.6,.22);
    series.forEach((close,i) => {
      const open = series[i-1] ?? 48, x = start+i*step;
      const color = close>open ? '#47d8c6' : '#f36880';
      const top = Math.min(y(open),y(close)), bottom = Math.max(y(open),y(close));
      art += line(x,top-h*(.021+i%5*.009),x,bottom+h*(.024+i%3*.018),color,1.2);
      art += line(x,top,x,bottom,color,step*.57);
    });
    // Original network vertices in source image coordinates.
    for (const [index,a,b] of [[38,664,249],[40,692,143],[41,664,249],[41,729,228],[43,742,163],[44,692,143],[44,729,228],[38,742,292]]) {
      const i=index+series.length-prices.length;
      const x=start+i*step, cy=y(series[i]), tx=left+a*scale, ty=h/2+(b-235)*scale;
      art+=line(x,cy,tx,ty,'#9cd2e0',1.15,.76);
      art+='<circle cx="'+x+'" cy="'+cy+'" r="2.4" fill="#ceffff"/>';
    }
    svg.innerHTML = art+'</g>';
  }
  new ResizeObserver(paint).observe(hero);
})();
