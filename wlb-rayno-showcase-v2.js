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
 compare.innerHTML='<div class="wlb-inner"><p class="wlb-kicker">Rayno Phantom ceramic film</p><h2 id="wlb-compare-heading">Good. Better. Best.</h2><p class="wlb-lede">Compare S5, S7 and S9 at the same shade to see the difference in heat performance. Ernie can help you find the right film and shade for your vehicle.</p><div class="wlb-switches" role="group" aria-label="Compare film shade"><strong>Film shade (VLT)</strong></div><div class="wlb-grid" aria-live="polite"></div><p class="wlb-foot">VLT is visible light transmission; lower percentages appear darker. TSER measures total solar energy rejected; infrared rejection measures a different part of solar energy. Values are Rayno’s nominal film specifications, not guaranteed installed-glass results. Ask Ernie about vehicle-specific shade selection, availability and applicable requirements. <button type="button" class="wlb-switch" id="open-phantom-specs" aria-haspopup="dialog" aria-controls="phantom-specs">Manufacturer Specifications</button>.</p><p class="wlb-foot"><button type="button" class="wlb-switch" id="open-phantom-warranty" aria-haspopup="dialog" aria-controls="phantom-warranty">Warranty terms and registration</button></p><dialog id="phantom-specs" aria-labelledby="phantom-specs-title" style="box-sizing:border-box;width:min(90vw,460px);max-height:75vh;overflow:auto;border:1px solid #eac766;border-radius:16px;background:#151515;color:#fff;padding:20px;box-shadow:0 16px 60px #0009"><form method="dialog" style="display:flex;justify-content:flex-end"><button type="submit" autofocus aria-label="Close specifications" style="cursor:pointer;min-width:44px;min-height:44px;border:1px solid #eac766;border-radius:8px;background:transparent;color:#eac766;font-size:1.35rem">×</button></form><h3 id="phantom-specs-title">Rayno Phantom specifications</h3><p id="phantom-specs-shade"></p><ul id="phantom-specs-values" style="padding-left:20px"></ul><p>VLT is how much visible light passes through. Lower numbers are darker. TSER is total solar energy rejected; infrared rejection is a separate measurement. These are manufacturer film specifications, not a guarantee for your installed glass.</p><p><small>Source: Rayno Phantom Series technical specifications.</small></p></dialog><dialog id="phantom-warranty" aria-labelledby="phantom-warranty-title" style="box-sizing:border-box;width:min(90vw,460px);max-height:75vh;overflow:auto;border:1px solid #eac766;border-radius:16px;background:#151515;color:#fff;padding:20px;box-shadow:0 16px 60px #0009"><form method="dialog" style="display:flex;justify-content:flex-end"><button type="submit" autofocus aria-label="Close warranty" style="cursor:pointer;min-width:44px;min-height:44px;border:1px solid #eac766;border-radius:8px;background:transparent;color:#eac766;font-size:1.35rem">×</button></form><h3 id="phantom-warranty-title">Rayno Phantom warranty</h3><p><strong>S5, S7 and S9:</strong> Rayno lists Phantom automotive film under its limited lifetime manufacturer warranty. It covers qualifying film defects, not improper installation. Conditions and exclusions apply; this summary is not the full warranty.</p><p>Rayno requires registration within 30 days of installation. Ask Ernie for the full terms and help with registration: <a style="color:#eac766" href="tel:+19094858778">(909) 485-8778</a>. Keep your warranty card and installation invoice.</p></dialog></div>';
 const warrantyDialog=compare.querySelector('#phantom-warranty');
 const warrantyButton=compare.querySelector('#open-phantom-warranty');
 warrantyButton.addEventListener('click',()=>{if(!warrantyDialog.open)warrantyDialog.showModal()});
 warrantyDialog.addEventListener('close',()=>warrantyButton.focus({preventScroll:true}));
 const specsDialog=compare.querySelector('#phantom-specs'),specsButton=compare.querySelector('#open-phantom-specs');
 specsButton.addEventListener('click',()=>{
   compare.querySelector('#phantom-specs-shade').textContent='Selected film shade: '+shade+'% VLT';
   const list=compare.querySelector('#phantom-specs-values');
   list.replaceChildren(...films.map(f=>{
     const li=document.createElement('li');
     li.textContent='Phantom '+f.name+': '+f.data[shade][0]+'% TSER, '+f.data[shade][1]+'% infrared rejection, 99.9% UV rejection.';
     return li;
   }));
   if(!specsDialog.open)specsDialog.showModal();
 });
 specsDialog.addEventListener('close',()=>specsButton.focus({preventScroll:true}));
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
 function card({type,source,title,imgEl,href,cta,external,highlight}){const a=document.createElement('a');a.className='wlb-social-card';a.href=href;a.dataset.type=type;if(external){a.target='_blank';a.rel='noopener noreferrer'}let hero=document.createElement('div');hero.className='wlb-highlight';hero.textContent=highlight||(type==='shop'?'The Tint Place':'Rayno Window Film');a.append(hero);if(imgEl){let image=document.createElement('img');image.alt=title;image.loading='lazy';image.hidden=true;a.prepend(image);function sync(){const src=imgEl.getAttribute('src');if(!src||src===image.getAttribute('src'))return;if(src.startsWith('data:image/')&&src.length<200)return;image.src=src}image.addEventListener('load',()=>{image.hidden=false;hero.hidden=true});image.addEventListener('error',()=>{image.hidden=true;hero.hidden=false});new MutationObserver(sync).observe(imgEl,{attributes:true,attributeFilter:['src']});imgEl.addEventListener('load',sync);sync()}const b=document.createElement('div');b.className='wlb-social-body';let s=document.createElement('span');s.className='wlb-source';s.textContent=source;let h=document.createElement('strong');h.textContent=title;let c=document.createElement('span');c.className='wlb-view';c.textContent=cta;b.append(s,h,c);a.append(b);wallGrid.append(a)}
 // Shop installation photos are shown once in the swipeable gallery below.
 const videos=Array.from(heat.querySelectorAll('button[data-yt-id]')).slice(0,3);
 videos.forEach(v=>{let id=v.dataset.ytId;if(!/^[A-Za-z0-9_-]{11}$/.test(id))return;card({type:'brand',source:'Rayno · YouTube',title:v.dataset.ytTitle||'Rayno film demonstration',imgEl:v.querySelector('img'),href:'https://www.youtube.com/watch?v='+id,cta:'Watch on YouTube',external:true})});
 card({type:'brand',source:'Rayno · Instagram',title:'Explore Rayno’s Instagram highlight',href:'https://www.instagram.com/stories/highlights/18064403987687481/',cta:'View highlight on Instagram',external:true,highlight:'RAYNO'});
 wall.querySelector('.wlb-switches').addEventListener('click',e=>{let b=e.target.closest('button[data-filter]');if(!b)return;const f=b.dataset.filter;wall.querySelectorAll('.wlb-switch').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));wallGrid.querySelectorAll('.wlb-social-card').forEach(x=>x.hidden=f!=='all'&&x.dataset.type!==f)});
 const instagramDialog=document.createElement('dialog');
 instagramDialog.id='wlb-instagram-preview';instagramDialog.setAttribute('aria-labelledby','wlb-insta-title');
 instagramDialog.style.cssText='box-sizing:border-box;width:min(90vw,460px);max-height:78vh;overflow:auto;border:1px solid #eac766;border-radius:16px;background:#151515;color:#fff;padding:16px;box-shadow:0 16px 60px #0009';
 instagramDialog.innerHTML='<form method="dialog" style="display:flex;justify-content:flex-end"><button type="submit" autofocus aria-label="Close Instagram preview" style="cursor:pointer;min-width:44px;min-height:44px;border:1px solid #eac766;border-radius:8px;background:transparent;color:#eac766;font-size:1.35rem">×</button></form><h3 id="wlb-insta-title"></h3><p id="wlb-insta-note"></p><p><a id="wlb-insta-external" target="_blank" rel="noopener noreferrer" style="color:#eac766;text-decoration:underline">Open on Instagram (new tab or app) ↗</a></p><div id="wlb-insta-embed" style="min-width:0;overflow:auto"></div>';
 document.body.appendChild(instagramDialog);
 const instaProfile='https://www.instagram.com/thetintplace909/';
 const instaHighlight='https://www.instagram.com/stories/highlights/18064403987687481/';
 let instaSource=null,instaLoader=null,profileAdded=false;
 const embedSlot=instagramDialog.querySelector('#wlb-insta-embed');
 function showInstagramProfile(){
   if(!profileAdded){
     profileAdded=true;
     const card=document.createElement('blockquote');
     card.className='instagram-media';card.dataset.instgrmPermalink=instaProfile;card.dataset.instgrmVersion='14';
     card.style.cssText='min-width:0;width:100%;margin:0;box-sizing:border-box;color:#151515;background:#fff;padding:12px;border-radius:10px';
     const fallback=document.createElement('p');fallback.textContent='Instagram controls whether this profile can be previewed. If it does not load, use the link above.';
     card.appendChild(fallback); embedSlot.appendChild(card);
   }
   if(window.instgrm?.Embeds){window.instgrm.Embeds.process();return}
   if(!instaLoader){
     instaLoader=document.createElement('script');instaLoader.async=true;instaLoader.src='https://www.instagram.com/embed.js';
     instaLoader.addEventListener('load',()=>window.instgrm?.Embeds?.process(),{once:true});
     document.head.appendChild(instaLoader);
   }
 }
 const recognizedInstagram=a=>{
   const link=new URL(a.href,location.href);
   if(link.protocol!=='https:'||!['instagram.com','www.instagram.com'].includes(link.hostname))return '';
   const path=link.pathname.replace(/\/?$/,'/');
   return path==='/thetintplace909/'?'profile':path==='/stories/highlights/18064403987687481/'?'highlight':'';
 };
 document.querySelectorAll('a[href*="instagram.com"]').forEach(a=>{if(recognizedInstagram(a))a.setAttribute('aria-haspopup','dialog')});
 wall.querySelectorAll('a[href*="instagram.com"]').forEach(a=>{if(recognizedInstagram(a))a.setAttribute('aria-haspopup','dialog')});
 document.addEventListener('click',e=>{
   if(e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
   const a=e.target.closest?.('a[href]');if(!a||instagramDialog.contains(a))return;
   const kind=recognizedInstagram(a);if(!kind||!instagramDialog.showModal)return;
   e.preventDefault();instaSource=a;
   const isProfile=kind==='profile';
   instagramDialog.querySelector('#wlb-insta-title').textContent=isProfile?'The Tint Place on Instagram':'Rayno on Instagram';
   instagramDialog.querySelector('#wlb-insta-note').textContent=isProfile?'Preview @thetintplace909 here when Instagram makes it available.':'Instagram highlights play in Instagram. You can open this one separately and keep The Tint Place open.';
   instagramDialog.querySelector('#wlb-insta-external').href=isProfile?instaProfile:instaHighlight;
   embedSlot.hidden=!isProfile;
   instagramDialog.showModal();
   if(isProfile)showInstagramProfile();
 });
 instagramDialog.addEventListener('close',()=>instaSource?.focus({preventScroll:true}));
 gallery.insertAdjacentElement('afterend',wall);if(['#rayno-phantom-compare','#social-showcase'].includes(location.hash))requestAnimationFrame(()=>document.getElementById(location.hash.slice(1))?.scrollIntoView({block:'start',behavior:'instant'}));
 const shopRail=gallery.querySelector('#galGrid');
 if(shopRail){
   gallery.querySelector('.sec').textContent='Shop installs';
   gallery.querySelector('.sub').textContent='Swipe for more installs, or tap a photo to enlarge it.';
   gallery.style.cssText+=';padding:16px 0 26px;background:transparent;scroll-margin-top:105px';
   gallery.querySelector('.wrap').style.cssText+=';padding:0;width:100%;max-width:none';
   shopRail.style.cssText+=';display:flex;gap:12px;overflow-x:auto;scroll-snap-type:x proximity;padding:5px 4px 14px;overscroll-behavior-inline:contain';
   shopRail.setAttribute('tabindex','0');shopRail.setAttribute('aria-label','Swipeable photos of Tint Place installations');shopRail.setAttribute('role','region');
   shopRail.querySelectorAll('button').forEach(button=>{
     button.style.cssText+=';flex:0 0 clamp(174px,62%,275px);scroll-snap-align:start;border-radius:12px;overflow:hidden';
     const img=button.querySelector('img');if(img)img.style.cssText+=';display:block;height:clamp(145px,54vw,205px)';
   });
   const controls=document.createElement('div');controls.style.cssText='display:flex;justify-content:center;gap:12px;margin-top:8px';
   [[-1,'Previous photo'],[1,'Next photo']].forEach(([direction,label])=>{
     const button=document.createElement('button');button.type='button';button.className='wlb-switch';button.textContent=label;button.setAttribute('aria-controls','galGrid');
     button.addEventListener('click',()=>{
       const card=shopRail.querySelector('button');
       if(card)shopRail.scrollBy({left:direction*(card.getBoundingClientRect().width+12),behavior:'instant'});
     }); controls.appendChild(button);
   });
   shopRail.after(controls);
   wallGrid.before(gallery);
   const filters=wall.querySelector('.wlb-switches');
   filters.addEventListener('click',event=>{
     const btn=event.target.closest('button[data-filter]');if(!btn)return;
     gallery.hidden=btn.dataset.filter==='brand';
     wallGrid.hidden=btn.dataset.filter==='shop';
     wallGrid.style.display=wallGrid.hidden?'none':'';
   });
   document.addEventListener('click',event=>{
     if(gallery.hidden&&event.target.closest?.('a[href="#gallery"]'))filters.querySelector('[data-filter="shop"]').click();
   },true);
 }

}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
