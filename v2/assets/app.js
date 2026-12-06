(function(){
var D=window.DB,app=document.getElementById('app'),mroot=document.getElementById('modal-root');
var BR={},KD={},PR={};D.brands.forEach(function(b){BR[b.id]=b});D.kinds.forEach(function(k){KD[k.id]=k});D.products.forEach(function(p){PR[p.id]=p});
/* Контакты оставлены как в прототипе. Мессенджеры: ссылки построены по номеру телефона, нужны реальные аккаунты клиента. */
var TEL='8 (812) 317-00-71',PH='tel:+78123170071',MAIL='skskala.ru@yandex.ru',ADDR='Саратовская обл., Саратов, Вольский тракт, 5-й километр, территория Промышленная, 5';
var AVITO='https://www.avito.ru/brands/tdav',WA='https://wa.me/78123170071',TG='https://t.me/+78123170071';
var REQ=[['Наименование','ООО «ТД Агровикинг»'],['ИНН','6452153941'],['КПП','645201001'],['ОГРН','1246400005389']];
function ic(n,c){return '<i data-lucide="'+n+'" class="'+(c||'')+'"></i>'}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function $(s,r){return (r||document).querySelector(s)}function $$(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))}
var LOGO={uralets:'uralets.png',magnus:'magnus.jpg',wirax:'wirax.png',lisicki:'lisicki.png',bobruisk:'bobruisk-b.svg'};
function blogo(id,h){return '<img class="bl'+(id==='magnus'?' rd':'')+'" src="img/brands/'+LOGO[id]+'" alt="'+esc(BR[id].name)+'" style="height:'+h+'px" loading="lazy">'}
function money(n){return String(n).replace(/\B(?=(\d{3})+(?!\d))/g,'\u00a0')+'\u00a0₽'}
function pnum(s){return typeof s==='number'?s:null}
/* цена товара: число с сайта либо null */
function priceVal(p){if(p.mods){var a=p.mods.items.map(function(i){return i.num}).filter(function(x){return x});return a.length?Math.min.apply(null,a):null}return p.price||null}
function priceHtml(p){var v=priceVal(p);if(!v)return '<span class="pr rq">Цена по запросу</span>';var from=p.mods&&p.mods.items.some(function(i){return i.num&&i.num!==v});return '<span class="pr">'+(from?'<small>от </small>':'')+money(v)+'</span>'}
function imgTag(p,lazy){var cv=/^(gvv|kovsh|otval|pku|z069|freza|press-ur|prf145)\./.test(p.img||'');return '<img src="img/p/'+p.img+'" alt="'+esc(p.name)+'"'+(cv?' class="cv"':'')+(lazy?' loading="lazy"':'')+'>'}
function badges(p){var b='';if(p.hit)b+='<span class="bdg hit">Хит</span>';if(p.new)b+='<span class="bdg new">Новинка</span>';if(p.sale)b+='<span class="bdg sale">Акция</span>';return b?'<div class="bdgs">'+b+'</div>':''}
function plural(n,a){var m=n%10,c=n%100;return n+' '+(m===1&&c!==11?a[0]:(m>=2&&m<=4&&(c<12||c>14))?a[1]:a[2])}
function count(kind){return D.products.filter(function(p){return p.kind===kind}).length}
/* ---------- шапка, меню, подвал ---------- */
var NAV=[['#/','Главная'],['#/catalog','Каталог'],['#/delivery','Доставка и оплата'],['#/about','О компании'],['#/contacts','Контакты']];
var curQ='';
function header(r){
 return '<div class="demo">Прототип v2<span class="dk2">. Каталог из открытых данных заводов, тексты примерные</span></div>'+
 '<div class="tb"><div class="wrap"><span class="it">'+ic('map-pin')+'Саратов</span><a href="#/delivery">Доставка и оплата</a><a href="#/about">О компании</a><a href="'+AVITO+'" target="_blank" rel="noopener">Отзывы на Авито</a><span class="sp"></span><a class="it" href="mailto:'+MAIL+'">'+ic('mail')+MAIL+'</a></div></div>'+
 '<header class="top"><div class="wrap"><div class="hr"><a class="logo" href="#/"><img src="img/logo.png" alt="АгроВикинг"><span class="lt">АгроВикинг<small>торговый дом</small></span></a>'+
 '<form class="srch" id="hs" autocomplete="off"><div class="sbx"><input id="hq" type="search" placeholder="Поиск техники" value="'+esc(curQ)+'" enterkeyhint="search" aria-label="Поиск техники"><button class="go" type="submit" aria-label="Найти">'+ic('search')+'</button></div><div class="sg" id="sg"></div></form>'+
 '<button class="ib mf" id="hf" aria-label="Фильтры">'+ic('sliders-horizontal')+'</button>'+
 '<div class="hph"><a class="tel" href="'+PH+'">'+TEL+'</a><small>Поддержка 24/7</small></div><button class="btn o sm dk" data-lead="call">'+ic('phone-call')+'Заказать звонок</button></div></div></header>'+
 '<div class="mbar"><div class="wrap"><a class="cat" href="#/catalog">'+ic('menu')+'Каталог</a><nav>'+NAV.map(function(n){return '<a href="'+n[0]+'" class="'+(r===n[0]?'on':'')+'">'+n[1]+'</a>'}).join('')+'</nav><div class="cb"><button data-lead="call">'+ic('phone-call')+'Заказать звонок</button></div></div></div>';
}
function tabbar(r,hide){
 if(hide)return '';
 function t(h,i,l){return '<a href="'+h+'" class="'+(r===h?'on':'')+'">'+ic(i)+'<span>'+l+'</span></a>'}
 return '<nav class="tabs">'+t('#/','house','Главная')+t('#/catalog','layout-grid','Каталог')+'<button class="ac" data-lead="request">'+ic('send')+'<span>Заявка</span></button><a href="'+PH+'">'+ic('phone')+'<span>Позвонить</span></a>'+t('#/contacts','map-pin','Контакты')+'</nav>';
}
function footer(){
 return '<footer><div class="wrap"><div class="fcols"><div><a class="logo" href="#/"><img src="img/logo.png" alt="" ><span class="lt">АгроВикинг<small>торговый дом</small></span></a><p class="about-f">Новая сельхозтехника и навесное оборудование. Дилер и дистрибьютор заводов.</p><div class="msg"><a href="'+TG+'" target="_blank" rel="noopener">'+ic('send')+'Telegram</a><a href="'+WA+'" target="_blank" rel="noopener">'+ic('message-circle')+'WhatsApp</a></div></div>'+
 '<div><h4>Каталог</h4><ul>'+D.kinds.slice(0,7).map(function(k){return '<li><a href="#/catalog?k='+k.id+'">'+esc(k.name)+'</a></li>'}).join('')+'<li><a href="#/catalog">Весь каталог</a></li></ul></div>'+
 '<div><h4>Покупателям</h4><ul><li><a href="#/delivery">Доставка и оплата</a></li><li><a href="#/about">О компании</a></li><li><a href="#/contacts">Контакты</a></li><li><a href="#/docs">Реквизиты и документы</a></li><li><a href="'+AVITO+'" target="_blank" rel="noopener">Отзывы на Авито</a></li><li><a href="../anketa/">Анкета для клиента</a></li></ul><h4 style="margin-top:16px">Заводы</h4><ul>'+D.brands.map(function(b){return '<li><a href="#/brand/'+b.id+'">'+b.name+'</a></li>'}).join('')+'</ul></div>'+
 '<div class="fct"><h4>Контакты</h4><ul><li>'+ic('phone')+'<div><a class="tel" href="'+PH+'">'+TEL+'</a><br>Поддержка 24/7</div></li><li>'+ic('mail')+'<a href="mailto:'+MAIL+'">'+MAIL+'</a></li><li>'+ic('map-pin')+'<span>'+ADDR+'</span></li><li>'+ic('store')+'<span>Офисы продаж везде, где есть филиалы Авито</span></li></ul><button class="btn o sm" style="margin-top:6px;background:transparent;color:#fff;border-color:rgba(255,255,255,.45)" data-lead="call">Заказать звонок</button></div></div>'+
 '<div class="fbt"><span>© ТД АгроВикинг</span><span>'+esc(REQ[0][1])+', ИНН '+REQ[1][1]+', ОГРН '+REQ[3][1]+'</span><span class="sp"></span><a href="#/docs">Политика обработки персональных данных</a></div></div></footer>';
}
/* ---------- слайдер баннеров ---------- */
var SL=[['slide-1-agroviking.webp','banner-1-agroviking.webp','ТД АгроВикинг'],['slide-3-magnus.webp','banner-2-magnus.webp','Официальный дилер Magnus'],['slide-2-dealers.webp','banner-3-dealers.webp','Уралец, Wirax, Lisicki, Бобруйскагромаш']];
var slide=0,timer=null;
function slider(){
 return '<div class="sl" id="sl" aria-roledescription="carousel"><div class="vp"><div class="st">'+SL.map(function(x,i){return '<div class="sd"><picture><source media="(min-width:1024px)" srcset="img/s/'+x[1]+'" width="1280" height="471"><img src="img/s/'+x[0]+'" width="1000" height="676" alt="'+x[2]+'"'+(i?' loading="lazy"':'')+'></picture></div>'}).join('')+'</div><button class="ar l" aria-label="Назад">'+ic('chevron-left')+'</button><button class="ar n" aria-label="Вперёд">'+ic('chevron-right')+'</button></div><div class="dots">'+SL.map(function(x,i){return '<button class="'+(i?'':'on')+'" aria-label="Слайд '+(i+1)+'"></button>'}).join('')+'</div></div>';
}
function initSlider(){
 var el=$('#sl');if(!el)return;var st=$('.st',el),dt=$$('.dots button',el),n=SL.length,hold=false;slide=0;
 function go(i){slide=(i+n)%n;st.style.transform='translateX(-'+slide*100+'%)';dt.forEach(function(b,k){b.classList.toggle('on',k===slide)})}
 $('.l',el).onclick=function(){go(slide-1)};$('.n',el).onclick=function(){go(slide+1)};dt.forEach(function(b,k){b.onclick=function(){go(k)}});
 el.onmouseenter=function(){hold=true};el.onmouseleave=function(){hold=false};el.onfocusin=function(){hold=true};el.onfocusout=function(){hold=false};
 var x0=null;el.addEventListener('touchstart',function(e){x0=e.touches[0].clientX;hold=true},{passive:true});
 el.addEventListener('touchend',function(e){if(x0!==null){var d=e.changedTouches[0].clientX-x0;if(Math.abs(d)>40)go(slide+(d<0?1:-1))}x0=null;hold=false},{passive:true});
 clearInterval(timer);timer=setInterval(function(){if(!$('#sl')){clearInterval(timer);return}if(!hold&&!document.hidden)go(slide+1)},5500);
}
/* ---------- карточки ---------- */
function card(p){
 var im=p.img?imgTag(p,true):'<div class="ph">'+ki(p.kind)+'<span>Фото добавит клиент</span></div>';
 return '<article class="pc"><a class="im" href="#/p/'+p.id+'">'+badges(p)+im+'</a><div class="bb"><span class="bn">'+blogo(p.brand,14)+BR[p.brand].name+'</span><h3><a href="#/p/'+p.id+'">'+esc(p.name)+'</a></h3>'+(p.mods?'<span class="m">'+plural(p.mods.items.length,['вариант','варианта','вариантов'])+': '+esc(p.mods.label.toLowerCase())+'</span>':'')+priceHtml(p)+'<button class="btn o" data-lead="price" data-p="'+p.id+'">Узнать цену</button></div></article>';
}
/* ---------- главная ---------- */
var ADV=[['truck','Без предоплаты','Магазин на диване: водитель привезёт во двор, вы осмотрите. Устроит - оплата водителю.'],['shield-check','Гарантия 1 год','Официальная гарантия на всю продукцию. Техника новая, с заводскими паспортами.'],['headset','На связи 24/7','Весь гарантийный срок и после него. Консультируем по любому навесному.'],['wrench','Сервис и запчасти','Поможем с сервисным центром, запчастями, ремонтом. Запишем видеоинструкцию по ремонту или монтажу.'],['banknote','Любая оплата','Наличные, безнал, кредит, лизинг.'],['badge-percent','Низкие цены','За счёт больших объёмов закупки.'],['map-pin','Офисы продаж','Везде, где есть филиалы Авито (список - пример).'],['handshake','Остаёмся после продажи','Ваша проблема = наша ответственность.'],['search-check','Подбор под задачи','Без навязывания сомнительных условий и ненужного оборудования.']];
function bento(){
 function pic(id,cv){var p=PR[id];return '<div class="pic"><img src="img/p/'+p.img+'" alt=""'+(cv?' class="cv"':'')+'></div>'}
 function t(cls,href,kind,title,sub,img,cv){return '<a class="bt '+cls+'" href="'+href+'">'+pic(img,cv)+'<div class="cap">'+ki(kind)+'<b>'+title+'</b>'+(sub?'<em>'+sub+'</em>':'')+'</div></a>'}
 return '<div class="bento">'+
  t('big','#/catalog?k=loader','loader','Погрузчики',count('loader'),'u24')+
  t('t2','#/catalog?k=blade','blade','Отвалы',count('blade'),'u32')+
  t('t3','#/catalog?k=bucket','bucket','Ковши на спецтехнику','','kovsh-jaw',1)+
  t('','#/catalog?k=mower','mower','Косилки',count('mower'),'u05')+
  t('','#/p/gvv-6m','rake','Грабли ГВВ-6М','','gvv-6m',1)+
  '<a class="bt more" href="#/catalog">'+ki('all')+'<div><b>Смотреть все</b><br><span>'+plural(D.products.length,['позиция','позиции','позиций'])+'</span></div><span class="ar">'+ic('arrow-right')+'</span></a></div>';
}
var tabSel='hit';
function homeTabs(){
 var T=[['hit','Хиты',D.products.filter(function(p){return p.hit})],['new','Новинки',D.products.filter(function(p){return p.new})],['sale','Акции',D.products.filter(function(p){return p.sale})]].filter(function(t){return t[2].length});
 if(!T.some(function(t){return t[0]===tabSel}))tabSel=T[0][0];
 var cur=T.filter(function(t){return t[0]===tabSel})[0];
 return '<div class="sh"><h2>Популярная техника</h2><div class="tabs2" id="ht">'+T.map(function(t){return '<button data-t="'+t[0]+'" class="'+(t[0]===tabSel?'on':'')+'">'+t[1]+'</button>'}).join('')+'</div><a class="lk" href="#/catalog">Весь каталог '+ic('arrow-right')+'</a></div><div class="cards" id="hc">'+cur[2].slice(0,8).map(card).join('')+'</div>';
}
function home(){
 return '<div class="wrap"><div class="hm"><nav class="lm" aria-label="Каталог"><div class="lmi"><div class="lml">'+D.kinds.map(function(k){return '<a href="#/catalog?k='+k.id+'">'+ki(k.id)+'<span>'+esc(k.name)+'</span><em>'+count(k.id)+'</em></a>'}).join('')+'<a class="all" href="#/catalog"><span>Смотреть весь каталог</span>'+ic('arrow-right')+'</a></div><div class="lmc"><b>На связи 24/7</b><a class="tel" href="'+PH+'">'+TEL+'</a><button class="btn o sm" data-lead="call">Заказать звонок</button><div class="msg"><a href="'+TG+'" target="_blank" rel="noopener">'+ic('send')+'Telegram</a><a href="'+WA+'" target="_blank" rel="noopener">'+ic('message-circle')+'WhatsApp</a></div></div></div></nav><div class="mn"><div class="hero">'+bento()+slider()+'</div>'+
 '<div class="adv4">'+ADV.slice(0,4).map(function(a){return '<div class="a">'+ic(a[0])+'<div><b>'+a[1]+'</b><span>'+a[2]+'</span></div></div>'}).join('')+'</div>'+
 '<section class="sec" id="hp">'+homeTabs()+'</section>'+
 '<section class="sec"><div class="sh"><h2>Официальный дилер и дистрибьютор заводов</h2></div><div class="brs">'+D.brands.map(function(b){return '<a class="br" href="#/brand/'+b.id+'"><div class="lg">'+blogo(b.id,44)+'</div><b>'+b.name+'</b><span>'+b.lab+'</span></a>'}).join('')+'</div></section>'+
 '<section class="sec"><div class="about"><div><h2>Мы остаёмся с вами после продажи</h2><p class="sub">Новая сельхозтехника и навесное оборудование напрямую от заводов</p><p>ТД АгроВикинг продаёт новую сельскохозяйственную технику и навесное оборудование фермерам, владельцам ЛПХ и коммунальным службам.</p><p>Официальный дилер заводов Magnus и Уралец. Официальный дистрибьютор заводов Wirax, Lisicki и Бобруйскагромаш, а также различного навесного оборудования.</p><p><a class="btn o sm" href="#/about">Подробнее о компании</a></p></div><div class="cl">'+ADV.slice(4).map(function(a){return '<div class="c">'+ic(a[0])+'<div><b>'+a[1]+'</b><span>'+a[2]+'</span></div></div>'}).join('')+'</div></div></section>'+
 '<div class="cta"><div><h2>Подберём технику под ваши задачи</h2><p>Оставьте заявку, менеджер перезвонит и подберёт навесное под ваш трактор</p></div><button class="btn" data-lead="request">Оставить заявку</button></div></div></div></div>';
}
/* ---------- каталог и фильтр ---------- */
var F={b:[],k:[],c:[],q:'',s:''};
function passes(p,skip){
 if(skip!=='b'&&F.b.length&&F.b.indexOf(p.brand)<0)return false;
 if(skip!=='k'&&F.k.length&&F.k.indexOf(p.kind)<0)return false;
 if(skip!=='c'&&F.c.length&&!F.c.some(function(c){return p.carriers.indexOf(c)>=0}))return false;
 if(F.q&&(p.name+' '+BR[p.brand].name+' '+KD[p.kind].name).toLowerCase().indexOf(F.q.toLowerCase())<0)return false;
 return true;
}
function readQs(qs){F={b:qs.b?qs.b.split(','):[],k:qs.k?qs.k.split(','):[],c:qs.c?qs.c.split(','):[],q:qs.q||'',s:qs.s||''};curQ=F.q}
function writeQs(){var a=[];['b','k','c'].forEach(function(f){if(F[f].length)a.push(f+'='+encodeURIComponent(F[f].join(',')))});if(F.q)a.push('q='+encodeURIComponent(F.q));if(F.s)a.push('s='+F.s);try{history.replaceState(null,'','#/catalog'+(a.length?'?'+a.join('&'):''))}catch(e){}}
function fgroup(f,title,opts){return '<div class="fg"><h4>'+title+'</h4><div id="g-'+f+'">'+opts.map(function(o){return '<label class="fo" data-v="'+esc(o[0])+'"><input type="checkbox" data-f="'+f+'" value="'+esc(o[0])+'"><span>'+esc(o[1])+'</span><em></em></label>'}).join('')+'</div></div>'}
function catalog(){
 return '<div class="wrap"><div class="crumb"><a href="#/">Главная</a> / Каталог</div><h1 class="pt">Каталог техники</h1><div class="chs" id="kc"></div><div class="cat"><div class="ov" id="ov"></div><aside id="sh"><div class="sh-h"><h2>Фильтр</h2><button class="ib" id="sx" aria-label="Закрыть">'+ic('x')+'</button></div>'+
 fgroup('b','Производитель',D.brands.map(function(b){return [b.id,b.name]}))+fgroup('k','Вид техники',D.kinds.map(function(k){return [k.id,k.name]}))+fgroup('c','Носитель (трактор)',D.carriers.map(function(c){return [c,c]}))+
 '<div class="sh-f"><button class="btn o" id="rs">Сбросить</button><button class="btn" id="ap">Показать</button></div></aside><div><div class="tbar"><span class="cnt" id="cnt"></span><button class="btn o sm" id="ft">'+ic('sliders-horizontal')+'Фильтр<span id="fb"></span></button><select id="so" aria-label="Сортировка"><option value="">По умолчанию</option><option value="pa">Сначала дешевле</option><option value="pd">Сначала дороже</option><option value="n">По названию</option></select></div><div class="act" id="act"></div><div class="cards c3" id="lst"></div></div></div></div>';
}
function sortList(l){
 var s=F.s;if(!s)return l;l=l.slice();
 if(s==='n')l.sort(function(a,b){return a.name.localeCompare(b.name,'ru')});
 else l.sort(function(a,b){var x=priceVal(a),y=priceVal(b);if(x==null&&y==null)return 0;if(x==null)return 1;if(y==null)return -1;return s==='pa'?x-y:y-x});
 return l;
}
function catUpd(){
 var l=sortList(D.products.filter(function(p){return passes(p)}));
 $('#cnt').textContent='Найдено: '+l.length;$('#ap').textContent='Показать '+plural(l.length,['товар','товара','товаров']);$('#so').value=F.s;
 $('#lst').innerHTML=l.length?l.map(card).join(''):'<div class="empty" style="grid-column:1/-1">Ничего не найдено. Сбросьте часть фильтров или оставьте заявку, подберём вручную.<br><button class="btn" data-lead="request">Оставить заявку</button></div>';
 var cnts={b:{},k:{},c:{}};
 D.products.forEach(function(p){
  if(passes(p,'b'))cnts.b[p.brand]=(cnts.b[p.brand]||0)+1;
  if(passes(p,'k'))cnts.k[p.kind]=(cnts.k[p.kind]||0)+1;
  if(passes(p,'c'))p.carriers.forEach(function(c){cnts.c[c]=(cnts.c[c]||0)+1});
 });
 $$('.fo').forEach(function(o){var i=$('input',o),f=i.dataset.f,v=i.value,n=cnts[f][v]||0;i.checked=F[f].indexOf(v)>=0;$('em',o).textContent=n;o.classList.toggle('z',!n&&!i.checked)});
 var n=F.b.length+F.k.length+F.c.length;$('#fb').innerHTML=n?' <b>'+n+'</b>':'';
 var a=[];F.b.forEach(function(x){a.push(['b',x,BR[x]?BR[x].name:x])});F.k.forEach(function(x){a.push(['k',x,KD[x]?KD[x].name:x])});F.c.forEach(function(x){a.push(['c',x,x])});if(F.q)a.push(['q','','Поиск: '+F.q]);
 $('#act').innerHTML=a.map(function(x){return '<button data-k="'+x[0]+'" data-v="'+esc(x[1])+'">'+esc(x[2])+ic('x')+'</button>'}).join('');
 $$('#act button').forEach(function(b){b.onclick=function(){var k=b.dataset.k;if(k==='q'){F.q='';curQ='';$('#hq').value=''}else F[k].splice(F[k].indexOf(b.dataset.v),1);catUpd()}});
 $('#kc').innerHTML='<button data-k="" class="'+(F.k.length?'':'on')+'">Все</button>'+D.kinds.map(function(k){return '<button data-k="'+k.id+'" class="'+(F.k.length===1&&F.k[0]===k.id?'on':'')+'">'+ki(k.id)+esc(k.name.replace(/ \(.*\)/,''))+'</button>'}).join('');
 $$('#kc button').forEach(function(b){b.onclick=function(){F.k=b.dataset.k?[b.dataset.k]:[];catUpd()}});
 writeQs();if(window.lucide)lucide.createIcons();
}
var openSheet=false;
function sheet(on){$('#sh').classList.toggle('show',on);$('#ov').classList.toggle('show',on);document.body.classList.toggle('lock',on)}
function catBind(){
 $$('.fo input').forEach(function(i){i.onchange=function(){var f=i.dataset.f,k=F[f].indexOf(i.value);if(i.checked&&k<0)F[f].push(i.value);if(!i.checked&&k>=0)F[f].splice(k,1);catUpd()}});
 $('#rs').onclick=function(){F={b:[],k:[],c:[],q:'',s:F.s};curQ='';$('#hq').value='';catUpd()};
 $('#so').onchange=function(e){F.s=e.target.value;catUpd()};
 $('#ft').onclick=function(){sheet(true)};$('#sx').onclick=function(){sheet(false)};$('#ov').onclick=function(){sheet(false)};$('#ap').onclick=function(){sheet(false)};
 catUpd();if(openSheet){openSheet=false;sheet(true)}
}
/* ---------- страницы завода и товара ---------- */
function brandPage(id){
 var b=BR[id];if(!b)return notFound();var l=D.products.filter(function(p){return p.brand===id});
 return '<div class="wrap"><div class="crumb"><a href="#/">Главная</a> / Заводы / '+b.name+'</div><div class="pd" style="grid-template-columns:auto 1fr;align-items:center"><div>'+blogo(id,64)+'</div><div><span class="chip">'+ic('badge-check')+b.lab+'</span><h1 class="pt" style="margin:8px 0 6px">'+b.name+'</h1><p>'+b.note+'</p></div></div><div class="sh" style="margin-top:22px"><h2>Техника</h2><a class="lk" href="#/catalog?b='+id+'">Открыть в каталоге '+ic('arrow-right')+'</a></div><div class="cards">'+l.map(card).join('')+'</div></div>';
}
function notFound(){return '<div class="wrap"><div class="empty" style="margin-top:20px">Страница не найдена<br><a class="btn" href="#/catalog">В каталог</a></div></div>'}
function product(id){
 var p=PR[id];if(!p)return notFound();
 var comp=(p.compat||[]).map(function(i){return PR[i]}).filter(Boolean);
 var imgs=p.imgs&&p.imgs.length?p.imgs:[];
 return '<div class="wrap"><div class="crumb"><a href="#/">Главная</a> / <a href="#/catalog">Каталог</a> / <a href="#/catalog?k='+p.kind+'">'+esc(KD[p.kind].name)+'</a></div><div class="pd"><div class="gal"><div class="mn" id="mn">'+badges(p)+'</div>'+(imgs.length>1?'<div class="th" id="th">'+imgs.map(function(f,i){return '<button class="'+(i?'':'on')+'" data-i="'+i+'" aria-label="Фото '+(i+1)+'"><img src="img/p/'+f+'" alt="" loading="lazy"></button>'}).join('')+'</div>':'')+'<div class="note" style="margin-top:8px">'+(p.src?'Фото и характеристики: уралец.рф':p.img?'Фото: фрагмент баннера клиента, временно':'Фото добавит клиент')+'</div></div>'+
 '<div class="pi"><a class="chip" href="#/brand/'+p.brand+'">'+blogo(p.brand,20)+BR[p.brand].lab+' '+BR[p.brand].name+'</a><h1>'+esc(p.name)+'</h1>'+(p.short?'<p class="sh1">'+esc(p.short)+'</p>':'')+(p.mods?'<h3 style="margin-top:12px;font-size:14px">'+esc(p.mods.label)+'</h3><div class="mods" id="mods">'+p.mods.items.map(function(x,i){return '<button class="'+(i?'':'on')+'" data-i="'+i+'">'+esc(x.n)+'</button>'}).join('')+'</div>':'')+'<div class="price" id="pp"></div><div class="pbtn"><button class="btn r" id="rq" data-lead="price" data-p="'+p.id+'">'+ic('send')+'Узнать цену</button><button class="btn o" data-lead="call">'+ic('phone-call')+'Заказать звонок</button></div><div class="note" style="margin-top:10px">Наличие не показываем. Оформление только по заявке, онлайн-оплаты нет.</div></div></div>'+
 '<div class="pbar"><button class="btn r" id="rq2" data-lead="price" data-p="'+p.id+'">'+ic('send')+'Узнать цену</button><a class="btn o" href="'+PH+'">'+ic('phone')+'Позвонить</a></div>'+
 '<div class="pcols"><div class="box"><h2>Характеристики</h2>'+(p.specs&&p.specs.length||(p.mods&&p.mods.items.some(function(i){return i.spec}))?'<table class="sp" id="sp"></table>':'<p class="note">Характеристики даст клиент или завод.</p>')+'</div><div class="box"><h2>Описание</h2>'+(p.desc||[]).map(function(d){return '<p>'+esc(d)+'</p>'}).join('')+(p.notes||[]).map(function(d){return '<p class="note">'+esc(d)+'</p>'}).join('')+'<p>Подходит к: '+p.carriers.map(esc).join(', ')+'.</p>'+(p.src?'<p class="note"><a href="'+p.src+'" target="_blank" rel="noopener" style="color:var(--b)">Страница товара на сайте завода</a></p>':'')+'</div></div>'+
 (comp.length?'<section class="sec"><div class="sh"><h2>С этим берут</h2></div><div class="cards">'+comp.map(card).join('')+'</div></section>':'')+'</div>';
}
function prodBind(id){
 var p=PR[id];if(!p)return;var cur=0,gi=0,imgs=p.imgs||[];
 function show(){
  var it=p.mods?p.mods.items[cur]:null,pv=it?it.num:p.price;
  $('#pp').innerHTML=pv?money(pv):'Цена по запросу';$('#pp').classList.toggle('rq',!pv);
  var sp=$('#sp');if(sp){var rows=(p.specs||[]).slice();if(it&&it.spec)Object.keys(it.spec).forEach(function(k){rows.push([k,it.spec[k]])});if(it)rows.push([p.mods.label,it.n]);
   sp.innerHTML=rows.map(function(r){return '<tr><td>'+esc(r[0])+'</td><td>'+esc(r[1])+'</td></tr>'}).join('')}
  $$('#rq,#rq2').forEach(function(b){b.dataset.m=cur});
 }
 function gal(){
  var mn=$('#mn');var im=mn.querySelector('img,.ph');if(im)im.remove();
  mn.insertAdjacentHTML('beforeend',imgs.length?'<img src="img/p/'+imgs[gi]+'" alt="'+esc(p.name)+'"'+(/^(gvv|kovsh|otval|pku|z069|freza|press-ur|prf145)\./.test(imgs[gi])?' class="cv"':'')+'>':'<div class="ph">'+ki(p.kind)+'<span>Фото добавит клиент</span></div>');
  $$('#th button').forEach(function(b,k){b.classList.toggle('on',k===gi)});
 }
 $$('#th button').forEach(function(b){b.onclick=function(){gi=+b.dataset.i;gal()}});
 $$('#mods button').forEach(function(b){b.onclick=function(){cur=+b.dataset.i;$$('#mods button').forEach(function(x){x.classList.toggle('on',x===b)});show()}});
 show();gal();
}
/* ---------- простые страницы ---------- */
function simple(t,body,crumb){return '<div class="wrap"><div class="crumb"><a href="#/">Главная</a> / '+t+'</div><h1 class="pt">'+t+'</h1>'+body+'</div>'}
function delivery(){return simple('Доставка и оплата','<div class="txt"><h2>Магазин на диване</h2><p>Без предоплаты. Водитель привезёт технику во двор, вы осмотрите её. Устроит - оплата водителю на месте. Не устроит - машина уезжает без обязательств.</p><p>Услуга действует во всех регионах, где мы размещены на Авито (список регионов - пример, даст клиент).</p><h2>Оплата</h2><p>Наличные, безналичный расчёт, кредит, лизинг.</p><h2>Гарантия</h2><p>Официальная гарантия 1 год на всю продукцию. Документы и заводской паспорт у водителя.</p><h2>После продажи</h2><p>На связи 24/7 весь гарантийный срок и после него. Поможем с сервисным центром, запчастями и ремонтом, запишем видеоинструкцию по ремонту или монтажу.</p><button class="btn r" data-lead="request">Оставить заявку</button><p class="note" style="margin-top:12px">Текст-заглушка</p></div>')}
function about(){return simple('О компании','<div class="txt"><p>ТД АгроВикинг продаёт новую сельскохозяйственную технику и навесное оборудование фермерам, владельцам ЛПХ и коммунальным службам.</p><p>Официальный дилер заводов Magnus и Уралец. Официальный дистрибьютор заводов Wirax, Lisicki и Бобруйскагромаш, а также различного навесного оборудования.</p><p>Офисы продаж есть везде, где есть филиалы Авито. Низкие цены за счёт больших объёмов. Консультируем по любому навесному и не бросаем после продажи.</p><p><a href="'+AVITO+'" target="_blank" rel="noopener">Отзывы на Авито</a>: за каждым реальный опыт покупателей.</p><p class="note">Страница-заглушка, текст пример.</p></div>')}
function contacts(){return simple('Контакты','<div class="cgrid"><div class="cg">'+ic('phone')+'<div><b>Телефон</b><span><a href="'+PH+'">'+TEL+'</a></span></div></div><div class="cg">'+ic('mail')+'<div><b>Почта</b><span>'+MAIL+'</span></div></div><div class="cg">'+ic('headset')+'<div><b>Поддержка</b><span>24/7</span></div></div></div><div class="txt"><p>Адрес: '+ADDR+'</p><p>Офисы продаж в других городах: список даст клиент (пример).</p><p><a href="'+AVITO+'" target="_blank" rel="noopener">Отзывы о нас на Авито</a></p><button class="btn" data-lead="request">Написать заявку</button><p class="note" style="margin-top:12px">Страница-заглушка, текст пример.</p></div>')}
function docs(){return simple('Реквизиты и документы','<div class="txt"><h2>Реквизиты</h2><table class="reqt">'+REQ.map(function(r){return '<tr><td>'+r[0]+'</td><td>'+r[1]+'</td></tr>'}).join('')+'</table><h2>Документы</h2><ul class="docl">'+['Политика обработки персональных данных','Согласие на обработку персональных данных','Гарантийные обязательства'].map(function(d){return '<li>'+ic('file-text')+d+'<em>текст добавит клиент</em></li>'}).join('')+'</ul></div>')}
/* ---------- заявка во всплывающем окне ---------- */
var lastFocus=null;
function fmtPhone(v){var d=v.replace(/\D/g,'');if(d[0]==='8')d='7'+d.slice(1);if(d&&d[0]!=='7')d='7'+d;d=d.slice(0,11);var o='+7';if(d.length>1)o+=' ('+d.slice(1,4);if(d.length>=4)o+=') '+d.slice(4,7);if(d.length>=7)o+='-'+d.slice(7,9);if(d.length>=9)o+='-'+d.slice(9,11);return d.length?o:''}
function openLead(type,pid,mi){
 var p=pid&&PR[pid]?PR[pid]:null,ctx='';
 if(p){ctx=p.name;if(p.mods&&p.mods.items[+mi||0])ctx+=' ('+p.mods.items[+mi||0].n+')'}
 var title=type==='call'?'Заказать звонок':type==='price'?'Узнать цену':'Оставить заявку';
 var lead=type==='call'?'Оставьте номер, мы перезвоним в рабочее время.':type==='price'?'Менеджер назовёт цену и наличие и подберёт комплектацию.':'Расскажите, что нужно, и мы подберём технику под ваш трактор.';
 lastFocus=document.activeElement;
 mroot.innerHTML='<div class="mo" id="mo"><div class="md" role="dialog" aria-modal="true" aria-label="'+title+'"><button class="ib x" id="mx" aria-label="Закрыть">'+ic('x')+'</button><div id="mb"><h2>'+title+'</h2><p class="lead">'+lead+'</p>'+(ctx?'<div class="ctx">'+esc(ctx)+'</div>':'')+
  '<form class="form" id="lead" novalidate><label>Имя<input class="inp" name="n" required autocomplete="name"></label><label>Телефон<input class="inp" name="t" required inputmode="tel" autocomplete="tel" placeholder="+7 (___) ___-__-__"><span class="err" id="e-t"></span></label>'+
  (type==='call'?'':'<label>'+(p?'Комментарий':'Что нужно')+'<textarea class="inp" name="c" placeholder="'+(p?'Трактор, регион':'Трактор, задача, регион')+'"></textarea></label>')+
  '<label class="ck"><input type="checkbox" name="ok"><span>Согласен на обработку персональных данных. <a href="#/docs" id="ld">Подробнее</a></span></label><span class="err" id="e-c"></span><button class="btn r w" type="submit">'+ic('send')+(type==='call'?'Жду звонка':'Отправить заявку')+'</button><div class="note">Прототип: заявка никуда не уходит.</div></form></div></div></div>';
 document.body.classList.add('lock');if(window.lucide)lucide.createIcons();
 var f=$('#lead'),t=f.t;setTimeout(function(){f.n.focus()},50);
 t.oninput=function(){var s=fmtPhone(t.value);t.value=s;t.classList.remove('bad');$('#e-t').textContent=''};
 f.onsubmit=function(e){e.preventDefault();var bad=false;
  if(t.value.replace(/\D/g,'').length<11){t.classList.add('bad');$('#e-t').textContent='Введите номер полностью';bad=true}
  if(!f.ok.checked){$('#e-c').textContent='Нужно согласие на обработку данных';bad=true}else $('#e-c').textContent='';
  if(bad)return;
  $('#mb').innerHTML='<div class="thx">'+ic('circle-check')+'<h2>Спасибо, заявка принята</h2><p>Это прототип: заявка никуда не отправлена. В боевом сайте она придёт на почту менеджеру.</p><button class="btn" id="mc">Закрыть</button></div>';
  if(window.lucide)lucide.createIcons();$('#mc').onclick=closeLead};
 $('#mx').onclick=closeLead;$('#mo').onmousedown=function(e){if(e.target.id==='mo')closeLead()};$('#ld').onclick=closeLead;
}
function closeLead(){mroot.innerHTML='';document.body.classList.remove('lock');if($('#sh')&&$('#sh').classList.contains('show'))document.body.classList.add('lock');if(lastFocus&&lastFocus.focus)try{lastFocus.focus()}catch(e){}}
document.addEventListener('keydown',function(e){if(e.key==='Escape'){if(mroot.firstChild)closeLead();else if($('#sh')&&$('#sh').classList.contains('show'))sheet(false)}
 if(e.key==='Tab'&&mroot.firstChild){var els=$$('button,input,textarea,a[href]',mroot).filter(function(x){return !x.disabled});if(!els.length)return;var f=els[0],l=els[els.length-1];if(e.shiftKey&&document.activeElement===f){e.preventDefault();l.focus()}else if(!e.shiftKey&&document.activeElement===l){e.preventDefault();f.focus()}}});
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-lead]');if(b){e.preventDefault();openLead(b.dataset.lead,b.dataset.p,b.dataset.m)}});
/* ---------- роутер ---------- */
var TITLES={'/':'Главная','/catalog':'Каталог','/delivery':'Доставка и оплата','/about':'О компании','/contacts':'Контакты','/docs':'Реквизиты и документы'};
function suggest(){
 var q=$('#hq').value.trim().toLowerCase(),sg=$('#sg');
 if(q.length<2){sg.classList.remove('on');return}
 var l=D.products.filter(function(p){return (p.name+' '+BR[p.brand].name).toLowerCase().indexOf(q)>=0});
 sg.innerHTML=l.length?l.slice(0,6).map(function(p){return '<a href="#/p/'+p.id+'">'+(p.img?'<img src="img/p/'+p.img+'" alt="">':'')+'<span>'+esc(p.name)+'</span><i>'+BR[p.brand].name+'</i></a>'}).join('')+(l.length>6?'<a class="all" href="#/catalog?q='+encodeURIComponent(q)+'">Все результаты: '+l.length+'</a>':''):'<a class="all" style="color:var(--mu);font-weight:400">Ничего не найдено</a>';
 sg.classList.add('on');
}
function route(keep){
 var h=location.hash.replace(/^#/,'')||'/',qs={},ix=h.indexOf('?');if(ix>=0){h.slice(ix+1).split('&').forEach(function(x){var a=x.split('=');qs[a[0]]=decodeURIComponent(a[1]||'')});h=h.slice(0,ix)}
 var r='#'+h,pr=h.match(/^\/p\/(.+)$/),bm=h.match(/^\/brand\/(.+)$/),body;
 if(mroot.firstChild)closeLead();
 if(h==='/catalog')readQs(qs);else if(h!=='/catalog'&&!keep&&!qs.q)curQ='';
 if(h==='/'||h==='')body=home();else if(h==='/catalog')body=catalog();else if(pr)body=product(pr[1]);else if(bm)body=brandPage(bm[1]);else if(h==='/delivery')body=delivery();else if(h==='/about')body=about();else if(h==='/contacts')body=contacts();else if(h==='/docs')body=docs();else if(h==='/request'){location.replace('#/');setTimeout(function(){openLead('request')},50);return}else body=home();
 app.innerHTML=header(r)+'<main>'+body+'</main>'+footer()+tabbar(r,!!pr);document.body.classList.toggle('isp',!!pr);document.body.classList.remove('lock');
 document.title=(pr&&PR[pr[1]]?PR[pr[1]].name:bm&&BR[bm[1]]?BR[bm[1]].name:TITLES[h]||'Главная')+' | ТД АгроВикинг (v2, прототип)';
 if(h==='/catalog')catBind();if(pr)prodBind(pr[1]);
 if(h==='/'||h===''){initSlider();rebindTabs()}
 var hs=$('#hs');
 hs.onsubmit=function(e){e.preventDefault();$('#sg').classList.remove('on');F.q=$('#hq').value.trim();curQ=F.q;if(h==='/catalog')catUpd();else location.hash='#/catalog'+(F.q?'?q='+encodeURIComponent(F.q):'')};
 $('#hq').oninput=function(e){if(h==='/catalog'){F.q=e.target.value.trim();curQ=F.q;catUpd()}else suggest()};
 $('#hq').onblur=function(){setTimeout(function(){var s=$('#sg');if(s)s.classList.remove('on')},200)};
 $('#hf').onclick=function(){if(h==='/catalog')sheet(true);else{openSheet=true;location.hash='#/catalog'}};
 if(window.lucide)lucide.createIcons();
 if(!keep)window.scrollTo(0,0);
}
function rebindTabs(){$$('#ht button').forEach(function(b){b.onclick=function(){tabSel=b.dataset.t;$('#hp').innerHTML=homeTabs();if(window.lucide)lucide.createIcons();rebindTabs()}})}
window.addEventListener('hashchange',function(){route()});route();
})();
