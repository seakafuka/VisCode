'use strict';
const $=id=>document.getElementById(id);
const scenes=[
['elephant','An elephant below a surfboard','冲浪板下方的大象','Qwen-Image'],
['skater','A skateboard above a person','人上方的滑板','FLUX'],
['cat','A donut below a cat','猫下方的甜甜圈','Qwen-Image'],
['snowboards','Two snowboards','两块滑雪板','FLUX'],
['bird','A yellow bird and a black motorcycle','一只黄鸟和一辆黑色摩托车','Qwen-Image'],
['plane','A cow below an airplane','飞机下方的奶牛','FLUX'],
['donuts','Four donuts','四个甜甜圈','FLUX']];
const edits=[
['chairs','Three chairs, one laptop. The agent adds the two missing laptops and keeps the seating arrangement.','三把椅子上只有一台电脑。智能体保留座椅布局，补上两台缺失的笔记本电脑。'],
['bottle','The draft contains two pink bottles. The agent removes one and keeps the yellow chair in place.','草稿中有两个粉色瓶子。智能体移除多余的一个，保留黄色椅子的位置。'],
['cups','The agent removes one cup and adds a pair of scissors, leaving three cups and two pairs of scissors.','智能体移除一个杯子并增加一把剪刀，得到三个杯子和两把剪刀。']];
const bench=[
[[28.93,47.14,62.50,66.43],['Direct generation','直接生成'],['280 prompts · GPT-4.1','280 条提示词 · GPT-4.1'],['VisCode improves accuracy over direct generation by 18.21 points with FLUX and 3.93 with Qwen-Image. For prompts that combine position and count, FLUX accuracy rises from 10.00% to 57.50%.','相较直接生成，VisCode 在 FLUX 和 Qwen-Image 上分别提高了 18.21 和 3.93 个百分点。对于同时约束位置与数量的提示词，FLUX 的准确率从 10.00% 提升至 57.50%。']],
[[71.76,74.55,88.15,91.83],['Canny ControlNet','Canny ControlNet'],['553 prompts · Official evaluator','553 条提示词 · 官方评估器'],['Both methods start from the same visually grounded SVGs. VisCode uses attention queries from the rendered plans and achieves higher mean accuracy on both backbones than ControlNet using Canny edges.','在相同的视觉引导 SVG 上，VisCode 提取渲染图的注意力查询特征，ControlNet 使用 Canny 边缘图。VisCode 在两个骨干模型上的平均准确率均更高。']],
[[54.7,57.7,56.9,61.5],['Image rendering','图像渲染'],['1,230 prompts · Qwen2.5-VL-72B','1,230 条提示词 · Qwen2.5-VL-72B'],['Both routes use text-only SVGs. Under complex spatial constraints, structural injection scores 3.0 points above Kontext and 4.6 above Qwen-Image-Edit. Position, layout and proximity improve on both backbones.','两条路径都使用纯文本规划的 SVG。在复杂空间约束下，结构注入比 Kontext 和 Qwen-Image-Edit 分别高出 3.0 和 4.6 个百分点。两个骨干的位置、布局和远近关系准确率均有提升。']]];
let lang=0,scene=0,edit=0,task=0;
const labels=[...document.querySelectorAll('[data-zh]')].map(el=>[el,el.innerHTML,el.dataset.zh]);
const pressed=(group,idx)=>[...$(group).children].forEach((el,n)=>el.setAttribute('aria-pressed',n===idx));
scenes.forEach(([name],n)=>{
 const btn=document.createElement('button'),pic=new Image();
 pic.src='assets/'+name+'-1.jpg';pic.alt='';btn.append(pic);btn.onclick=()=>selectScene(n);$('thumbs').append(btn);
});
function reveal(){
 const x=+$('reveal').value,box=$('reveal').parentElement;
 box.style.setProperty('--x',x+'%');
 box.querySelector('.tagL').style.opacity=x<31?0:1;
 box.querySelector('.tagR').style.opacity=x>70?0:1;
 $('reveal').setAttribute('aria-valuetext',x+'% SVG, '+(100-x)+'% VisCode');
}
function selectScene(n){
 scene=(n+scenes.length)%scenes.length;
 const [name,en,zh,model]=scenes[scene],line=lang?zh:en;
 $('plan').src='assets/'+name+'-0.jpg';$('after').src='assets/'+name+'-1.jpg';
 $('plan').alt='SVG · '+line;$('after').alt='VisCode / '+model+' · '+line;
 $('prompt').textContent=line;$('prompt').title='VisCode / '+model;
 $('reveal').value=50;reveal();pressed('thumbs',scene);
}
$('prev').onclick=()=>selectScene(scene-1);$('next').onclick=()=>selectScene(scene+1);
$('reveal').oninput=reveal;
function changeEdit(n){
 edit=n;pressed('cases',n);
 document.querySelectorAll('.sequence img').forEach((im,k)=>{
 im.src='assets/'+edits[n][0]+'-'+k+'.jpg';im.alt=im.nextElementSibling.querySelector('b').textContent+' · '+edits[n][1+lang];
 });$('exampleNote').textContent=edits[n][1+lang];
}
function changeTask(n){
 task=n;pressed('bench',n);
 const [scores,base,sample,comment]=bench[n];
 $('baseline').textContent=base[lang];$('experiment').textContent=n===2?(lang?'结构注入':'Structural injection'):'VisCode';$('sample').textContent=sample[lang];$('resultNote').textContent=comment[lang];
 $('chart').innerHTML=['FLUX','Qwen-Image'].map((model,i)=>'<div class="group"><h3>'+model+'</h3>'+scores.slice(i*2,i*2+2).map((v,k)=>'<div class="metric"><span class="sr">'+(k?$('experiment').textContent:base[lang])+'</span><div class="track"><b style="width:'+v+'%"></b></div>'+v.toFixed(n===2?1:2)+'%</div>').join('')+'</div>').join('');
}
for(const [name,handler] of [['cases',changeEdit],['bench',changeTask]])[...$(name).children].forEach((btn,n)=>btn.onclick=()=>handler(n));
let pair=1;
function swapPair(n){
 pair=n;pressed('perspective',n);
 $('plane-text').src='assets/airplane-'+n+'.jpg';
 $('plane-vis').src='assets/airplane-'+(n+2)+'.jpg';
 $('plane-text').alt=(lang?'纯文本规划':'Text-only')+' · '+(n?'GPT-Image-1.5':'SVG')+(lang?' · 飞机与酒杯分别悬置在空白背景中':' · A plane and a glass isolated against a blank background');
 $('plane-vis').alt=(lang?'视觉引导规划':'Visually grounded')+' · '+(n?'GPT-Image-1.5':'SVG')+(lang?' · 飞机从桌上酒杯的上方飞过':' · An airplane above a wine glass on a table at sunset');
}
[...$('perspective').children].forEach((button,i)=>button.onclick=()=>swapPair(i));
function translate(){
 document.documentElement.lang=lang?'zh-CN':'en';labels.forEach(row=>row[0].innerHTML=row[lang+1]);
 [...$('thumbs').children].forEach((el,n)=>{el.title=scenes[n][lang+1]+' · '+scenes[n][3];el.setAttribute('aria-label',el.title)});
 $('prev').setAttribute('aria-label',lang?'上一张':'Previous scene');$('next').setAttribute('aria-label',lang?'下一张':'Next scene');
 $('reveal').setAttribute('aria-label',lang?'拖动比较 SVG 与生成结果':'Compare SVG and generated output');
 const x=$('reveal').value;selectScene(scene);$('reveal').value=x;reveal();changeEdit(edit);changeTask(task);swapPair(pair);highlight();
}
$('language').onclick=()=>{lang=1-lang;translate()};
let timer;
$('copyBtn').onclick=async()=>{
 let ok=false;
 try{await navigator.clipboard.writeText($('bib').textContent);ok=true}catch{
 const r=document.createRange();r.selectNodeContents($('bib'));const s=window.getSelection();s.removeAllRanges();s.addRange(r);
 try{ok=document.execCommand('copy')}catch{}if(ok)s.removeAllRanges()
 }
 const label=$('copyBtn').querySelector('span');
 label.textContent=ok?(lang?'已复制':'Copied'):(lang?'按 Ctrl/Cmd+C 复制':'Press Ctrl/Cmd+C');
 clearTimeout(timer);timer=setTimeout(()=>label.textContent=lang?'复制 BibTeX':'Copy BibTeX',2400);
};
const nav=[...document.querySelectorAll('nav a')];
function highlight(){
 let active=nav[0];
 for(const a of nav)if($(a.hash.slice(1)).getBoundingClientRect().top<=innerHeight*.29)active=a;
 if(scrollY+innerHeight>=document.documentElement.scrollHeight-3)active=nav.at(-1);
 nav.forEach(a=>a.classList.toggle('active',a===active));
}
window.addEventListener('scroll',highlight,{passive:true});
translate();
// A quiet field of particles follows the contours of the comparison panel.
function draw(){
 const c=$('flow'),ctx=c.getContext('2d'),w=c.offsetWidth,h=c.offsetHeight,r=Math.min(devicePixelRatio,2);
 c.width=w*r;c.height=h*r;ctx.scale(r,r);
 const mobile=w<=750;
 let seed=8;function rand(){seed=(seed*16807)%2147483647;return seed/2147483647}
 const steps=Math.ceil(w/4.1);
 for(let layer=0;layer<2;layer++){
  for(let row=0;row<46;row++){
   const k=row/45;
   ctx.beginPath();
   for(let j=0;j<=steps;j++){
    const x=j/steps;
    const offset=k-.5;
    const line=.814+.135*Math.sin(x*7.4-.49+layer*.84+offset*1.6)+.093*Math.sin(x*9.3-1.2+offset*.48+layer*.7)+.028*Math.sin(x*17+offset*1.4)+.064*offset;
    const y=(mobile?.41+.29*(line-.65):line)*h;
    const visible=mobile?.8:Math.min(1,.4+Math.abs(x-.72)*4.9);
    const opacity=Math.pow(Math.sin(k*Math.PI),.7)*(.3+rand()*.63)*(.45+.55*x)*(layer?.44:.95)*visible;
    const col=Math.round(200+36*x+22*layer-18*k);
    ctx.fillStyle='hsla('+col+',99%,'+(61+18*k)+'%,'+opacity+')';
    const size=(.66+rand()*1.02)*(mobile?.83:1);
    ctx.fillRect(x*w,y,size,size);
    ctx.lineTo(x*w,y);
   }
   ctx.strokeStyle='hsla('+(204+layer*20+10*k)+',99%,67%,'+(.033*Math.sin(k*Math.PI))+')';ctx.lineWidth=.62;ctx.stroke();
  }
 }
}
let resizeTimer;window.addEventListener('resize',()=>{clearTimeout(resizeTimer);resizeTimer=setTimeout(draw,120)});draw();

// Group comparison images by prompt and experiment.
const galleryTiles=Array.from(document.querySelectorAll('.tile'));
const lightbox=$('viewer'),divider=$('scene-range');
const sets=[...document.querySelectorAll('.cmp-set')];
let activeRows=[],currentTile=0,currentMethod=0,gridMode=0;
function slideScene(){
 const x=Number(divider.value),box=divider.parentElement;
 box.style.setProperty('--x',x+'%');
 const left=box.querySelector('.tagL'),right=box.querySelector('.tagR');
 left.style.opacity=x*box.clientWidth/100<left.offsetWidth+31?0:1;
 right.style.opacity=(100-x)*box.clientWidth/100<right.offsetWidth+31?0:1;
 divider.setAttribute('aria-valuetext',x+'% '+left.textContent+', '+(100-x)+'% VisCode');
}
function rowData(n){
 const item=activeRows[n];
 if(item.classList.contains('tile')){
  const id=item.querySelector('.tile-flux').getAttribute('src').split('/').pop().split('-')[0];
  return {caption:lang?item.dataset.cn:item.dataset.en,columns:[
   [lang?'SVG 规划':'SVG plan',item.querySelector('.tile-flux').src.replace('-flux.png','-svg.png')],
   ['EliGen','assets/comparison/f'+id+'-eli.png'],
   ['Canny ControlNet','assets/comparison/f'+id+'-edge.png'],
   ['VisCode / FLUX',item.querySelector('.tile-flux').src]]};
 }
 return {caption:item.querySelector('h3').textContent,columns:[...item.querySelectorAll('.cmp-tile')].map(b=>[b.querySelector('span').textContent,b.querySelector('img').src])};
}
function showScene(n,method=currentMethod){
 currentTile=(n+activeRows.length)%activeRows.length;
 currentMethod=method;
 const {columns,caption}=rowData(currentTile),[name,left]=columns[method],[vis,right]=columns.at(-1);
 $('scene-count').textContent=String(currentTile+1).padStart(2,'0')+' / '+String(activeRows.length).padStart(2,'0');
 $('scene-title').textContent=caption;
 $('scene-model').textContent=vis;
 $('scene-svg').src=left;$('scene-flux').src=right;
 $('scene-svg').alt=name+' · '+caption;$('scene-flux').alt=vis+' · '+caption;
 lightbox.querySelector('.tagL').textContent=name;
 [...$('compare-left').children].forEach((b,i)=>b.textContent=columns[i][0]);
 pressed('compare-left',method);
 divider.setAttribute('aria-label',lang?'拖动比较 '+name+' 与 '+vis:'Compare '+name+' with '+vis);
 divider.value=50;
 if(!lightbox.open)lightbox.showModal();
 slideScene();
}
[...$('compare-left').children].forEach((button,i)=>button.onclick=()=>showScene(currentTile,i));
[...$('compare-tabs').children].forEach((button,i)=>button.onclick=()=>{
 pressed('compare-tabs',i);
 sets.forEach((panel,j)=>panel.hidden=i!==j);
});
sets.forEach(panel=>{
 const rows=[...panel.querySelectorAll('.cmp-case')];
 rows.forEach((row,n)=>[...row.querySelectorAll('.cmp-tile')].forEach((tile,i)=>tile.onclick=()=>{
  activeRows=rows;showScene(n,i===3?(panel.id==='photopairs'?2:0):i);
 }));
});
function setGalleryText(){
 galleryTiles.forEach(t=>{
  const label=lang?t.dataset.cn:t.dataset.en;
  t.setAttribute('aria-label',label);
  t.querySelector('span').firstChild.nodeValue=label;
 });
 [[$('closeview'),'Close comparison','关闭对比'],[$('backscene'),'Previous scene','上一张'],[$('forwardscene'),'Next scene','下一张']].forEach(t=>t[0].setAttribute('aria-label',t[lang+1]));
}
galleryTiles.forEach((tile,i)=>tile.onclick=()=>{
 activeRows=galleryTiles;
 showScene(i,[0,1,2,0][gridMode]);
});
[...$('gallery-mode').children].forEach((button,i)=>button.onclick=()=>{
 pressed('gallery-mode',i);gridMode=i;
 const grid=document.querySelector('.gallery-grid');
 grid.classList.toggle('plans',i!==0);
 if(i)galleryTiles.forEach(t=>{
  const im=t.querySelector('.tile-svg');
  const file=t.querySelector('.tile-flux').getAttribute('src');
  const id=file.split('/').pop().split('-')[0];
  im.loading='eager';im.src=i===3?file.replace('-flux','-svg'):'assets/comparison/f'+id+(i===1?'-eli.png':'-edge.png');
 });
});
$('language').addEventListener('click',setGalleryText);
$('closeview').onclick=()=>lightbox.close();
$('backscene').onclick=()=>showScene(currentTile-1);
$('forwardscene').onclick=()=>showScene(currentTile+1);
lightbox.addEventListener('click',e=>{
 const r=lightbox.getBoundingClientRect();
 if(e.target===lightbox&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))lightbox.close();
});
lightbox.addEventListener('keydown',e=>{
 if(e.target===divider)return;
 if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
  e.preventDefault();showScene(currentTile+(e.key==='ArrowLeft'?-1:1));
 }
});
divider.oninput=slideScene;
window.addEventListener('resize',()=>{if(lightbox.open)slideScene()});
setGalleryText();

$('jump-realism').addEventListener('click',()=>$('compare-tabs').lastElementChild.click());
