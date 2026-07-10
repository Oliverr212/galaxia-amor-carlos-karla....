(() => {
  const canvas = document.getElementById('galaxy');
  const ctx = canvas.getContext('2d');
  let w, h, dpr, mouseX = 0, mouseY = 0, time = 0;
  const stars = [], dust = [], planets = [], shooting = [];
  const messages = [
    ['Nuestro comienzo','El 2 de mayo de 2025 comenzó la historia que cambió mi universo.'],
    ['Tu sonrisa','Tu sonrisa tiene la luz suficiente para iluminar hasta mis días más oscuros.'],
    ['Nuestro hogar','Mi lugar favorito no es un sitio: es cualquier lugar donde estés tú.'],
    ['Nuestros sueños','Quiero cumplir contigo cada sueño que todavía no nos atrevemos a imaginar.'],
    ['Por siempre','Entre millones de estrellas, volvería a encontrarte y elegirte una y mil veces.']
  ];

  function resize(){
    dpr=Math.min(devicePixelRatio||1,2); w=innerWidth; h=innerHeight;
    canvas.width=w*dpr; canvas.height=h*dpr; canvas.style.width=w+'px'; canvas.style.height=h+'px';
    ctx.setTransform(dpr,0,0,dpr,0,0); init();
  }
  function rand(a,b){return a+Math.random()*(b-a)}
  function init(){
    stars.length=0; dust.length=0; planets.length=0;
    const n=Math.min(1600,Math.floor(w*h/620));
    for(let i=0;i<n;i++) stars.push({x:rand(-w,w),y:rand(-h,h),z:rand(1,1200),p:rand(.35,1.6),tw:rand(0,6.28)});
    for(let i=0;i<450;i++){const a=Math.random()*Math.PI*8,r=Math.pow(Math.random(),.55)*Math.min(w,h)*.68;dust.push({a,r,z:rand(.25,1),s:rand(.5,2.2),c:Math.random()>.52?'255,80,180':'120,90,255'});}
    const colors=['#ff5fae','#7d68ff','#4ee8ff','#ffc85c','#db79ff'];
    for(let i=0;i<5;i++) planets.push({a:i*1.23+.35,r:Math.min(w,h)*(0.17+i*.07),size:12+i*3,color:colors[i],speed:.00009+i*.000025,index:i,x:0,y:0});
  }
  function drawHeart(cx,cy,scale,alpha){
    ctx.save();ctx.translate(cx,cy);ctx.scale(scale,scale);ctx.beginPath();ctx.moveTo(0,7);ctx.bezierCurveTo(-25,-10,-28,-34,-8,-39);ctx.bezierCurveTo(3,-42,10,-34,14,-26);ctx.bezierCurveTo(19,-35,28,-42,40,-38);ctx.bezierCurveTo(60,-31,56,-7,32,10);ctx.lineTo(14,25);ctx.closePath();
    const g=ctx.createRadialGradient(10,-12,2,10,-12,45);g.addColorStop(0,`rgba(255,220,241,${alpha})`);g.addColorStop(.35,`rgba(255,64,158,${alpha})`);g.addColorStop(1,'rgba(100,20,120,0)');ctx.fillStyle=g;ctx.shadowColor='#ff4fa3';ctx.shadowBlur=35;ctx.fill();ctx.restore();
  }
  function animate(){
    time=performance.now();ctx.clearRect(0,0,w,h);
    const cx=w/2+mouseX*18, cy=h/2+mouseY*12;
    const bg=ctx.createRadialGradient(cx,cy,0,cx,cy,Math.max(w,h)*.72);bg.addColorStop(0,'rgba(54,13,92,.42)');bg.addColorStop(.45,'rgba(13,3,32,.2)');bg.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=bg;ctx.fillRect(0,0,w,h);

    for(const s of stars){s.z-=2.1;if(s.z<1){s.z=1200;s.x=rand(-w,w);s.y=rand(-h,h)}const k=420/s.z,x=cx+s.x*k,y=cy+s.y*k;if(x<0||x>w||y<0||y>h)continue;const size=Math.max(.25,(1-s.z/1200)*2.1*s.p);const a=.35+.55*Math.abs(Math.sin(time*.001+s.tw));ctx.fillStyle=`rgba(255,255,255,${a})`;ctx.beginPath();ctx.arc(x,y,size,0,6.28);ctx.fill();}

    ctx.save();ctx.translate(cx,cy);ctx.rotate(time*.000025);ctx.globalCompositeOperation='lighter';for(const d of dust){const a=d.a+time*.000015*d.z;const squash=.38;const x=Math.cos(a)*d.r,y=Math.sin(a)*d.r*squash;ctx.fillStyle=`rgba(${d.c},${.12+d.z*.25})`;ctx.beginPath();ctx.arc(x,y,d.s*d.z,0,6.28);ctx.fill();}ctx.restore();ctx.globalCompositeOperation='source-over';

    const pulse=1+Math.sin(time*.003)*.06;drawHeart(cx-10,cy-8,1.45*pulse,.95);
    ctx.save();ctx.textAlign='center';ctx.fillStyle='#fff';ctx.shadowColor='#ff7abb';ctx.shadowBlur=15;ctx.font=`600 ${Math.max(18,Math.min(34,w*.026))}px Georgia`;ctx.fillText('Carlos  ❤  Karla',cx,cy+74);ctx.restore();

    for(const p of planets){p.a+=p.speed*16.7;const x=cx+Math.cos(p.a)*p.r;const y=cy+Math.sin(p.a)*p.r*.38;p.x=x;p.y=y;ctx.strokeStyle='rgba(255,255,255,.055)';ctx.beginPath();ctx.ellipse(cx,cy,p.r,p.r*.38,0,0,6.28);ctx.stroke();const g=ctx.createRadialGradient(x-p.size*.3,y-p.size*.35,1,x,y,p.size*1.6);g.addColorStop(0,'#fff');g.addColorStop(.16,p.color);g.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,p.size*1.6,0,6.28);ctx.fill();}

    if(Math.random()<.006)shooting.push({x:rand(0,w*.7),y:rand(0,h*.35),vx:rand(7,12),vy:rand(3,6),life:1});
    for(let i=shooting.length-1;i>=0;i--){const s=shooting[i];s.x+=s.vx;s.y+=s.vy;s.life-=.018;const lg=ctx.createLinearGradient(s.x-s.vx*9,s.y-s.vy*9,s.x,s.y);lg.addColorStop(0,'rgba(255,255,255,0)');lg.addColorStop(1,`rgba(255,255,255,${s.life})`);ctx.strokeStyle=lg;ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(s.x-s.vx*9,s.y-s.vy*9);ctx.lineTo(s.x,s.y);ctx.stroke();if(s.life<=0)shooting.splice(i,1)}
    requestAnimationFrame(animate);
  }

  canvas.addEventListener('pointermove',e=>{mouseX=(e.clientX/w-.5)*2;mouseY=(e.clientY/h-.5)*2});
  canvas.addEventListener('click',e=>{let best=null,dist=50;for(const p of planets){const d=Math.hypot(e.clientX-p.x,e.clientY-p.y);if(d<dist){dist=d;best=p}}if(best){document.getElementById('memoryTitle').textContent=messages[best.index][0];document.getElementById('memoryText').textContent=messages[best.index][1];showToast('Planeta descubierto ✨')}});

  const start=new Date(2025,4,2,0,0,0);
  function updateCounter(){
    const now=new Date();let years=now.getFullYear()-start.getFullYear();let anchor=new Date(start);anchor.setFullYear(start.getFullYear()+years);if(anchor>now){years--;anchor.setFullYear(start.getFullYear()+years)}let months=0;while(true){const n=new Date(anchor);n.setMonth(n.getMonth()+1);if(n<=now){anchor=n;months++}else break}let sec=Math.floor((now-anchor)/1000);const days=Math.floor(sec/86400);sec%=86400;const hours=Math.floor(sec/3600);sec%=3600;const minutes=Math.floor(sec/60);const seconds=sec%60;const vals=[[years,'años'],[months,'meses'],[days,'días'],[hours,'horas'],[minutes,'min'],[seconds,'seg']];document.getElementById('counterGrid').innerHTML=vals.map(v=>`<div class="unit"><b>${String(v[0]).padStart(2,'0')}</b><span>${v[1]}</span></div>`).join('');
  }
  setInterval(updateCounter,1000);updateCounter();

  const welcome=document.getElementById('welcome'),content=document.getElementById('content'),audio=document.getElementById('bgMusic'),musicBtn=document.getElementById('musicBtn');
  document.getElementById('enterBtn').onclick=()=>{welcome.classList.remove('visible');content.classList.remove('hidden-ui');audio.play().then(()=>musicBtn.classList.add('playing')).catch(()=>showToast('Agrega tu MP3 en assets/music/nuestra-cancion.mp3'));};
  musicBtn.onclick=()=>{if(audio.paused){audio.play().then(()=>musicBtn.classList.add('playing')).catch(()=>showToast('No se encontró la canción MP3'));}else{audio.pause();musicBtn.classList.remove('playing')}};
  const dialog=document.getElementById('letterDialog');document.getElementById('letterBtn').onclick=()=>dialog.showModal();document.getElementById('closeLetter').onclick=()=>dialog.close();
  function showToast(t){const el=document.getElementById('toast');el.textContent=t;el.classList.add('show');clearTimeout(window.__toast);window.__toast=setTimeout(()=>el.classList.remove('show'),2500)}
  addEventListener('resize',resize);resize();animate();
})();
