var links=[].slice.call(document.querySelectorAll('.menu a'));
function spy(){var a=0;links.forEach(function(l,i){var s=document.querySelector(l.getAttribute('href'));if(s&&s.getBoundingClientRect().top<=140)a=i});
if(scrollY>0&&scrollY+innerHeight>=document.documentElement.scrollHeight-4)a=links.length-1;
links.forEach(function(l,i){var on=i===a;l.style.fontWeight=on?700:400;l.style.color=on?'#29231F':'#746B62';on?l.setAttribute('aria-current','true'):l.removeAttribute('aria-current')})}
function z(e){var t=e.target;if(e.type==='keydown'&&e.key!=='Enter'&&e.key!=='Escape')return;var o=document.querySelector('.zoom');if(o){o.remove();return}if(e.key!=='Escape'&&t.dataset&&t.dataset.zoom){o=document.createElement('button');o.className='zoom';o.setAttribute('aria-label','Close enlarged image');var i=new Image();i.src=t.src;i.alt=t.alt;o.appendChild(i);document.body.appendChild(o)}}
document.addEventListener('click',z);document.addEventListener('keydown',z);
document.querySelectorAll('video').forEach(function(v){v.muted=true;if(matchMedia('(prefers-reduced-motion: reduce)').matches)v.pause();else v.play().catch(function(){})});
addEventListener('scroll',spy,{passive:true});spy();
