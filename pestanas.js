/* KEBAB&GO · Pestañas Carta / Fotos / Reseñas en la ficha del restaurante */
(function(){
  var cab=document.getElementById('menuHeader');
  var paneles={carta:document.getElementById('menuItems'),fotos:document.getElementById('foodPhotos'),resenas:document.getElementById('resenas')};
  if(!cab||!paneles.carta||!paneles.fotos)return;
  var nombres={carta:'Carta',fotos:'Fotos',resenas:'Reseñas'};
  var orden=['carta','fotos','resenas'].filter(function(k){return paneles[k];});
  var barra=document.createElement('div');barra.className='tabsFicha';barra.setAttribute('role','tablist');barra.setAttribute('aria-label','Secciones del restaurante');
  orden.forEach(function(k){
    var b=document.createElement('button');b.type='button';b.id='tab-'+k;b.className='tabFicha';b.dataset.tab=k;
    b.setAttribute('role','tab');b.setAttribute('aria-controls',paneles[k].id);
    b.innerHTML='<span>'+nombres[k]+'</span><b class="tabCuenta"></b>';
    b.onclick=function(){abre(k,true);};
    barra.appendChild(b);
    paneles[k].setAttribute('role','tabpanel');paneles[k].setAttribute('aria-labelledby','tab-'+k);
  });
  cab.parentNode.insertBefore(barra,cab.nextSibling);
  /* Flechas izquierda/derecha para moverse entre pestañas */
  barra.addEventListener('keydown',function(e){
    if(e.key!=='ArrowRight'&&e.key!=='ArrowLeft')return;
    var i=orden.indexOf(actual)+(e.key==='ArrowRight'?1:-1);i=(i+orden.length)%orden.length;
    abre(orden[i],true);barra.querySelector('[data-tab="'+orden[i]+'"]').focus();e.preventDefault();
  });
  var actual='carta';
  function abre(k,manual){
    actual=k;
    orden.forEach(function(x){var on=x===k,b=barra.querySelector('[data-tab="'+x+'"]');
      b.setAttribute('aria-selected',on);b.tabIndex=on?0:-1;b.classList.toggle('on',on);paneles[x].hidden=!on;});
  }
  function cuentas(){
    var r=selected();
    poner('carta',r.menu.length);poner('fotos',r.gallery.length);
    if(paneles.resenas){var n=paneles.resenas.querySelectorAll('.revList li').length,cargando=/Cargando/.test(paneles.resenas.textContent);poner('resenas',cargando?'':n);}
  }
  function poner(k,v){var b=barra.querySelector('[data-tab="'+k+'"] .tabCuenta');if(b)b.textContent=v===''?'':String(v);}
  if(paneles.resenas)new MutationObserver(cuentas).observe(paneles.resenas,{childList:true,subtree:true});
  /* Al cambiar de restaurante se vuelve a la carta */
  var visto=selected().id, original=window.renderMenu;
  window.renderMenu=function(){original.apply(this,arguments);var id=selected().id;if(id!==visto){visto=id;abre('carta',false);}cuentas();};
  abre('carta',false);cuentas();
})();
