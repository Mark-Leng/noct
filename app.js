'use strict';
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const create=(tag,text,cls)=>{const n=document.createElement(tag); if(text!=null)n.textContent=text;if(cls)n.className=cls;return n};
const attr=(n,key,val)=>n.setAttribute(key,String(val));
let zh=false,hardware=0,part=-1,screen=1,lang='en';
const T=(a,b)=>zh?b:a;
const project=window.NOCT_PROJECT;
const parts=[
 ['Housing','外壳','The 3D-printed enclosure holds the main board and leaves the USB-C power port accessible at the bottom.','3D 打印的主控盒固定电路板，底部留出 USB-C 供电接口。'],
 ['Main board','主板','The ESP32-S3 combines radar reports, temperature, humidity, air pressure and sound levels. It also serves the dashboard over Wi-Fi.','ESP32-S3 汇集雷达、温湿度、气压和声音强度数据，并通过 Wi-Fi 提供监测网页。'],
 ['Front cover','前盖','The front cover closes the controller enclosure and provides the mounting points for the pivot socket.','前盖封闭主控盒，同时为轴承座提供安装位置。'],
 ['Pivot socket','轴承座','This joint connects the movable arm to the fixed cover, so the sensor can turn without moving the controller.','轴承座将活动支架与固定前盖连接。转动传感器时，主控盒保持不动。'],
 ['Adjustable mount','可调支架','The carrier supports the radar board. Turn it to aim the sensor at the sleeper’s chest after mounting the unit above the headboard.','支架托住雷达板。把监测仪安装在床头上方后，可以转动支架，让传感器对准胸部。'],
 ['60 GHz radar','60 GHz 雷达','The R60ABD1 estimates breathing and heart rate from small chest movements and reports presence, movement and estimated sleep stages.','R60ABD1 利用胸部微小起伏估算呼吸频率与心率，并上报人体存在、体动及睡眠分期估算。']
];
const views=[
 ['Assembly','结构分解',null,'Select a part','点选零件','Explore the six parts of the prototype. Select a marker to see how each piece fits into the device.','选择图中的标记，了解原型中六个主要部件的作用。'],
 ['Radar','雷达','radar',...parts[5]],
 ['Main board','主板','controller','ESP32-S3','ESP32-S3 主控','The BME280 measures room conditions. Three microphones feed an ES7210 audio converter. The controller calculates sound levels without saving recordings.','BME280 采集温度、湿度和气压。三颗麦克风连接 ES7210 音频转换器，主控计算声音强度，不保存录音。'],
 ['Mount','支架','mount',...parts[4]]
];
const screens=[['Overview','概览','hero'],['Sleep','睡眠','stages'],['Environment','环境','environment'],['Mobile','手机','phone']];
const stages={awake:['Awake','清醒','#e7c994',.96],light:['Light sleep','浅睡','#61e0cf',.62],deep:['Deep sleep','深睡','#518dd5',.3],out_of_bed:['Out of bed','离床','#586981',.12],no_data:['No data','缺失数据','transparent',0],pending:['Pending report','等待上报','transparent',0]};
const metrics=[['Heart rate','心率','bpm','次/分'],['Breathing rate','呼吸频率','br/min','次/分'],['Temperature','温度','°C','°C'],['Humidity','相对湿度','%','%'],['Sound level','声音强度','dBFS','dBFS']];
function control(node,data,active,choose){
 node.replaceChildren();
 data.forEach((it,j)=>{
  const b=create('button',T(it[0],it[1]));b.type='button';
  b.classList.toggle('active',j===active);attr(b,'aria-pressed',j===active);
  b.onclick=()=>{choose(j);node.querySelectorAll('button').forEach((c,k)=>{attr(c,'aria-pressed',k===j);c.classList.toggle('active',k===j)})};
  node.append(b);
 });
}
function describe(){
 const d=hardware===0&&part>=0?parts[part]:views[hardware].slice(3);
 $('#partName').textContent=T(d[0],d[1]);$('#partDescription').textContent=T(d[2],d[3]);
 $('#pieces').classList.toggle('focus',part>=0);
 $$('#pieces img').forEach((n,j)=>n.classList.toggle('focus',j===part));
 $$('#markers button').forEach((n,j)=>{n.classList.toggle('active',j===part);attr(n,'aria-pressed',j===part)});
}
function selectView(j){
 hardware=j;part=-1;
 $('#pieces').hidden=$('#markers').hidden=!!j;const pic=$('#singlePart');pic.hidden=!j||j===3;$('#swivel').hidden=j!==3;
 if(j&&j!==3){pic.src='assets/'+views[j][2]+'.webp';pic.alt=T(views[j][0],views[j][1]);}
 const el=j===3?$('#swivel'):j?pic:$('#pieces');el.classList.remove('reveal');void el.offsetWidth;el.classList.add('reveal');describe();
}
function swivel(){
 const frame=+$('#angle').value;
 $('#pivotArt').style.backgroundPosition=(frame%5)*25+'% '+Math.floor(frame/5)*25+'%';
}
$('#angle').oninput=swivel;swivel();
function initHardware(){
 const coords=[[11.2,60],[23.8,56],[37,53],[52,62],[68,34],[89,56]];
 parts.forEach((d,j)=>{
   const pic=create('img');pic.src='assets/part'+j+'.webp';pic.alt='';pic.loading='lazy';$('#pieces').append(pic);
   const b=create('button',null,'pin');b.type='button';b.style.setProperty('--x',coords[j][0]+'%');b.style.setProperty('--y',coords[j][1]+'%');
   b.onclick=()=>{part=part===j?-1:j;describe()};$('#markers').append(b);
 });
 for(let j=0;j<6;j++){
  const r=120+j*110,w=r*.116;
  const path=document.createElementNS('http://www.w3.org/2000/svg','path');
  attr(path,'d','M'+r+' '+(-w)+'q'+(2*w*.13)+' '+w+' 0 '+2*w);
  path.style.setProperty('--delay',(-2.25+.33*j)+'s');$('#ripples').append(path);
 }
}
function showSample(){
 const i=Number($('#time').value),row=window.SAMPLE_NIGHT[i],s=stages[row[1]];
 $('#sampleTime').textContent=row[0];$('#sampleStage').textContent=T(s[0],s[1]);
 $('#cursor').style.left=(i/239*100)+'%';
 attr($('#time'),'aria-valuetext',row[0]+' '+T(s[0],s[1]));
 $('#values').replaceChildren();
 metrics.forEach((m,j)=>{
   const el=create('div'),v=row[j+2],val=create('b',v==null?'—':String(v).replace('-','−'));
   if(v!=null)val.append(create('small',T(m[2],m[3])));
   el.append(create('span',T(m[0],m[1])),val);$('#values').append(el);
 });
}
function chart(){
 window.SAMPLE_NIGHT.forEach(r=>{
  const s=stages[r[1]],el=create('i');el.style.background=s[2];el.style.height=s[3]*100+'%';el.style.alignSelf='end';$('#chartBars').append(el);
 });
 $('#time').addEventListener('input',showSample);
}
function changeScreen(j){
 screen=j;
 $('#capture').classList.toggle('phone',j===3);
 $('#screenImg').src='assets/tiffany-'+screens[j][2]+'.webp';
 $('#screenImg').alt=T(screens[j][0]+' dashboard, demo data',screens[j][1]+'页面，演示数据');
}
const modal=$('#modal'),film=$('#film'),large=$('#large');
function openMedia(isFilm){
 film.hidden=!isFilm;large.hidden=isFilm;
 if(!isFilm){large.src=$('#screenImg').src;large.alt=$('#screenImg').alt;}
 modal.showModal();document.body.style.overflow='hidden';
 if(isFilm){
   for(const tr of film.textTracks)tr.mode=zh&&tr.language==='zh'?'showing':'disabled';
   film.play().catch(()=>{});
 }
}
const captions={"zh": "WEBVTT\n\n00:00.630 --> 00:04.940\n不用佩戴任何设备，也能监测睡眠吗？\n\n00:06.340 --> 00:09.800\n这是 NOCT 静夜，我们的非接触式睡眠监测仪。\n\n00:10.650 --> 00:15.510\n我们制作了电路板，用 3D 打印原型测试零件是否贴合。\n\n00:16.160 --> 00:20.990\n正面的 60 GHz 毫米波雷达能感知胸部的细微起伏。\n\n00:21.760 --> 00:26.820\n主板上的传感器同步监测室温、湿度和声音强度。\n\n00:28.360 --> 00:30.510\n把设备装在床头上方。\n\n00:30.840 --> 00:34.730\n转动传感器，让它对准胸部。\n\n00:36.260 --> 00:39.220\n睡眠时，NOCT 通过分析雷达回波，\n\n00:39.280 --> 00:42.530\n估算你的呼吸频率和心率。\n\n00:42.680 --> 00:44.580\n整个过程无需摄像头。\n\n00:46.260 --> 00:49.500\n通过局域网打开监测面板。\n\n00:49.800 --> 00:52.050\n你可以把一夜中的睡眠阶段\n\n00:52.110 --> 00:55.190\n和房间里的环境变化放在一起对照。\n\n00:56.300 --> 00:59.650\nNOCT 静夜。看见睡眠，也看见身边的变化。\n", "en": "WEBVTT\n\n00:00.630 --> 00:04.940\nWhat if you could track your sleep\nwithout wearing a thing?\n\n00:06.340 --> 00:09.800\nMeet NOCT, our contactless sleep monitor.\n\n00:10.650 --> 00:15.510\nWe built the electronics and tested\nthe fit with a 3D-printed prototype.\n\n00:16.160 --> 00:20.990\nAt the front, a 60 GHz radar\npicks up tiny chest movements.\n\n00:21.760 --> 00:26.820\nThe main board tracks temperature,\nhumidity, and sound levels in the room.\n\n00:28.360 --> 00:30.510\nMount it above the headboard.\n\n00:30.840 --> 00:34.730\nThen turn the sensor\nuntil it points toward your chest.\n\n00:36.260 --> 00:39.220\nAs you sleep, NOCT uses\nthe reflected waves\n\n00:39.280 --> 00:42.530\nto estimate your breathing rate\nand heart rate.\n\n00:42.680 --> 00:44.580\nNo camera needed.\n\n00:46.260 --> 00:49.500\nOpen the dashboard on your local network.\n\n00:49.800 --> 00:52.050\nYou can compare sleep stages\n\n00:52.110 --> 00:55.190\nwith changes in your room\nthroughout the night.\n\n00:56.300 --> 00:59.650\nNOCT. Your night, in context.\n"};
for(const tag of film.querySelectorAll('track')){
 const code=tag.dataset.lang;
 tag.src=location.protocol==='file:'? URL.createObjectURL(new Blob([captions[code]],{type:'text/vtt'})):'assets/'+code+'.vtt';
}
$('#play').onclick=()=>openMedia(true);$('#capture').onclick=()=>openMedia(false);
modal.addEventListener('cancel',()=>film.pause());$('#close').onclick=()=>modal.close();
modal.addEventListener('click',e=>{if(e.target===modal)modal.close()});
modal.addEventListener('close',()=>{film.pause();document.body.style.overflow=''});
const groups=$('#groups'),expand=$('#expand');
function expanded(){
 const open=$$('#groups details').every(d=>d.open);
 expand.textContent=open?T('Collapse all','全部收起'):T('Expand all','全部展开');
 attr(expand,'aria-expanded',open);
}
function specs(){
 const old=$$('#groups details').map(n=>n.open);
 groups.replaceChildren();
 window.ENGINEERING.forEach((item,j)=>{
   const d=create('details'),dl=create('dl');d.open=old[j]||false;
   d.append(create('summary',item[lang]));
   item.rows.forEach(r=>{const div=create('div');div.append(create('dt',r[zh?2:0]),create('dd',r[zh?3:1]));dl.append(div)});
   d.append(dl);groups.append(d);d.addEventListener('toggle',expanded);
 });expanded();
}
expand.onclick=()=>{const open=$$('#groups details').some(d=>!d.open);$$('#groups details').forEach(d=>d.open=open);expanded()};
const value=object=>typeof object==='string'?object:object?.[lang]||object?.en||object?.zh||'';
function projectData(){
 $('#idea').textContent=value(project.idea);
 const team=$('#members');team.replaceChildren();
 project.team.filter(p=>value(p.name)).forEach(p=>{
   const d=create('div');d.append(create('b',value(p.name)),create('span',value(p.role)),create('p',value(p.bio)));team.append(d);
 });
 if(!team.children.length)team.append(create('p',T('Team profiles to be announced.','团队成员信息待公布。')));
 for(const [key,id] of [['unitCost','#cost'],['price','#price']]){
   const v=value(project[key]);$(id).textContent=v||T('To be announced','待公布');$(id).classList.toggle('tba',!v);
 }
}
function setLang(useZh){
 zh=useZh;lang=zh?'zh':'en';document.documentElement.lang=zh?'zh-CN':'en';document.title=T('NOCT — Contactless Sleep Monitor','NOCT 静夜 · 非接触式睡眠监测仪');
 $$('[data-zh]').forEach(n=>{n.dataset.en??=n.textContent;n.textContent=T(n.dataset.en,n.dataset.zh)});
 $$('[data-alt]').forEach(n=>{n.dataset.orig??=n.alt;n.alt=T(n.dataset.orig,n.dataset.alt)});
 $('#language span').textContent=T('中文','EN');
 attr($('#language'),'aria-label',T('切换到中文','Switch to English'));
 attr($('#pivotArt'),'aria-label',T('Movable radar bracket','可转动的雷达支架'));attr($('#time'),'aria-label',T('Select a time in the sample night','选择模拟数据时间'));
 attr($('#close'),'aria-label',T('Close','关闭'));attr($('#capture'),'aria-label',T('Enlarge dashboard image','放大监测界面'));
 attr($('#menu'),'aria-label',T('Menu','菜单'));
 control($('#hwControls'),views,hardware,selectView);control($('#screens'),screens,screen,changeScreen);
 $$('#markers button').forEach((b,j)=>{const desc=T(parts[j][0],parts[j][1]);attr(b,'aria-label',desc)});
 describe();changeScreen(screen);projectData();specs();
 $('#legend').replaceChildren();
 for(const [k,v] of Object.entries(stages).slice(0,4)){const e=create('span',T(v[0],v[1]));e.style.setProperty('--color',v[2]);$('#legend').append(e)}
 showSample();
}
function toggleMenu(show){
 $('#header').classList.toggle('open',show);attr($('#menu'),'aria-expanded',show);
}
$('#language').onclick=()=>{setLang(!zh);try{localStorage.setItem('noct.showcase',lang)}catch{}};
$('#menu').onclick=()=>toggleMenu(!$('#header').classList.contains('open'));
document.addEventListener('click',e=>{if(!e.target.closest('#header')||e.target.closest('#header a'))toggleMenu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggleMenu(false)});
function scrollUpdate(){
 $('#header').classList.toggle('scrolled',scrollY>23);
 let current='overview';
 for(const id of ['overview','technology','dashboard','specs','project']){
  if($('#'+id).getBoundingClientRect().top<window.innerHeight*.33)current=id;
 }
 $$('#nav a').forEach(link=>{
   const on=link.hash==='#'+current;link.classList.toggle('current',on);
   if(on)link.setAttribute('aria-current','location');else link.removeAttribute('aria-current');
 });
}
addEventListener('scroll',scrollUpdate,{passive:true});addEventListener('resize',()=>{if(innerWidth>900)toggleMenu(false);scrollUpdate()});
initHardware();chart();let initial=false;try{initial=localStorage.getItem('noct.showcase')==='zh'}catch{}
setLang(initial);scrollUpdate();
// A gently moving family of curves behind the model. It pauses outside the viewport.
(()=>{
 const el=$('#field'),c=el.getContext('2d'),pref=matchMedia('(prefers-reduced-motion: reduce)');
 let w=0,h=0,small=false,cx=0,cy=0,hh=0,raf=0,start=0,active=true,stars=[];
 function resize(){
   const r=el.getBoundingClientRect(),image=$('.heroArt').getBoundingClientRect();
   const d=Math.min(2,devicePixelRatio||1);
   w=r.width;h=r.height;small=w<=720;
   el.width=w*d;el.height=h*d;c.setTransform(d,0,0,d,0,0);
   cx=image.left+image.width*.5;cy=image.top-r.top+image.height*.53;hh=image.height;
   let seed=1837;function rand(){seed=seed*16807%2147483647;return seed/2147483647}
   stars=Array.from({length:Math.round(w*.39)},()=>[rand(),rand(),rand(),rand()]);
   paint(0);
 }
 function paint(t){
   c.clearRect(0,0,w,h);const X=small?w*1.6:w, H=small?hh*1.32:Math.max(400,hh);
   const g=c.createLinearGradient(0,0,w,0);
   if(!small){g.addColorStop(0,'#3664c800');g.addColorStop(.29,'#3f75ce05');g.addColorStop(.46,'#3789ee98');g.addColorStop(.63,'#5fd5ff');}
   else{g.addColorStop(0,'#589ffa');g.addColorStop(.46,'#27b6fd')}
   g.addColorStop(.87,'#6cfff3');g.addColorStop(1,'#4cc2ff');
   c.strokeStyle=g;
   for(const [u,v,m,z] of stars){
     const x=u*w,y=cy+(v-.5)*H*1.58;
     const f=small?1:Math.max(0,Math.min(1,(u-.38)*4));
     c.fillStyle=z>.5?'#62fdf0':'#8fcaff';c.globalAlpha=(.1+.45*m)*f*(.69+.31*Math.sin(t+z*10));
     c.beginPath();c.arc(x,y,.38+z*.78,0,7);c.fill();
   }
   // Each point follows a smoothly offset path. The envelope keeps the copy clear.
   const N=small?55:84;
   for(let k=0;k<N;k++){
      const s=k/N;
      c.lineWidth=k%11===0?.96:.67;
      c.globalAlpha=.105+.27*Math.pow(Math.cos(s*3.7+t*.16),4);
      c.beginPath();
      for(let x=0;x<=w+4;x+=4){
        const a=(x-cx)/X;
        const amp=.095+.022*Math.cos(t*.34+s*3);
        const base=.072-.24*Math.sin(8*a+.68)+.15*Math.cos(14*a+.9);
        const y=cy+.80*H*(base+.26*Math.cos(12*a+s*2.1+1.16+.18*Math.sin(t*.45))+(s-.45)*.46+amp*Math.sin(17*a+.33*t+s*4.5));
        c.lineTo(x,y);
      }
      c.stroke();
   }
   c.globalAlpha=1;
 }
 function tick(ts){
   if(ts-start>56){paint(ts*.00056);start=ts}
   raf=requestAnimationFrame(tick);
 }
 function manage(){cancelAnimationFrame(raf);if(active&&!pref.matches&&!document.hidden)raf=requestAnimationFrame(tick);else paint(0)}
 new ResizeObserver(resize).observe($('#overview'));new ResizeObserver(resize).observe($('.heroArt'));
 new IntersectionObserver(e=>{active=e[0].isIntersecting;manage()}).observe(el);
 pref.addEventListener('change',manage);document.addEventListener('visibilitychange',manage);
 resize();manage();
})();
