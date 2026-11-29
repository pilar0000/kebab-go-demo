/* KEBAB & GO · MVP Sprint 3. Aplicación independiente, 100 % simulada y sin APIs. */
'use strict';
const restaurants=[
 {id:'sultan',photo:'assets/local-sultan.jpg',name:'Sultán Kebab',subtitle:'El clásico de toda la vida',emoji:'🥙',rating:4.7,reviews:128,base:6.5,x:54,y:34,dist:{centro:.6,moncloa:2.4,retiro:3.4},menu:[{name:'Döner clásico',desc:'Pollo o ternera, verduras y salsa',price:6.5,emoji:'🥙'},{name:'Durum completo',desc:'Tortilla, carne y verduras frescas',price:7.25,emoji:'🌯'},{name:'Menú döner',desc:'Döner, patatas y refresco',price:9.5,emoji:'🍟'},{name:'Falafel veggie',desc:'Falafel, ensalada y salsa de yogur',price:6.0,emoji:'🧆'},{name:'Patatas especiadas',desc:'Patatas crujientes con especias',price:2.75,emoji:'🍟'},{name:'Refresco',desc:'Lata de 33 cl',price:1.75,emoji:'🥤'}]},
 {id:'anatolia',photo:'assets/local-anatolia.jpg',name:'Anatolia Express',subtitle:'Ideal para compartir',emoji:'🌯',rating:4.5,reviews:87,base:6.9,x:24,y:54,dist:{centro:2.1,moncloa:.7,retiro:4.6},menu:[{name:'Durum de pollo',desc:'Carne marinada y verduras',price:6.9,emoji:'🌯'},{name:'Kebab mixto',desc:'Pollo y ternera en pan pita',price:7.5,emoji:'🥙'},{name:'Menú completo',desc:'Durum, patatas y bebida',price:10.2,emoji:'🥤'},{name:'Plato kebab',desc:'Carne, ensalada y patatas',price:11,emoji:'🍽️'},{name:'Nuggets',desc:'Ración de seis unidades',price:3.9,emoji:'🍗'},{name:'Agua',desc:'Botella individual',price:1.5,emoji:'💧'}]},
 {id:'bosforo',photo:'assets/local-bosforo.jpg',name:'Bósforo Grill',subtitle:'Para los amantes del picante',emoji:'🔥',rating:4.8,reviews:209,base:7.2,x:81,y:72,dist:{centro:3.8,moncloa:4.9,retiro:.9},menu:[{name:'Döner premium',desc:'Carne especiada y salsa especial',price:7.2,emoji:'🥙'},{name:'Durum picante',desc:'Con salsa picante de la casa',price:7.8,emoji:'🌶️'},{name:'Menú premium',desc:'Durum, patatas y bebida',price:10.8,emoji:'🍟'},{name:'Plato mixto',desc:'Pollo y ternera con guarnición',price:11.5,emoji:'🍽️'},{name:'Aros de cebolla',desc:'Ración crujiente',price:3.5,emoji:'🧅'},{name:'Baklava',desc:'Postre tradicional de ejemplo',price:3.2,emoji:'🍯'}]},
 {id:'kapadokya',photo:'assets/local-kapadokya.jpg',name:'Kapadokya Bites',subtitle:'Rápido y económico',emoji:'⭐',rating:4.3,reviews:64,base:5.9,x:61,y:18,dist:{centro:1.2,moncloa:3.1,retiro:2.9},menu:[{name:'Mini döner',desc:'Versión compacta del clásico',price:5.9,emoji:'🥙'},{name:'Durum queso',desc:'Con queso fundido',price:6.8,emoji:'🧀'},{name:'Menú ahorro',desc:'Kebab, patatas y bebida',price:8.9,emoji:'💸'},{name:'Ración falafel',desc:'Falafel con salsa',price:5.5,emoji:'🧆'},{name:'Patatas deluxe',desc:'Patatas sazonadas',price:2.9,emoji:'🍟'},{name:'Ayran',desc:'Bebida de yogur',price:1.8,emoji:'🥛'}]},
 {id:'mezze',photo:'assets/local-mezze.jpg',name:'Mezze Corner',subtitle:'Con buenas valoraciones',emoji:'📸',rating:4.6,reviews:152,base:6.7,x:39,y:67,dist:{centro:2.8,moncloa:2.2,retiro:1.7},menu:[{name:'Kebab house',desc:'Pan pita y salsa casera',price:6.7,emoji:'🏠'},{name:'Durum veggie',desc:'Verduras y falafel',price:6.4,emoji:'🥬'},{name:'Menú mixto',desc:'Durum, bebida y patatas',price:9.9,emoji:'🥤'},{name:'Plato chicken',desc:'Pollo con ensalada',price:10.7,emoji:'🍗'},{name:'Hummus',desc:'Acompañamiento',price:3.1,emoji:'🫘'},{name:'Té turco',desc:'Vaso pequeño',price:1.6,emoji:'🍵'}]},
 {id:'pitanova',photo:'assets/local-pitanova.jpg',name:'Pita Nova',subtitle:'Abre hasta tarde',emoji:'🌙',rating:4.4,reviews:96,base:6.3,x:72,y:46,dist:{centro:1.9,moncloa:4.1,retiro:2.3},menu:[{name:'Pita kebab',desc:'Pita tostada y carne',price:6.3,emoji:'🥙'},{name:'Durum crispy',desc:'Con cebolla crujiente',price:7.1,emoji:'🌯'},{name:'Menú noche',desc:'Kebab, nuggets y bebida',price:9.7,emoji:'🌙'},{name:'Box patatas',desc:'Patatas con salsa',price:3.2,emoji:'🍟'},{name:'Chicken bites',desc:'Pollo en trozos',price:4.1,emoji:'🍗'},{name:'Cookie',desc:'Postre dulce',price:2.3,emoji:'🍪'}]}
];

const zones={centro:{x:46,y:48},moncloa:{x:15,y:36},retiro:{x:79,y:77}};
const providerFees=[{name:'En el local',description:'Recogida presencial',markup:0,delivery:0,service:0,icon:'🏪'},{name:'Glovo',description:'Tarifas simuladas',markup:.12,delivery:2.5,service:1.2,icon:'🛵'},{name:'Uber Eats',description:'Tarifas simuladas',markup:.09,delivery:2.95,service:.95,icon:'🚴'},{name:'Just Eat',description:'Tarifas simuladas',markup:.06,delivery:1.99,service:1.0,icon:'📦'}];
const state={zone:'centro',radius:3,sort:'near',selected:'sultan',carts:{sultan:{},anatolia:{},bosforo:{},kapadokya:{},mezze:{},pitanova:{}},compare:false,decision:null,search:'',zoom:1};
const $=id=>document.getElementById(id);
const money=x=>x.toLocaleString('es-ES',{style:'currency',currency:'EUR'});
const selected=()=>restaurants.find(r=>r.id===state.selected);
const filtered=()=>restaurants.filter(r=>r.dist[state.zone]<=state.radius && r.name.toLocaleLowerCase('es').includes(state.search.toLocaleLowerCase('es'))).sort((a,b)=>state.sort==='rating'?b.rating-a.rating:state.sort==='price'?a.base-b.base:a.dist[state.zone]-b.dist[state.zone]);
const basket=()=>state.carts[state.selected];
const quantity=()=>Object.values(basket()).reduce((a,b)=>a+b,0);
const subtotal=()=>selected().menu.reduce((sum,p,i)=>sum+p.price*(basket()[i]||0),0);
function renderExplore(){
 const visible=filtered();
 $('resultCount').textContent=`${visible.length} restaurante${visible.length===1?'':'s'} disponible${visible.length===1?'':'s'} · distancias de ejemplo`;
 const z=zones[state.zone]; $('userPin').style.left=`${z.x}%`; $('userPin').style.top=`${z.y}%`;
 $('pins').innerHTML=visible.map(r=>`<button class="pin ${state.selected===r.id?'selected':''}" style="left:${r.x}%;top:${r.y}%" data-select="${r.id}" aria-label="Elegir ${r.name}" aria-pressed="${state.selected===r.id}">${r.emoji} <span>${r.name.split(' ')[0]}</span></button>`).join('');
 $('restaurantList').innerHTML=visible.length ? visible.map(r=>`<button class="restCard ${r.id===state.selected?'selected':''}" data-select="${r.id}" aria-pressed="${r.id===state.selected}"><span class="photoWrap"><img class="restPhoto" src="${r.photo}" alt="Imagen ilustrativa para ${r.name}" loading="lazy"></span><span class="restText"><strong>${r.name}</strong><small>${r.subtitle}</small><small><span class="stars">★ ${r.rating.toFixed(1)}</span> · ${r.reviews} valoraciones de ejemplo</small><small>📍 ${r.dist[state.zone].toFixed(1).replace('.',',')} km · desde ${money(r.base)}</small></span><span class="restArrow">${state.selected===r.id?'✓':'→'}</span></button>`).join(''):'<div class="emptyState">No encontramos restaurantes para esta búsqueda.<br>Prueba otro nombre o amplía el radio.</div>';
 document.querySelectorAll('[data-select]').forEach(el=>el.addEventListener('click',()=>selectRestaurant(el.dataset.select)));
 renderMapZoom();
}
function renderMapZoom(){
 $('mapCanvas').style.transform=`scale(${state.zoom})`;
 $('zoomIn').disabled=state.zoom>=1.8;
 $('zoomOut').disabled=state.zoom<=1;
 $('zoomReset').disabled=state.zoom===1;
}
function changeZoom(delta){state.zoom=Math.min(1.8,Math.max(1,Math.round((state.zoom+delta)*10)/10));renderMapZoom()}
function selectRestaurant(id){state.selected=id;state.compare=false;state.decision=null;renderAll();$('pedido').scrollIntoView({behavior:'smooth',block:'start'});}
function renderMenu(){const r=selected();$('menuHeader').innerHTML=`<span class="kicker">RESTAURANTE SELECCIONADO</span><h3>${r.emoji} ${r.name}</h3><p>${r.subtitle} · ★ ${r.rating.toFixed(1)} (valoración simulada)</p>`;
 $(`menuItems`).innerHTML=r.menu.map((p,i)=>`<article class="menuItem"><span class="itemArt">${p.emoji}</span><div class="itemInfo"><h4>${p.name}</h4><strong>${money(p.price)}</strong></div><div class="qty"><button data-qty="-1" data-index="${i}" aria-label="Quitar ${p.name}" ${!(basket()[i]||0)?'disabled':''}>−</button><b>${basket()[i]||0}</b><button data-qty="1" data-index="${i}" aria-label="Añadir ${p.name}">+</button></div></article>`).join('');
 document.querySelectorAll('[data-qty]').forEach(btn=>btn.addEventListener('click',()=>changeQty(+btn.dataset.index,+btn.dataset.qty)));
}
function changeQty(index,delta){basket()[index]=Math.max(0,(basket()[index]||0)+delta);state.compare=false;state.decision=null;renderAll();}
function renderCart(){const r=selected();let lines=[];r.menu.forEach((p,i)=>{const n=basket()[i]||0;if(n)lines.push(`<div class="cartLine"><span>${n} × ${p.name}</span><span>${money(n*p.price)}</span></div>`) });
 $('topCount').textContent=quantity();$('cartContents').innerHTML=lines.length?`${lines.join('')}<div class="cartTotal"><span>Subtotal</span><span>${money(subtotal())}</span></div>`:'<div class="cartEmpty">Todavía no has añadido productos. ¡Elige tu kebab favorito!</div>';
 $('compareBtn').disabled=!quantity();
}
function getPrices(){const base=subtotal();return providerFees.map(p=>{const items=base*(1+p.markup),total=Math.round((items+p.delivery+p.service)*100)/100;return {...p,items,total}}).sort((a,b)=>a.total-b.total)}
function renderCompare(){
 if(!state.compare||!quantity()){ $('comparison').hidden=true;$('compareEmpty').hidden=false;return; }
 $('comparison').hidden=false;$('compareEmpty').hidden=true;
 const values=getPrices();const cheapest=values[0].total;const expensive=values.at(-1).total;
 $('comparison').innerHTML=`<div class="compareSummary"><div><span class="kicker">COMPARACIÓN DE TU PEDIDO</span><strong>${selected().name} · ${quantity()} producto${quantity()!==1?'s':''}</strong><p>Cuatro formas de comprar el mismo pedido</p></div><span class="saving">Hasta ${money(expensive-cheapest)} de diferencia</span></div><div class="compareGrid">${values.map((p,i)=>`<article class="compareCard ${i===0?'best':''}">${i===0?' <span class="winner">★ PRECIO MÁS BAJO</span>':''}<div class="provider">${p.icon} ${p.name}</div><div class="providerSub">${p.description}</div><div class="totalPrice">${money(p.total)}</div><div class="feeLine"><span>Productos</span><b>${money(p.items)}</b></div><div class="feeLine"><span>Envío</span><b>${money(p.delivery)}</b></div><div class="feeLine"><span>Servicio</span><b>${money(p.service)}</b></div><div class="overprice">${i===0?'La opción de menor coste':`+${money(p.total-cheapest)} respecto a la más barata`}</div><button type="button" class="chooseProvider ${i===0?'recommended':''}" data-provider="${p.name}">Elegir esta opción →</button></article>`).join('')}</div><p class="tiny">Comparación ilustrativa con tarifas ficticias; no son precios ni ofertas reales de las plataformas. Esta demo no tramita pedidos.</p>`;
 document.querySelectorAll('[data-provider]').forEach(btn=>btn.addEventListener('click',()=>chooseProvider(btn.dataset.provider)));
}
function chooseProvider(name){
 const provider=getPrices().find(p=>p.name===name);if(!provider)return;
 state.decision=provider.name;renderDecision();$('decision').scrollIntoView({behavior:'smooth',block:'start'});
}
function renderDecision(){
 const section=$('decision');
 if(!state.decision||!quantity()||!state.compare){section.hidden=true;return;}
 const values=getPrices();const provider=values.find(p=>p.name===state.decision);if(!provider){section.hidden=true;return;}
 const mostExpensive=values.at(-1).total;const minimum=values[0].total;
 const lines=selected().menu.map((p,i)=>({name:p.name,qty:basket()[i]||0})).filter(p=>p.qty);
 section.hidden=false;
 $('decisionContent').innerHTML=`<div class="decisionBadge">✓ OPCIÓN SELECCIONADA · SIMULACIÓN</div><div class="decisionRestaurant"><img src="${selected().photo}" alt="Imagen ilustrativa del restaurante"><div><span class="kicker">${selected().name}</span><h3>${provider.icon} ${provider.name}</h3><p>${lines.map(p=>`${p.qty} × ${p.name}`).join(' · ')}</p></div></div><div class="decisionTotals"><div><span>Coste final estimado</span><strong>${money(provider.total)}</strong></div><div><span>${provider.total===minimum?'Diferencia respecto a la opción más cara':'Diferencia respecto al precio más bajo'}</span><strong class="${provider.total===minimum?'good':''}">${provider.total===minimum?`${money(mostExpensive-provider.total)} menos`:`+${money(provider.total-minimum)}`}</strong></div></div><p class="decisionNote">Esta es una elección orientativa. No se ha realizado ningún pedido ni pago. Los importes son simulados.</p>`;
}
function resetOrder(){state.carts[state.selected]={};state.decision=null;state.compare=false;renderAll();$('explorar').scrollIntoView({behavior:'smooth',block:'start'});}
function renderAll(){renderExplore();renderMenu();renderCart();renderCompare();renderDecision();}
$('zone').addEventListener('change',e=>{state.zone=e.target.value;state.compare=false;state.decision=null;const visible=filtered();if(visible.length&&!visible.some(r=>r.id===state.selected))state.selected=visible[0].id;renderAll()});
$('radius').addEventListener('change',e=>{state.radius=+e.target.value;state.compare=false;state.decision=null;const visible=filtered();if(visible.length&&!visible.some(r=>r.id===state.selected))state.selected=visible[0].id;renderAll()});
$('sort').addEventListener('change',e=>{state.sort=e.target.value;renderExplore()});
$('searchRestaurant').addEventListener('input',e=>{state.search=e.target.value.trim();renderExplore()});
$('zoomIn').addEventListener('click',()=>changeZoom(.2));
$('zoomOut').addEventListener('click',()=>changeZoom(-.2));
$('zoomReset').addEventListener('click',()=>{state.zoom=1;renderMapZoom()});
$('backCompare').addEventListener('click',()=>$('comparar').scrollIntoView({behavior:'smooth',block:'start'}));
$('newOrder').addEventListener('click',resetOrder);

$('compareBtn').addEventListener('click',()=>{state.compare=true;state.decision=null;renderCompare();renderDecision();$('comparar').scrollIntoView({behavior:'smooth',block:'start'})});
$('cartTop').addEventListener('click',()=>$('pedido').scrollIntoView({behavior:'smooth',block:'start'}));
$('themeBtn').addEventListener('click',()=>{document.body.classList.toggle('dark');$('themeBtn').textContent=document.body.classList.contains('dark')?'☀':'☾';});
renderAll();
