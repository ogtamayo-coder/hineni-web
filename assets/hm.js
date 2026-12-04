/* HINENI · medición con consentimiento + aviso de cookies (páginas internas) */
(function(){
  var C={GA4:'G-FKVM2SL15F',PIXEL:'1030857789649938'};
  var KEY='hm_consent',MAX=365*864e5,st=null;
  try{st=JSON.parse(localStorage.getItem(KEY));if(st&&Date.now()-st.ts>MAX)st=null}catch(e){}
  window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments)};
  var g=function(s){return{analytics_storage:s&&s.a?'granted':'denied',ad_storage:s&&s.m?'granted':'denied',ad_user_data:s&&s.m?'granted':'denied',ad_personalization:s&&s.m?'granted':'denied'}};
  gtag('consent','default',Object.assign(g(null),{functionality_storage:'granted',security_storage:'granted',wait_for_update:500}));
  if(st)gtag('consent','update',g(st));
  var x=document.createElement('script');x.async=1;x.src='https://www.googletagmanager.com/gtag/js?id='+C.GA4;document.head.appendChild(x);
  gtag('js',new Date());gtag('config',C.GA4);
  !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
  fbq('consent',st&&st.m?'grant':'revoke');fbq('init',C.PIXEL);fbq('track','PageView');
  var save=function(a,m){var n={a:!!a,m:!!m,ts:Date.now(),v:1};try{localStorage.setItem(KEY,JSON.stringify(n))}catch(e){}st=n;gtag('consent','update',g(n));fbq('consent',n.m?'grant':'revoke');gtag('event','consent_update',{analytics:n.a?'granted':'denied',marketing:n.m?'granted':'denied'})};
  var ga=function(n,p){gtag('event',n,p||{})};

  document.addEventListener('DOMContentLoaded',function(){
    /* aviso de cookies */
    var ck=document.createElement('div');ck.className='ck';ck.setAttribute('role','region');ck.setAttribute('aria-label','Aviso de cookies');
    ck.innerHTML='<p><b>Tu privacidad, bajo tu control.</b> Usamos cookies propias y de terceros (Google y Meta) para medir cómo se usa esta web y mostrarte publicidad relevante. Solo se activan si las aceptas. <a href="/#cookies">Ver política de cookies</a></p>'+
      '<div class="ck-opts" hidden><label><input type="checkbox" id="ckA"> Analítica (Google Analytics)</label><label><input type="checkbox" id="ckM"> Marketing (Meta Pixel)</label></div>'+
      '<div class="ck-b"><button type="button" class="b2" data-k="cfg">Configurar</button><button type="button" class="b2" data-k="no">Rechazar</button><button type="button" class="b1" data-k="ok">Aceptar</button></div>';
    document.body.appendChild(ck);
    var show=function(v){ck.hidden=!v};show(!st);
    ck.addEventListener('click',function(e){var b=e.target.closest('[data-k]');if(!b)return;var k=b.dataset.k,opts=ck.querySelector('.ck-opts');
      if(k==='ok'){save(true,true);show(false)}else if(k==='no'){save(false,false);show(false)}
      else if(k==='cfg'){if(opts.hidden){opts.hidden=false;ck.querySelector('#ckA').checked=!!(st&&st.a);ck.querySelector('#ckM').checked=!!(st&&st.m);b.textContent='Guardar selección'}else{save(ck.querySelector('#ckA').checked,ck.querySelector('#ckM').checked);show(false)}}});
    document.querySelectorAll('[data-cookies]').forEach(function(a){a.addEventListener('click',function(e){e.preventDefault();var o=ck.querySelector('.ck-opts');o.hidden=true;ck.querySelector('[data-k=cfg]').textContent='Configurar';show(true)})});

    /* eventos */
    document.addEventListener('click',function(e){var a=e.target.closest('a');if(!a)return;var h=a.getAttribute('href')||'';
      if(h.indexOf('#agendar')>-1)ga('agenda_cta_click',{cta_location:a.dataset.loc||'articulo',page:location.pathname});
      else if(h.indexOf('wa.me/')>-1){ga('generate_lead',{method:'whatsapp',cta_location:'articulo'});fbq('track','Contact')}
      else if(a.closest('.art-card'))ga('select_content',{content_type:'articulo',item_id:h});
    },true);
    var art=document.querySelector('article.post');
    if(art){var done={};var onS=function(){var r=art.getBoundingClientRect(),p=Math.min(1,Math.max(0,(innerHeight-r.top)/r.height));[50,90].forEach(function(t){if(p*100>=t&&!done[t]){done[t]=1;ga('article_read',{percent:t,page:location.pathname});if(t===90)fbq('track','ViewContent',{content_name:document.title})}})};addEventListener('scroll',onS,{passive:true})}

    /* menú móvil */
    var bt=document.querySelector('.tb-burger'),nv=document.querySelector('.tb');
    if(bt)bt.addEventListener('click',function(){var o=nv.classList.toggle('open');bt.setAttribute('aria-expanded',o)});
  });
})();
