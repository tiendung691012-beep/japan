document.getElementById('fs').onclick=()=>{const f=document.getElementById('gf');(f.requestFullscreen||f.webkitRequestFullscreen).call(f)};
const seasons={'春':'3 至 5 月：櫻花盛開，氣候宜人。這是遊客最多的季節，請及早訂房。','夏':'6 至 8 月：炎熱潮濕，各地有煙火大會與祭典。北海道與富士山一帶較涼爽。','秋':'9 至 11 月：京都與日光的紅葉最美，天氣涼爽、雨量較少。','冬':'12 至 2 月：北海道與長野有雪景，可泡溫泉、滑雪。'};
const tabs=document.getElementById('seasonTabs'),st=document.getElementById('seasonText');
Object.keys(seasons).forEach(k=>{const b=document.createElement('button');b.textContent=k;b.onclick=()=>pick(k);tabs.appendChild(b)});
function pick(k){[...tabs.children].forEach(b=>b.setAttribute('aria-pressed',b.textContent===k));st.textContent=seasons[k]}pick('春');
const cities={sapporo:['札幌','北海道首府，以雪祭、味噌拉麵與啤酒聞名。'],tokyo:['東京','首都，傳統與科技交會之地：淺草、澀谷、秋葉原。'],kyoto:['京都','古都，擁有一千六百多座寺院神社，以及祇園花街。'],hiroshima:['廣島','有和平紀念公園，以及海上鳥居所在的宮島。'],fukuoka:['福岡','九州門戶，以豚骨拉麵與屋台小吃聞名。'],okinawa:['沖繩','熱帶群島，擁有碧藍的海與獨特的琉球文化。'],osaka:['大阪','美食之都，道頓堀的章魚燒與大阪燒、心齋橋購物，還有大阪城。'],fuji:['富士山','日本最高峰（3,776 公尺），官方登山季為每年 7 月至 9 月。']};
const box=document.getElementById('cityBox');
function show(c){box.innerHTML='<h3>'+cities[c][0]+'</h3><p>'+cities[c][1]+'</p>'}
document.querySelectorAll('.city').forEach(g=>{g.onclick=()=>show(g.dataset.c);g.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();show(g.dataset.c)}}});show('tokyo');
const sl=[...document.querySelectorAll('.slide')];let n=0;
function go(d){sl[n].classList.remove('on');n=(n+d+sl.length)%sl.length;sl[n].classList.add('on');document.getElementById('pg').textContent=(n+1)+' / '+sl.length}
document.getElementById('prev').onclick=()=>go(-1);document.getElementById('next').onclick=()=>go(1);

const lb=document.getElementById('lightbox'),lbImg=document.getElementById('lbImg'),sb=document.getElementById('sheetBtn');
function openLb(){lbImg.src=sb.querySelector('img').src;lb.hidden=false;document.body.style.overflow='hidden';document.getElementById('lbClose').focus()}
function closeLb(){lb.hidden=true;document.body.style.overflow='';sb.focus()}
sb.onclick=openLb;document.getElementById('lbClose').onclick=closeLb;
lb.addEventListener('click',e=>{if(e.target===lb||e.target.classList.contains('lbscroll'))closeLb()});
addEventListener('keydown',e=>{if(e.key==='Escape'&&!lb.hidden)closeLb()});

const gt=document.getElementById('galTabs'),lib=document.getElementById('lib'),glb=document.getElementById('glb'),gbox=document.getElementById('gbox'),gcap=document.getElementById('gcap'),figs=[...lib.children];let vis=[],gi=0,gfocus=null;
gt.onclick=e=>{const b=e.target.closest('button');if(!b)return;[...gt.children].forEach(x=>x.setAttribute('aria-pressed',x===b));figs.forEach(f=>f.hidden=!(b.dataset.k==='all'||f.dataset.k===b.dataset.k))};
function gshow(i){vis=figs.filter(f=>!f.hidden);gi=(i+vis.length)%vis.length;const f=vis[gi];gbox.innerHTML=f.querySelector('svg,img').outerHTML;gcap.textContent=f.querySelector('figcaption').textContent+'　'+(gi+1)+' / '+vis.length}
lib.onclick=e=>{const f=e.target.closest('figure');if(!f)return;gfocus=f.querySelector('button');vis=figs.filter(x=>!x.hidden);gshow(vis.indexOf(f));glb.hidden=false;document.body.style.overflow='hidden';document.getElementById('gx').focus()};
function gclose(){glb.hidden=true;document.body.style.overflow='';if(gfocus)gfocus.focus()}
document.getElementById('gx').onclick=gclose;document.getElementById('gp').onclick=()=>gshow(gi-1);document.getElementById('gn').onclick=()=>gshow(gi+1);
glb.addEventListener('click',e=>{if(e.target===glb)gclose()});
addEventListener('keydown',e=>{if(glb.hidden)return;if(e.key==='Escape')gclose();else if(e.key==='ArrowLeft')gshow(gi-1);else if(e.key==='ArrowRight')gshow(gi+1)});

document.querySelectorAll('.zoomimg').forEach(b=>b.onclick=()=>{lbImg.src=b.querySelector('img').src;lbImg.alt=b.querySelector('img').alt;lb.hidden=false;document.body.style.overflow='hidden';document.getElementById('lbClose').focus()});
