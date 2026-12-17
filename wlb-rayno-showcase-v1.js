/* WebLeadBoost — tint comparison and curated social showcase */
(function(){
'use strict';
function init(){
 if(document.getElementById('rayno-phantom-compare'))return;
 const heat=document.getElementById('heat-performance'), gallery=document.getElementById('gallery'), quote=document.getElementById('quote');
 if(!heat||!gallery||!quote)return;
 const films=[
 {name:'S5',tier:'Good',desc:'Nano carbon ceramic for everyday comfort and value.',data:{5:[66,72],15:[59,58],20:[51,53],30:[49,56],35:[51,53],40:[46,55],50:[41,56]}},
 {name:'S7',tier:'Better',desc:'Enhanced infrared control for a cooler everyday drive.',data:{5:[66,81],15:[61,70],20:[58,73],30:[54,74],35:[54,70],40:[50,70],50:[47,74]}},
 {name:'S9',tier:'Best',desc:'Highest heat rejection within the original Phantom trio.',data:{5:[70,92],15:[66,93],20:[64,93],30:[59,91],35:[58,92],40:[54,92],50:[53,92]}}
 ];
 const compare=document.createElement('section');compare.className='wlb-tint-section';compare.id='rayno-phantom-compare';compare.setAttribute('aria-labelledby','wlb-compare-heading');
 compare.innerHTML='<div class="wlb-inner"><p class="wlb-kicker">Rayno Phantom ceramic film</p><h2 id="wlb-compare-heading">Good. Better. Best.</h2><p class="wlb-lede">Compare S5, S7 and S9 at the same shade to see the difference in heat performance. Ernie can help you find the right film and shade for your vehicle.</p><div class="wlb-switches" role="group" aria-label="Compare film shade"><strong>Film shade (VLT)</strong></div><div class="wlb-grid" aria-live="polite"></div><p class="wlb-foot">VLT is visible light transmission; lower percentages appear darker. TSER measures total solar energy rejected; infrared rejection measures a different part of solar energy. Values are Rayno’s nominal film specifications, not guaranteed installed-glass results. Ask Ernie about vehicle-specific shade selection, availability and applicable requirements. <a target="_blank" rel="noopener" href="https://raynofilm.com/product/phantom-series/">Manufacturer specifications</a> · <a target="_blank" rel="noopener" href="https://raynofilm.com/warranty-registration/">Warranty terms and registration</a>.</p></div>';
 const shades=[5,15,20,30,35,40,50],grid=compare.querySelector('.wlb-grid'),switches=compare.querySelector('.wlb-switches');let shade=20;
 function metric(label,value){return '<div class="wlb-metric"><div class="wlb-metric-line"><span>'+label+'</span><b>'+value+'%</b></div><div class="wlb-bar" aria-hidden="true"><i style="width:'+value+'%"></i></div></div>'}
 function render(){
  switches.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.shade===shade)));
  grid.innerHTML=films.map(f=>'<article class="wlb-card '+(f.name==='S9'?'best':'')+'"><div class="wlb-tier">'+f.tier+'</div><h3>Phantom '+f.name+'</h3><p class="wlb-desc">'+f.desc+'</p>'+metric('Total solar energy rejected',f.data[shade][0])+metric('Infrared rejection',f.data[shade][1])+metric('UV rejection',99.9)+'<p class="wlb-warranty">Manufacturer limited lifetime warranty; terms apply.</p><a class="wlb-cta" data-film="'+f.name+'" href="#quote">Get an '+f.name+' quote</a></article>').join('');
 }
 shades.forEach(n=>{let b=document.createElement('button');b.type='button';b.className='wlb-switch';b.dataset.shade=n;b.textContent=n+'%';b.addEventListener('click',()=>{shade=n;render()});switches.appendChild(b)});
 const packageSelect=document.getElementById('qPackage');
 if(packageSelect){films.forEach(f=>{const value='Rayno Phantom '+f.name+' Ceramic Tint';if(!Array.from(packageSelect.options).some(o=>o.value===value))packageSelect.add(new Option(value,value))})}
 grid.addEventListener('click',e=>{const a=e.target.closest('a[data-film]');if(!a||!packageSelect)return;const value='Rayno Phantom '+a.dataset.film+' Ceramic Tint';packageSelect.value=value;packageSelect.dispatchEvent(new Event('change',{bubbles:true}))});
 render();heat.insertAdjacentElement('afterend',compare);
 const wall=document.createElement('section');wall.id='social-showcase';wall.className='wlb-tint-section';wall.setAttribute('aria-labelledby','wlb-social-heading');
 wall.innerHTML='<div class="wlb-inner"><p class="wlb-kicker">The Tint Place · Rayno</p><h2 id="wlb-social-heading">See the film in action</h2><p class="wlb-lede">Explore real installation photos from The Tint Place and product demonstrations shared by Rayno Window Film.</p><div class="wlb-switches" role="group" aria-label="Filter showcase"><button type="button" class="wlb-switch" data-filter="all" aria-pressed="true">All</button><button type="button" class="wlb-switch" data-filter="shop" aria-pressed="false">Shop installs</button><button type="button" class="wlb-switch" data-filter="brand" aria-pressed="false">Rayno media</button></div><div class="wlb-grid"></div><p class="wlb-foot">Curated showcase · Shop images are from The Tint Place website gallery. Rayno media links open the manufacturer’s content on YouTube or Instagram.</p></div>';
 const wallGrid=wall.querySelector('.wlb-grid');
 function card({type,source,title,img,href,cta,external,highlight}){const a=document.createElement('a');a.className='wlb-social-card';a.href=href;a.dataset.type=type;if(external){a.target='_blank';a.rel='noopener noreferrer'}if(img){let image=document.createElement('img');image.src=img;image.alt=title;image.loading='lazy';a.append(image)}else{let hero=document.createElement('div');hero.className='wlb-highlight';hero.textContent=highlight||'Rayno Window Film';a.append(hero)}const b=document.createElement('div');b.className='wlb-social-body';let s=document.createElement('span');s.className='wlb-source';s.textContent=source;let h=document.createElement('strong');h.textContent=title;let c=document.createElement('span');c.className='wlb-view';c.textContent=cta;b.append(s,h,c);a.append(b);wallGrid.append(a)}
 const shopPhotos=Array.from(document.querySelectorAll('#galGrid img')).slice(0,3);
 shopPhotos.forEach(img=>card({type:'shop',source:'The Tint Place · Installation',title:img.alt,img:img.currentSrc||img.src,href:'#gallery',cta:'View shop gallery'}));
 const videos=Array.from(heat.querySelectorAll('button[data-yt-id]')).slice(0,3);
 videos.forEach(v=>{let id=v.dataset.ytId;if(!/^[A-Za-z0-9_-]{11}$/.test(id))return;card({type:'brand',source:'Rayno · YouTube',title:v.dataset.ytTitle||'Rayno film demonstration',img:v.querySelector('img')?.src,href:'https://www.youtube.com/watch?v='+id,cta:'Watch on YouTube',external:true})});
 card({type:'brand',source:'Rayno · Instagram',title:'Explore Rayno’s Instagram highlight',href:'https://www.instagram.com/stories/highlights/18064403987687481/',cta:'View highlight on Instagram',external:true,highlight:'RAYNO'});
 wall.querySelector('.wlb-switches').addEventListener('click',e=>{let b=e.target.closest('button[data-filter]');if(!b)return;const f=b.dataset.filter;wall.querySelectorAll('.wlb-switch').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));wallGrid.querySelectorAll('.wlb-social-card').forEach(x=>x.hidden=f!=='all'&&x.dataset.type!==f)});
 gallery.insertAdjacentElement('afterend',wall);
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
