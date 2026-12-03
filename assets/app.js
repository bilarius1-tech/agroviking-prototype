(function(){
var D=window.DB,app=document.getElementById('app');
var BR={},KD={},PR={};D.brands.forEach(function(b){BR[b.id]=b});D.kinds.forEach(function(k){KD[k.id]=k});D.products.forEach(function(p){PR[p.id]=p});
var TEL='8 (812) 317-00-71',PH='tel:+78123170071',MAIL='skskala.ru@yandex.ru',ADDR='Саратовская обл., Саратов, Вольский тракт, 5-й километр, территория Промышленная, 5';
function ic(n,c){return '<i data-lucide="'+n+'" class="'+(c||'')+'"></i>'}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
var F={brands:[],kinds:[],carr:[],width:'',power:'',q:''};
var slide=0,timer=null;

var LOGO={uralets:'uralets.png',magnus:'magnus.jpg',wirax:'wirax.png',lisicki:'lisicki.png',bobruisk:'bobruisk-b.svg'};
function blogo(id,h){h=h||24;
 
 return '<img class="bl'+(id==='magnus'?' rd':'')+'" src="img/brands/'+LOGO[id]+'" alt="'+BR[id].name+'" style="height:'+h+'px">';
}
var openSheet=false;
function header(r){
 var nav=[['#/','Главная'],['#/catalog','Каталог'],['#/delivery','Доставка и оплата'],['#/about','О компании'],['#/contacts','Контакты']];
 return '<div class="demo">Прототип. Каталог и тексты примерные</div><header class="top"><div class="wrap"><div class="hr"><a class="logo" href="#/"><img src="img/logo.png" alt="АгроВикинг"><span class="lt">АгроВикинг<small>торговый дом</small></span></a><form class="srch" id="hs">'+ic('search')+'<input id="hq" type="search" placeholder="Поиск техники" value="'+esc(F.q)+'" enterkeyhint="search"></form><button class="ib mf" id="hf" aria-label="Фильтры">'+ic('sliders-horizontal')+'</button><nav class="d">'+nav.map(function(n){return '<a href="'+n[0]+'" class="'+(r===n[0]?'on':'')+'">'+n[1]+'</a>'}).join('')+'</nav><a class="tel" href="'+PH+'">'+TEL+'</a></div></div></header>';
}
function tabbar(r,hide){
 if(hide)return '';
 function t(h,i,l,c){return '<a href="'+h+'" class="'+(c||'')+(r===h?' on':'')+'">'+ic(i)+'<span>'+l+'</span></a>'}
 return '<nav class="tabs">'+t('#/','house','Главная')+t('#/catalog','layout-grid','Каталог')+t('#/request','send','Заявка','ac')+'<a href="'+PH+'">'+ic('phone')+'<span>Позвонить</span></a>'+t('#/contacts','map-pin','Контакты')+'</nav>';
}
function footer(){
 return '<footer><div class="wrap f"><div><b style="color:#fff">ТД АгроВикинг</b><br>Новая сельхозтехника и навесное оборудование. Дилер и дистрибьютор заводов.<br><a href="#/delivery">Доставка и оплата</a> · <a href="#/about">О компании</a></div><div>'+TEL+'<br>'+MAIL+'<br>'+ADDR+'<br>Офисы продаж везде, где есть филиалы Авито<br><a href="https://www.avito.ru/brands/tdav" target="_blank" rel="noopener">Отзывы на Авито</a> · <a href="anketa/">Анкета для клиента</a></div></div></footer>';
}
function slider(){
 var s=[['banner-wide-1-agroviking.jpg','slide-1-agroviking.jpg','ТД АгроВикинг'],['banner-wide-2-magnus.jpg','slide-3-magnus.jpg','Официальный дилер Magnus'],['banner-wide-3-dealers.jpg','slide-2-dealers.jpg','Уралец, Wirax Lisicki, Бобруйскагромаш']];
 return '<div class="sl" id="sl">'+s.map(function(x,i){return '<div class="sd'+(i?'':' on')+'"><picture><source media="(min-width:760px)" srcset="img/s/'+x[0]+'" width="1280" height="471"><img src="img/s/'+x[1]+'" width="1280" height="865" alt="'+x[2]+'"'+(i?' loading="lazy"':'')+'></picture></div>'}).join('')+'<button class="ar l" aria-label="Назад">'+ic('chevron-left')+'</button><button class="ar n" aria-label="Вперёд">'+ic('chevron-right')+'</button><div class="dots">'+s.map(function(x,i){return '<i class="'+(i?'':'on')+'"></i>'}).join('')+'</div></div>';
}
function initSlider(){
 var el=document.getElementById('sl');if(!el)return;var sd=el.querySelectorAll('.sd'),dt=el.querySelectorAll('.dots i');
 function go(i){slide=(i+sd.length)%sd.length;sd.forEach(function(n,k){n.classList.toggle('on',k===slide)});dt.forEach(function(n,k){n.classList.toggle('on',k===slide)})}
 el.querySelector('.l').onclick=function(){go(slide-1)};el.querySelector('.n').onclick=function(){go(slide+1)};
 dt.forEach(function(n,k){n.onclick=function(){go(k)}});
 clearInterval(timer);timer=setInterval(function(){if(!document.getElementById('sl')){clearInterval(timer);return}go(slide+1)},5500);
}
var ADV=[['truck','Без предоплаты','Магазин на диване: водитель привезёт во двор, вы осмотрите. Устроит - оплата водителю.'],['shield-check','Гарантия 1 год','Официальная гарантия на всю продукцию. Техника новая, с заводскими паспортами.'],['headset','На связи 24/7','Весь гарантийный срок и после него. Консультируем по любому навесному.'],['wrench','Сервис и запчасти','Поможем с сервисным центром, запчастями, ремонтом. Запишем видеоинструкцию по ремонту или монтажу.'],['banknote','Любая оплата','Наличные, безнал, кредит, лизинг.'],['badge-percent','Низкие цены','За счёт больших объёмов закупки.'],['map-pin','Офисы продаж','Везде, где есть филиалы Авито (список - пример).'],['handshake','Остаёмся после продажи','Ваша проблема = наша ответственность.'],['search-check','Подбор под задачи','Без навязывания сомнительных условий и ненужного оборудования.']];
function card(p){
 var im=p.img?'<img src="img/p/'+p.img+'" alt="'+esc(p.name)+'" loading="lazy">':'<div class="ph">'+ic(KD[p.kind].icon)+'<span>Фото добавит клиент</span></div>';
 var price=priceOf(p);
 return '<a class="pc" href="#/p/'+p.id+'"><div class="im">'+im+'</div><div class="bb"><span class="bn">'+blogo(p.brand,16)+BR[p.brand].name+'</span><h3>'+esc(p.name)+'</h3>'+(p.mods?'<span class="m">'+p.mods.items.length+' вариант(а): '+esc(p.mods.label.toLowerCase())+'</span>':'')+'<span class="pr">'+price+'</span></div></a>';
}
function priceOf(p){
 var pr=p.mods?p.mods.items[0].price:'по запросу';return pr==='пример'?'цена: пример':pr==='по запросу'?'Цена по запросу':pr+' <span class="note">(пример)</span>';
}
function leadForm(ctx){
 return '<form class="form" id="lead"><label>Имя<input class="inp" name="n" required autocomplete="name"></label><label>Телефон<input class="inp" name="t" required inputmode="tel" autocomplete="tel" placeholder="+7"></label><label>Что нужно<textarea class="inp" name="c" placeholder="Трактор, задача, регион">'+(ctx||'')+'</textarea></label><label class="ck"><input type="checkbox" required><span>Согласен на обработку персональных данных (пример)</span></label><button class="btn r w" type="submit">'+ic('send')+' Оставить заявку</button><div class="note">Прототип: заявка никуда не уходит.</div></form>';
}
function bindLead(){var f=document.getElementById('lead');if(f)f.onsubmit=function(e){e.preventDefault();location.hash='#/thanks'}}
/* pages */
function home(){
 var pop=['pku-08m','otval-ogp','z-069','freza-ur'].map(function(i){return PR[i]});
 return slider()+'<div class="band"><h1>Мы остаёмся с вами <span class="hl" style="color:#111">после продажи</span></h1><p>Новая сельхозтехника и навесное оборудование напрямую от заводов</p><div style="text-align:center;margin-top:12px;position:relative"><span class="tag">Поддержка 24/7</span></div></div>'+
 '<section class="s"><div class="wrap"><div class="grid adv">'+ADV.map(function(a){return '<div class="ad">'+ic(a[0])+'<div><b>'+a[1]+'</b><span>'+a[2]+'</span></div></div>'}).join('')+'</div></div></section>'+
 '<div class="band"><h2>Официальный дилер и дистрибьютор заводов</h2></div><section class="s"><div class="wrap"><div class="grid brands">'+D.brands.map(function(b){return '<a class="bd" href="#/brand/'+b.id+'"><div class="lg">'+blogo(b.id,40)+'</div><span class="l">'+b.lab+'</span><h3>'+b.name+'</h3><p>'+b.note+'</p><span class="go">Завод и техника '+ic('arrow-right')+'</span></a>'}).join('')+'</div></div></section>'+
 '<div class="band"><h2>Популярная техника</h2><p>Примеры карточек для демонстрации</p></div><section class="s"><div class="wrap"><div class="grid cards">'+pop.map(card).join('')+'</div><div style="margin-top:14px;text-align:center"><a class="btn" href="#/catalog">Весь каталог</a></div></div></section>'+
 '<div class="band"><h2>Подберём технику под ваши задачи</h2></div><section class="s"><div class="wrap" style="max-width:560px">'+leadForm('')+'</div></section>';
}
function widths(p){var w=[];if(p.mods)p.mods.items.forEach(function(m){if(m.w)w.push(m.w)});if(!w.length&&p.width)w.push(p.width);return w}
function passes(p){
 if(F.brands.length&&F.brands.indexOf(p.brand)<0)return false;
 if(F.kinds.length&&F.kinds.indexOf(p.kind)<0)return false;
 if(F.carr.length&&!F.carr.some(function(c){return p.carriers.indexOf(c)>=0}))return false;
 if(F.width){var ws=widths(p);if(!ws.length)return false;var ok=ws.some(function(w){return F.width==='a'?w<1.5:F.width==='b'?(w>=1.5&&w<=2.5):w>2.5});if(!ok)return false}
 if(F.power){if(p.power==null)return false;if(p.power>+F.power)return false}
 if(F.q&&(p.name+' '+BR[p.brand].name).toLowerCase().indexOf(F.q.toLowerCase())<0)return false;
 return true;
}
var WID=[['a','до 1,5 м'],['b','1,5–2,5 м'],['c','больше 2,5 м']],PWR=[['30','до 30 л.с.'],['50','до 50 л.с.'],['60','до 60 л.с.'],['80','до 80 л.с.']];
function chipH(f,v,label,pre){return '<button type="button" class="ch" data-f="'+f+'" data-v="'+esc(v)+'">'+(pre||'')+esc(label)+'</button>'}
function catalog(q){
 if(q&&q.b){F.brands=[q.b]}
 return '<div class="wrap"><div class="chs" id="kc">'+chipH('kinds','','Все')+D.kinds.map(function(k){return chipH('kinds',k.id,k.name.replace(/ \(.*\)/,''),ic(k.icon))}).join('')+'</div><div class="lbar"><span class="cnt" id="cnt"></span><button class="btn o sm" id="ft">'+ic('sliders-horizontal')+' Фильтры<span id="fb"></span></button></div><div class="act" id="act"></div><div class="cat"><div class="ov" id="ov"></div><aside class="sheet" id="sh"><div class="grab"></div><div class="sh-h"><h2>Фильтры</h2><button class="ib dk" id="sx" aria-label="Закрыть">'+ic('x')+'</button></div><div class="sh-b"><h4>Производитель</h4><div class="cs">'+D.brands.map(function(b){return chipH('brands',b.id,b.name,blogo(b.id,18))}).join('')+'</div><h4>Вид техники</h4><div class="cs">'+D.kinds.map(function(k){return chipH('kinds',k.id,k.name,ic(k.icon))}).join('')+'</div><h4>Носитель (трактор)</h4><div class="cs">'+D.carriers.map(function(c){return chipH('carr',c,c)}).join('')+'</div><h4>Ширина захвата</h4><div class="cs">'+WID.map(function(x){return chipH('width',x[0],x[1])}).join('')+'</div><h4>Мощность моего трактора</h4><div class="cs">'+PWR.map(function(x){return chipH('power',x[0],x[1])}).join('')+'</div></div><div class="sh-f"><button class="btn g" id="rs">Сбросить</button><button class="btn" id="ap">Показать</button></div></aside><div><div class="grid cards c3" id="lst"></div></div></div></div>';
}
function plural(n){var m=n%10,c=n%100;return n+(m===1&&c!==11?' товар':(m>=2&&m<=4&&(c<12||c>14))?' товара':' товаров')}
function isOn(f,v){if(f==='width'||f==='power')return F[f]===v;if(f==='kinds'&&v==='')return !F.kinds.length;return F[f].indexOf(v)>=0}
function catUpd(){
 var l=D.products.filter(passes);
 document.getElementById('cnt').textContent='Найдено: '+l.length;
 document.getElementById('ap').textContent='Показать '+plural(l.length);
 document.getElementById('lst').innerHTML=l.length?l.map(card).join(''):'<div class="empty" style="grid-column:1/-1">Ничего не найдено. Сбросьте часть фильтров или оставьте заявку, подберём вручную.</div>';
 document.querySelectorAll('.ch').forEach(function(c){c.classList.toggle('on',isOn(c.dataset.f,c.dataset.v))});
 var n=F.brands.length+F.kinds.length+F.carr.length+(F.width?1:0)+(F.power?1:0);
 document.getElementById('fb').innerHTML=n?' <i class="bdg">'+n+'</i>':'';
 var a=[];F.brands.forEach(function(x){a.push(['brands',x,BR[x].name])});F.carr.forEach(function(x){a.push(['carr',x,x])});if(F.width)a.push(['width',F.width,'Ширина: '+WID.filter(function(w){return w[0]===F.width})[0][1]]);if(F.power)a.push(['power',F.power,'Мощность до '+F.power+' л.с.']);
 document.getElementById('act').innerHTML=a.map(function(x){return '<button data-k="'+x[0]+'" data-v="'+esc(x[1])+'">'+esc(x[2])+' '+ic('x')+'</button>'}).join('');
 document.querySelectorAll('#act button').forEach(function(b){b.onclick=function(){var k=b.dataset.k;if(k==='width'||k==='power')F[k]='';else F[k].splice(F[k].indexOf(b.dataset.v),1);catUpd()}});
 if(window.lucide)lucide.createIcons();
}
function sheet(on){document.getElementById('sh').classList.toggle('show',on);document.getElementById('ov').classList.toggle('show',on)}
function catBind(){
 document.querySelectorAll('.ch').forEach(function(c){c.onclick=function(){var f=c.dataset.f,v=c.dataset.v;
  if(f==='width'||f==='power')F[f]=F[f]===v?'':v;
  else if(f==='kinds'&&v==='')F.kinds=[];
  else{var i=F[f].indexOf(v);if(i>=0)F[f].splice(i,1);else F[f].push(v)}
  catUpd()}});
 document.getElementById('rs').onclick=function(){var q=F.q;F={brands:[],kinds:[],carr:[],width:'',power:'',q:q};catUpd()};
 document.getElementById('ft').onclick=function(){sheet(true)};
 document.getElementById('sx').onclick=function(){sheet(false)};document.getElementById('ov').onclick=function(){sheet(false)};
 document.getElementById('ap').onclick=function(){sheet(false)};
 catUpd();if(openSheet){openSheet=false;sheet(true)}
}
function brandPage(id){
 var b=BR[id];if(!b)return home();var l=D.products.filter(function(p){return p.brand===id});
 return '<div class="wrap"><div class="crumb"><a href="#/">Главная</a> / Заводы</div><div class="bh"><div class="lg">'+blogo(id,64)+'</div><div><span class="chip">'+ic('badge-check')+' '+b.lab+'</span><h1>'+b.name+'</h1><p>'+b.note+'</p></div></div><h2 style="font-size:18px;margin:16px 0 8px">Техника в примерах</h2><div class="grid cards c3">'+l.map(card).join('')+'</div><p style="margin-top:14px"><a class="btn o" href="#/catalog?b='+id+'">Открыть в каталоге</a></p></div>';
}
function product(id){
 var p=PR[id];if(!p)return '<div class="wrap"><div class="empty" style="margin-top:20px">Товар не найден</div></div>';
 var m=p.mods?p.mods.items[0]:null;
 var comp=(p.compat||[]).map(function(i){return PR[i]}).filter(Boolean);
 var th=[p.img?'<img src="img/p/'+p.img+'" alt="">':ic(KD[p.kind].icon),ic('ruler'),ic('video')];
 return '<div class="wrap"><div class="crumb"><a href="#/">Главная</a> / <a href="#/catalog">Каталог</a> / '+esc(KD[p.kind].name)+'</div><div class="pd"><div class="gal"><div class="mn" id="mn"></div><div class="th" id="th">'+th.map(function(t,i){return '<button class="'+(i?'':'on')+'" data-i="'+i+'" aria-label="Фото '+(i+1)+'">'+t+'</button>'}).join('')+'</div><div class="note" style="margin-top:6px">'+(p.img?D.src[p.brand]+' (пример)':'Фото добавит клиент')+'</div></div><div class="pi"><a class="chip bchip" href="#/brand/'+p.brand+'">'+blogo(p.brand,22)+' '+BR[p.brand].lab+' '+BR[p.brand].name+'</a><h1>'+esc(p.name)+'</h1><p>'+esc(p.short)+'</p>'+(p.mods?'<h3 style="margin-top:12px;font-size:14px">'+esc(p.mods.label)+'</h3><div class="mods" id="mods">'+p.mods.items.map(function(x,i){return '<button class="'+(i?'':'on')+'" data-i="'+i+'">'+esc(x.n)+'</button>'}).join('')+'</div>':'')+'<div class="price" id="pp"></div><div class="ex" id="exn" style="display:none">Цена и типоразмер условные, для демонстрации модификаций.</div><a class="btn r w dk" style="margin-top:10px" id="rq" href="#/request">'+ic('send')+' Оставить заявку</a><div class="note" style="margin-top:8px">Наличие не показываем. Оформление только по заявке, онлайн-оплаты нет.</div></div></div>'+
 '<div class="pbar"><a class="btn r" id="rq2" href="#/request">'+ic('send')+' Оставить заявку</a><a class="btn o" href="'+PH+'">'+ic('phone')+' Позвонить</a></div><div class="grid" style="margin-top:18px;gap:16px"><div><h2 style="font-size:18px;margin-bottom:8px">Характеристики</h2><table class="sp" id="sp"></table></div><div class="txt"><h2>Описание</h2><p>'+esc(p.desc)+'</p><p>Подходит к: '+p.carriers.map(esc).join(', ')+'.</p></div>'+(comp.length?'<div><h2 style="font-size:18px;margin-bottom:8px">С этим берут</h2><div class="grid cards">'+comp.map(card).join('')+'</div></div>':'')+'</div></div>';
}
function prodBind(id){
 var p=PR[id];if(!p)return;var cur=0,gi=0;
 function show(){
  var it=p.mods?p.mods.items[cur]:null;
  document.getElementById('pp').innerHTML=it?(it.price==='пример'?'Цена: пример':it.price==='по запросу'?'Цена по запросу':it.price+' <span class="note">(пример)</span>'):'Цена по запросу';
  document.getElementById('exn').style.display=it&&it.ex?'block':'none';
  var rows=p.specs.slice();if(it&&it.spec)Object.keys(it.spec).forEach(function(k){rows.push([k,it.spec[k]])});
  document.getElementById('sp').innerHTML=rows.map(function(r){return '<tr><td>'+esc(r[0])+'</td><td>'+esc(r[1])+'</td></tr>'}).join('')+(it?'<tr><td>Выбрано</td><td>'+esc(it.n)+'</td></tr>':'');
  document.getElementById('rq').href=document.getElementById('rq2').href='#/request?p='+p.id+'&m='+cur;
 }
 function gal(){
  var mn=document.getElementById('mn');
  mn.innerHTML=gi===0&&p.img?'<img src="img/p/'+p.img+'" alt="'+esc(p.name)+'">':'<div class="ph">'+ic(gi===1?'ruler':gi===2?'video':KD[p.kind].icon)+'<span>'+(gi===1?'Схема или чертёж. Добавит клиент':gi===2?'Видео. Добавит клиент':'Фото добавит клиент')+'</span></div>';
  document.querySelectorAll('#th button').forEach(function(b,k){b.classList.toggle('on',k===gi)});
  if(window.lucide)lucide.createIcons();
 }
 document.querySelectorAll('#th button').forEach(function(b){b.onclick=function(){gi=+b.dataset.i;gal()}});
 document.querySelectorAll('#mods button').forEach(function(b){b.onclick=function(){cur=+b.dataset.i;document.querySelectorAll('#mods button').forEach(function(x){x.classList.toggle('on',x===b)});show()}});
 show();gal();
}
function request(q){
 var ctx='';if(q&&q.p&&PR[q.p]){var p=PR[q.p];ctx=p.name+(p.mods?' ('+p.mods.items[+q.m||0].n+')':'')}
 return '<div class="band"><h1>Заявка на технику</h1></div><div class="wrap" style="max-width:560px;margin-top:16px">'+leadForm(ctx)+'</div>';
}
function simple(t,body,sub){return '<div class="band"><h1>'+t+'</h1>'+(sub?'<p>'+sub+'</p>':'')+'</div><div class="wrap" style="margin-top:16px"><div class="txt">'+body+'</div></div>'}
function delivery(){return simple('Доставка и оплата','<h2>Магазин на диване</h2><p>Без предоплаты. Водитель привезёт технику во двор, вы осмотрите её. Устроит - оплата водителю на месте. Не устроит - машина уезжает без обязательств.</p><p>Услуга действует во всех регионах, где мы размещены на Авито (список регионов - пример, даст клиент).</p><h2>Оплата</h2><p>Наличные, безналичный расчёт, кредит, лизинг.</p><h2>Гарантия</h2><p>Официальная гарантия 1 год на всю продукцию. Документы и заводской паспорт у водителя.</p><h2>После продажи</h2><p>На связи 24/7 весь гарантийный срок и после него. Поможем с сервисным центром, запчастями и ремонтом, запишем видеоинструкцию по ремонту или монтажу.</p><a class="btn r" href="#/request">Оставить заявку</a>','Текст-заглушка')}
function about(){return simple('О компании','<p>ТД АгроВикинг продаёт новую сельскохозяйственную технику и навесное оборудование фермерам, владельцам ЛПХ и коммунальным службам.</p><p>Официальный дилер заводов Magnus и Уралец. Официальный дистрибьютор заводов Wirax, Lisicki и Бобруйскагромаш, а также различного навесного оборудования.</p><p>Офисы продаж есть везде, где есть филиалы Авито. Низкие цены за счёт больших объёмов. Консультируем по любому навесному и не бросаем после продажи.</p><p><a href="https://www.avito.ru/brands/tdav" target="_blank" rel="noopener" style="color:#17609e;font-weight:700">Отзывы на Авито</a>: за каждым реальный опыт покупателей.</p><p class="note">Страница-заглушка, текст пример.</p>')}
function contacts(){return simple('Контакты','<p>Телефон: <a href="'+PH+'">'+TEL+'</a></p><p>Почта: '+MAIL+'</p><p>Адрес: '+ADDR+'</p><p>Офисы продаж в других городах: список даст клиент (пример).</p><p>Поддержка: 24/7.</p><p><a href="https://www.avito.ru/brands/tdav" target="_blank" rel="noopener" style="color:#17609e;font-weight:700">Отзывы о нас на Авито</a></p><p class="note">Страница-заглушка, текст пример.</p><a class="btn" href="#/request">Написать заявку</a>')}
function thanks(){return '<div class="wrap"><div class="thx">'+ic('circle-check')+'<h1 style="margin:10px 0">Спасибо, заявка принята</h1><p>Это прототип: заявка никуда не отправлена. В боевом сайте она придёт на почту менеджеру.</p><p style="margin-top:14px"><a class="btn" href="#/">На главную</a></p></div></div>'}
function route(keep){
 var h=location.hash.replace(/^#/,'')||'/',qs={},ix=h.indexOf('?');if(ix>=0){h.slice(ix+1).split('&').forEach(function(x){var a=x.split('=');qs[a[0]]=decodeURIComponent(a[1]||'')});h=h.slice(0,ix)}
 var body,r='#'+h,pr=h.match(/^\/p\/(.+)$/),bm=h.match(/^\/brand\/(.+)$/);
 if(h==='/'||h==='')body=home();else if(h==='/catalog')body=catalog(qs);else if(pr)body=product(pr[1]);else if(bm)body=brandPage(bm[1]);else if(h==='/delivery')body=delivery();else if(h==='/about')body=about();else if(h==='/contacts')body=contacts();else if(h==='/request')body=request(qs);else if(h==='/thanks')body=thanks();else body=home();
 app.innerHTML=header(r)+'<main>'+body+'</main>'+footer()+tabbar(r,!!pr);document.body.classList.toggle('isp',!!pr);
 if(h==='/catalog')catBind();if(pr)prodBind(pr[1]);if(h==='/'||h==='')initSlider();bindLead();
 document.getElementById('hs').onsubmit=function(e){e.preventDefault();F.q=document.getElementById('hq').value;if(h==='/catalog')catUpd();else location.hash='#/catalog'};
 document.getElementById('hq').oninput=function(e){if(h==='/catalog'){F.q=e.target.value;catUpd()}};
 document.getElementById('hf').onclick=function(){if(h==='/catalog')sheet(true);else{openSheet=true;location.hash='#/catalog'}};
 if(window.lucide)lucide.createIcons();
 if(!keep)window.scrollTo(0,0);
}
window.addEventListener('hashchange',function(){route()});route();
})();
