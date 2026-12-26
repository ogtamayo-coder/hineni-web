/* ===== HINENI · Plan comercial gratuito (cuestionario) =====
   ENVIO: dirección que recibirá los datos y las respuestas. Mientras esté vacía, no se envía ni se guarda nada. */
(function(){
var ENVIO='';
var d=document,dlg=d.getElementById('plan');if(!dlg||!dlg.showModal)return;
var box=d.getElementById('plBox'),bar=d.getElementById('plBar'),step=d.getElementById('plStep');
var ga=function(n,p){if(window.gtag)gtag('event',n,p||{})};
var el=function(t,x,c){var e=d.createElement(t);if(x!=null)e.textContent=x;if(c)e.className=c;return e};
var W={hotel:{c:'huésped',cs:'huéspedes',v:'reserva',vs:'reservas'},
 educacion:{c:'alumno',cs:'alumnos',v:'matrícula',vs:'matrículas'},
 otro:{c:'cliente',cs:'clientes',v:'venta',vs:'ventas'}};
var A={},i=0,w=function(){return W[A.sector||'otro']};
var Q=[
 {k:'sector',q:function(){return '¿A qué se dedica tu negocio?'},o:[['hotel','Hotelería y experiencia'],['educacion','Sector educación'],['otro','Otro sector']]},
 {k:'origen',q:function(){return '¿Cómo te conoce la mayoría de tus '+w().cs+'?'},o:function(){return[['reco','Por recomendaciones'],['redes','Por mis redes sociales'],['pauta','Por publicidad pagada'],['inter',A.sector==='hotel'?'Por Booking, Expedia u otros intermediarios':'Por intermediarios'],['x','No lo sé']]}},
 {k:'tiempo',q:function(){return '¿Cuánto tardan en responder una consulta?'},o:[['1','Menos de 15 minutos'],['2','Menos de una hora'],['3','El mismo día'],['4','Un día o más'],['x','Depende de quién la vea']]},
 {k:'kpi',q:function(){return '¿Mides tu negocio con indicadores (KPIs)?'},o:[['1','Sí, y decidimos con ellos cada mes'],['2','Tenemos algunos, pero casi no los revisamos'],['3','Solo vemos cuánto vendimos'],['4','No, o no sé cuáles debería medir']]},
 {k:'sigue',q:function(){return '¿Qué pasa con quien preguntó y no '+({hotel:'reservó',educacion:'se matriculó',otro:'compró'})[A.sector||'otro']+'?'},o:[['si','Le volvemos a escribir en fechas definidas'],['av','Le escribimos cuando nos acordamos'],['no','No le volvemos a escribir']]},
 {k:'meta',q:function(){return '¿Qué necesitas lograr en los próximos tres meses?'},o:function(){return[['A','Que me consulten más personas'],['C','Cerrar más de las consultas que ya recibo'],['S','Que mis '+w().cs+' vuelvan o me recomienden'],['M','Saber qué funciona y qué no']]}}
];
var N=Q.length;
var head=function(txt,p){step.textContent=txt;bar.style.width=p+'%'};
var put=function(n,f){box.textContent='';box.appendChild(n);box.scrollTop=0;if(f)setTimeout(function(){f.focus({preventScroll:true})},30)};
var back=function(){var b=el('button','← Volver','pl-back');b.type='button';b.onclick=function(){i--;show()};return b};
var show=function(){
 if(i>=N)return contacto();
 var q=Q[i],n=el('div',null,'pl-q'),h=el('h3',q.q());h.tabIndex=-1;h.id='plH';if(!i)n.appendChild(el('p','Responde 6 preguntas y recibe gratis un plan con lo primero que debes corregir.','pl-i'));n.appendChild(h);head('Pregunta '+(i+1)+' de '+N,i/N*100);
 var nav=el('div',null,'pl-n');if(i)nav.appendChild(back());else nav.appendChild(el('span'));
 var next=function(){ga('plan_question',{n:i+1,key:q.k});i++;show()};
 if(q.t){
  var t=el('textarea');t.maxLength=q.max;t.placeholder=q.ph();t.value=A[q.k]||'';t.setAttribute('aria-labelledby','plH');n.appendChild(t);
  var er=el('p','Escribe una respuesta corta para continuar.','ag-err');er.hidden=true;er.setAttribute('role','alert');n.appendChild(er);
  var b=el('button','Continuar →','btn btn-primary');b.type='button';b.onclick=function(){var v=t.value.trim().replace(/\s+/g,' ');if(v.length<3){er.hidden=false;t.focus();return}A[q.k]=v;next()};nav.appendChild(b);n.appendChild(nav);put(n,t);
 }else{
  var g=el('div',null,'pl-o');g.setAttribute('role','group');g.setAttribute('aria-labelledby','plH');
  (typeof q.o==='function'?q.o():q.o).forEach(function(o){var b=el('button',o[1]);b.type='button';b.setAttribute('aria-pressed',A[q.k]===o[0]);b.onclick=function(){A[q.k]=o[0];if(q.k==='sector'){d.body.dataset.sector=o[0];d.querySelectorAll('.pick-b button').forEach(function(x){x.setAttribute('aria-pressed',x.dataset.set===o[0])})}next()};g.appendChild(b)});
  n.appendChild(g);n.appendChild(nav);put(n,h);
 }};
var contacto=function(){
 head('Último paso',96);var f=el('form',null,'pl-q');f.noValidate=true;
 f.innerHTML='<h3 tabindex="-1">¿Para quién es el plan?</h3><div class="ag-grid"><label class="fld"><span>Tu nombre</span><input name="nombre" autocomplete="name" required maxlength="80"></label><label class="fld"><span>Tu negocio</span><input name="negocio" autocomplete="organization" required maxlength="80"></label><label class="fld full"><span>WhatsApp</span><input name="tel" type="tel" autocomplete="tel" required maxlength="20" pattern="\\+?[0-9 ]{8,18}" placeholder="+51 999 999 999"></label></div><label class="chk"><input type="checkbox" name="ok" required><span>Acepto la <a href="#privacidad">política de privacidad</a> y que Hineni me contacte sobre mi plan.</span></label><p class="ag-err" role="alert" hidden></p>';
 if(!ENVIO)f.elements.tel.closest('label').remove(); /* sin registro propio, el número llega con el mensaje de WhatsApp */
 ['nombre','negocio','tel'].forEach(function(k){if(A[k]&&f.elements[k])f.elements[k].value=A[k]});
 var nav=el('div',null,'pl-n');nav.appendChild(back());var b=el('button','Ver mi plan →','btn btn-primary');b.type='submit';nav.appendChild(b);f.appendChild(nav);
 f.addEventListener('submit',function(e){e.preventDefault();var er=f.querySelector('.ag-err');
  if(!f.checkValidity()){var bad=f.querySelector(':invalid');er.textContent=bad.name==='ok'?'Para continuar, acepta la política de privacidad.':'Revisa los campos marcados: todos son obligatorios.';er.hidden=false;f.classList.add('tried');bad.focus();return}
  ['nombre','negocio','tel'].forEach(function(k){if(f.elements[k])A[k]=f.elements[k].value.trim()});
  var p=armar(A);if(ENVIO)fetch(ENVIO,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({respuestas:A,plan:p})}).catch(function(){});
  ga('plan_complete',{priority:p.orden[0],sector:A.sector});resultado(p)});
 put(f,f.querySelector('h3'))};

/* KPIs por sector: [parte del sistema, nombre, qué te dice, cómo se calcula] */
var KPI={
 hotel:{t:'Los KPIs que se manejan en hotelería',n:'Si vendes experiencias o eventos, cambia habitaciones por cupos.',l:[
  ['M','Ocupación','Qué parte de tus habitaciones vendes.','Habitaciones vendidas ÷ habitaciones disponibles × 100'],
  ['M','Tarifa media diaria (ADR)','Cuánto te pagan, en promedio, por habitación.','Ingresos por habitaciones ÷ habitaciones vendidas'],
  ['M','Ingreso por habitación disponible (RevPAR)','Si estás combinando bien precio y ocupación.','Ingresos por habitaciones ÷ habitaciones disponibles'],
  ['A','Costo de adquisición (CAC)','Cuánto te cuesta conseguir un huésped nuevo.','Inversión en marketing, ventas y comisiones ÷ huéspedes nuevos'],
  ['A','Reservas directas','Cuánto dependes de Booking, Expedia y otros intermediarios.','Reservas por tus propios canales ÷ total de reservas × 100'],
  ['C','Tasa de conversión','Cuántas personas que preguntan terminan reservando.','Reservas que empezaron como consulta ÷ consultas × 100'],
  ['S','Huéspedes que vuelven','Si tu seguimiento está funcionando.','Huéspedes que ya se habían alojado ÷ total de huéspedes × 100'],
  ['S','Tasa de abandono (churn)','Cuántos clientes frecuentes o empresas dejaron de reservarte.','Frecuentes que no volvieron este año ÷ frecuentes del año anterior × 100'],
  ['S','Valor de vida del cliente (LTV)','Cuánto te compra un huésped en total. Debe superar con holgura a tu CAC.','Gasto promedio por estadía × estadías por huésped']]},
 educacion:{t:'Los KPIs que se manejan en el sector educación',n:'Calcúlalos por programa o nivel y por cada inicio de clases.',l:[
  ['M','Vacantes cubiertas','Qué parte de tus cupos llenas.','Alumnos matriculados ÷ vacantes disponibles × 100'],
  ['M','Ingreso promedio por alumno','Cuánto aporta cada alumno en un periodo.','Ingresos del periodo ÷ alumnos matriculados'],
  ['A','Costo de adquisición (CAC)','Cuánto te cuesta conseguir una matrícula nueva.','Inversión en marketing y admisión ÷ matrículas nuevas'],
  ['A','Costo por consulta (CPL)','Cuánto pagas por cada persona interesada.','Inversión en publicidad ÷ consultas que trajo'],
  ['C','Tasa de conversión','Cuántas personas que preguntan terminan matriculándose.','Matrículas nuevas ÷ consultas × 100'],
  ['C','Tiempo de primera respuesta','Cuánto espera una persona interesada.','Promedio entre la consulta y tu primera respuesta'],
  ['S','Tasa de abandono (churn)','Cuántos alumnos se van antes de terminar. Lo contrario es tu retención.','Alumnos que se fueron ÷ alumnos al inicio del periodo × 100'],
  ['S','Valor de vida del alumno (LTV)','Cuánto te paga un alumno en total. Debe superar con holgura a tu CAC.','Ingreso por alumno en un periodo × periodos que permanece']]},
 otro:{t:'Los KPIs comerciales que debes mirar',n:'Son los que sirven a casi cualquier negocio. En la sesión sumamos los propios de tu sector.',l:[
  ['M','Ventas por canal','De dónde viene lo que vendes.','Ventas de cada canal ÷ ventas totales × 100'],
  ['M','Ticket promedio','Cuánto gasta cada cliente por compra.','Ventas totales ÷ número de compras'],
  ['A','Costo de adquisición (CAC)','Cuánto te cuesta conseguir un cliente nuevo.','Inversión en marketing y ventas ÷ clientes nuevos'],
  ['A','Costo por consulta (CPL)','Cuánto pagas por cada persona interesada.','Inversión en publicidad ÷ consultas que trajo'],
  ['C','Tasa de conversión','Cuántas personas que preguntan terminan comprando.','Ventas que empezaron como consulta ÷ consultas × 100'],
  ['C','Tiempo de primera respuesta','Cuánto espera una persona interesada.','Promedio entre la consulta y tu primera respuesta'],
  ['S','Tasa de abandono (churn)','Cuántos clientes dejaron de comprarte. Lo contrario es tu retención.','Clientes que perdiste ÷ clientes al inicio del periodo × 100'],
  ['S','Valor de vida del cliente (LTV)','Cuánto te compra un cliente en total. Debe superar con holgura a tu CAC.','Ticket promedio × compras por cliente']]}};
var ROAS=['A','Retorno de la publicidad (ROAS)','Cuánto vendes por cada dólar o sol que inviertes en anuncios.','Ventas que trajo la publicidad ÷ inversión en publicidad'];
var GR={A:'Adquisición',C:'Conversión',S:'Seguimiento',M:'Resultado'};
var KI={1:'Compáralos con los que ya manejas. Si te falta alguno, súmalo.',2:'Revisa cuáles ya tienes y míralos una vez al mes. Empieza por el primero.',3:'El total te muestra el resultado. Estos indicadores te dicen por qué sube o baja. Empieza por el primero.',4:'No necesitas todos desde el primer día. Empieza por el primero.'};

/* Reglas del plan: estado de cada parte (0 falta, 1 a medias, 2 lista) y orden de trabajo */
var armar=function(a){var x=W[a.sector],e={},r={};
 e.A=a.origen==='x'?0:1;
 r.A={x:'No sabes qué canal te trae '+x.cs+'.',reco:'Dependes de que otros te recomienden. No puedes acelerarlo cuando lo necesitas.',redes:'Tus redes traen '+x.cs+', pero no tienes un canal que puedas subir o bajar según la temporada.',inter:'Dependes de intermediarios, que cobran comisión y se quedan con la relación.',pauta:'Inviertes en publicidad. Falta comprobar cuántos '+x.cs+' te trae.'}[a.origen];
 e.C={1:2,2:2,3:1,4:0,x:0}[a.tiempo];
 r.C={1:'Respondes en minutos.',2:'Respondes en menos de una hora.',3:'Respondes el mismo día. En ese tiempo, la persona puede decidirse por otro.',4:'Una consulta espera un día o más.',x:'La respuesta depende de quién vea el mensaje.'}[a.tiempo];
 e.S={si:2,av:1,no:0}[a.sigue];r.S={si:'Recontactas en fechas definidas a quien no compró.',av:'Recontactas cuando alguien se acuerda.',no:'Quien no compra la primera vez no vuelve a saber de ti.'}[a.sigue];
 e.M=a.kpi==='4'?0:a.origen==='x'?(a.kpi==='1'?1:0):a.kpi==='1'?2:1;
 r.M={1:'Decides cada mes con indicadores.',2:'Tienes indicadores, pero casi no los revisas.',3:'Ves cuántas '+x.vs+' tuviste, pero no en qué parte se te van los '+x.cs+'.',4:'No tienes indicadores que te digan qué corregir.'}[a.kpi]+(a.origen==='x'?' Tampoco sabes cómo te conocen.':'');
 var ord=['C','S','M','A'].sort(function(p,q){return e[p]-e[q]||(q===a.meta)-(p===a.meta)||'CSMA'.indexOf(p)-'CSMA'.indexOf(q)});
 var rap=a.tiempo==='1'||a.tiempo==='2',hoja=a.kpi==='1'?'Compara tus indicadores con los KPIs de tu sector que ves en este plan y suma los que falten.':'Arma una sola hoja con los KPIs de tu sector que ves en este plan. Empieza por el primero.';
 var T={hotel:{
  A:[a.origen==='inter'?'Dale a tu huésped una razón para reservar directo contigo: una ventaja que no encuentre en Booking o Expedia.':a.origen==='pauta'?'Compara tus campañas por las reservas que trajeron, no por los mensajes.':'Elige un solo canal propio, el que ya usa tu huésped, y pruébalo durante un mes.','Arma una oferta para el próximo feriado largo o para tu temporada baja: qué incluye, tarifa, fechas y cómo reservar.','Define cuánto puedes pagar por conseguir una reserva y compáralo con la comisión de un intermediario.'],
  C:[rap?'Mantén tu tiempo de respuesta también de noche, en fines de semana y en feriados.':'Define quién responde de día, de noche y en fines de semana. Empieza con una meta de una hora.','Anota cada consulta en una sola lista: fechas, número de personas, tarifa cotizada y resultado.','Escribe una respuesta modelo con tarifa, qué incluye, política de cancelación y cómo separar la fecha.'],
  S:[a.sigue==='si'?'Revisa qué mensaje de recontacto recupera más reservas y usa ese.':'Escribe a quien cotizó y no reservó: un mensaje al día siguiente y otro antes de su fecha de viaje.','Haz una lista de quienes se alojaron el último año e invítalos a volver antes del próximo feriado largo.','Pide una reseña y una recomendación a cada huésped satisfecho, siempre al momento de la salida.'],
  M:['Pregunta en cada reserva cómo te conocieron y anótalo, también si llegó por un intermediario.',hoja,'Anota el motivo cada vez que se pierde o se cancela una reserva: tarifa, fecha, demora u otro.']},
 educacion:{
  A:[a.origen==='inter'?'Elige un canal propio (web o WhatsApp) para que los interesados te consulten directo, sin intermediarios.':a.origen==='pauta'?'Compara tus campañas por las matrículas que trajeron, no por los mensajes ni los formularios.':'Elige un solo canal nuevo, el que ya usan tus futuros alumnos, y pruébalo durante un mes.','Arma el mensaje de tu próxima admisión: programa, fecha de inicio, horario, costo y fecha límite de matrícula.','Invita a una visita, charla o clase de prueba, y cuenta cuántos asistentes se matriculan.'],
  C:[rap?'Mantén tu tiempo de respuesta durante toda la admisión, también de noche y en fines de semana.':'Define quién responde las consultas de admisión, en qué horario y en cuánto tiempo. Empieza con una meta de una hora.','Anota cada consulta en una sola lista: programa de interés, fecha de inicio, si visitó y si se matriculó.','Escribe una respuesta modelo con costo, horarios, requisitos, formas de pago y el siguiente paso.'],
  S:[a.sigue==='si'?'Revisa qué mensaje de recontacto genera más matrículas y usa ese.':'Escribe a quien preguntó y no se matriculó: un mensaje al día siguiente y otro antes del cierre de matrícula.','Haz una lista de quienes preguntaron en la admisión anterior y avísales de la próxima fecha de inicio.','Conversa con los alumnos que empiezan a faltar, antes de que abandonen.'],
  M:['Pregunta en cada matrícula cómo te conocieron y anótalo.',hoja,'Anota el motivo cada vez que alguien no se matricula o abandona: costo, horario, modalidad u otro.']},
 otro:{A:[a.origen==='inter'?'Elige un canal propio (web o WhatsApp) y dale a tu '+x.c+' una razón para usarlo en lugar del intermediario.':a.origen==='pauta'?'Compara tus campañas por las '+x.vs+' que trajeron, no por los mensajes.':'Elige un solo canal nuevo, el que ya usa tu '+x.c+', y pruébalo durante un mes.','Prepara una oferta concreta: qué incluye, precio, fechas y cómo pedirla.','Define cuánto puedes invertir para conseguir una '+x.v+' y revisa ese número cada semana.'],
  C:[a.tiempo==='1'||a.tiempo==='2'?'Mantén tu tiempo de respuesta y revísalo cada semana, también en fines de semana.':'Define quién responde, en qué horario y en cuánto tiempo. Empieza con una meta de una hora.','Anota todas las consultas en una sola lista compartida: nombre, qué pidió, cotización y resultado.','Escribe las respuestas a las preguntas que más se repiten, con precio y siguiente paso.'],
  S:[a.sigue==='si'?'Revisa qué mensaje de recontacto genera más respuestas y usa ese.':'Escribe dos mensajes de recontacto: uno para el día siguiente y otro para la semana siguiente.','Haz una lista de quienes preguntaron en los últimos tres meses y no '+({hotel:'reservaron',educacion:'se matricularon',otro:'compraron'})[a.sector]+', y escríbeles.','Pide una recomendación a cada '+x.c+' satisfecho, siempre en el mismo momento.'],
  M:['Pregunta a cada persona cómo te conoció y anótalo desde hoy.',hoja,'Anota el motivo cada vez que se pierde una '+x.v+': precio, fecha, demora u otro.']}}[a.sector];
 var tit={A:'ordenar cómo llegan tus '+x.cs,C:'atender y cerrar mejor lo que ya te llega',S:'recuperar a quien preguntó y no '+({hotel:'reservó',educacion:'se matriculó',otro:'compró'})[a.sector],M:'saber qué te trae '+x.vs+' y qué no'};
 var por={C:'Si traes más consultas antes de atender bien las actuales, solo se pierden más.',S:'Quienes preguntaron y no '+({hotel:'reservaron',educacion:'se matricularon',otro:'compraron'})[a.sector]+' ya te conocen. Empezar por ellos no exige invertir en publicidad.',M:'Sin indicadores que revises, cualquier cambio es una apuesta.',A:'Lo que ya tienes para atender y dar seguimiento puede recibir más consultas.'};
 if(ord[0]==='A'&&(e.C<2||e.S<2))por.A='Hoy no puedes decidir cuántas consultas recibes. Primero elige un canal que controles, y mejora la atención en paralelo.';
 var PR={A:'compara cuántas consultas te trajo cada canal este mes y el anterior. Mantén el que mejora y cambia el que no.',C:'cuenta cuántas de cada 10 consultas terminan en '+x.v+' y compara con el mes anterior.',S:'cuenta cuántas personas volvieron a responder después de tu mensaje. Si son pocas, cambia el mensaje, no el plazo.',M:'al cerrar el mes tienes tus KPIs al día y puedes decir de dónde vino cada '+x.v+'.'};
 var ci={1:'Ya decides con indicadores. Usa ese hábito para comprobar cada cambio de este plan.',2:'Tienes indicadores, pero no los usas para decidir.',3:'Sabes cuántas '+x.vs+' tienes, pero no qué parte de tu proceso debes corregir.',4:'Hoy decides sin indicadores.'}[a.kpi];
 var LK=KPI[a.sector].l.concat(a.origen==='pauta'?[ROAS]:[]).sort(function(k,q){return'ACSM'.indexOf(k[0])-'ACSM'.indexOf(q[0])}),f=LK.findIndex(function(k){return k[0]===ord[0]});LK.unshift(LK.splice(f,1)[0]);
 return{estado:e,razon:r,orden:ord,acciones:T,titulo:tit,porque:por[ord[0]],prueba:PR,lectura:ci,kpis:{t:KPI[a.sector].t,n:KPI[a.sector].n,l:LK},kpi:a.kpi}};
var NOM={A:'Adquisición',C:'Conversión',S:'Seguimiento',M:'Medición'},EST=['Falta','A medias','Lista'];
var mensaje=function(p){
 var l=['Hola, soy '+A.nombre+', de '+A.negocio+'. Hice mi plan comercial gratuito en hineni.dev y quiero saber cómo empezar.','','Mi plan dice: empieza por '+p.titulo[p.orden[0]]+'.','','Mis respuestas:'];
 var C={sector:'Sector',origen:'Cómo me conocen',tiempo:'Tiempo de respuesta',kpi:'KPIs',sigue:'Quien no compró',meta:'Mi meta'};
 Q.forEach(function(q){var o=(typeof q.o==='function'?q.o():q.o).find(function(z){return z[0]===A[q.k]});if(o)l.push('- '+C[q.k]+': '+o[1])});
 return l.join('\n')};
var resultado=function(p){
 head('Listo',100);var n=el('div',null,'pl-r');
 n.appendChild(el('p','Plan comercial de '+A.negocio,'k'));
 var h=el('h3','Empieza por '+p.titulo[p.orden[0]]);h.tabIndex=-1;n.appendChild(h);
 n.appendChild(el('p',p.lectura+' '+p.porque));
 n.appendChild(el('h4','Cómo está tu sistema comercial hoy'));
 var t=el('div',null,'pl-t');['A','C','S','M'].forEach(function(k){var r=el('div');r.appendChild(el('b',NOM[k]));r.appendChild(el('em',EST[p.estado[k]],['f','','t'][p.estado[k]]));r.appendChild(el('span',p.razon[k]));t.appendChild(r)});n.appendChild(t);
 n.appendChild(el('h4',p.kpis.t));n.appendChild(el('p',KI[p.kpi]+' '+p.kpis.n));
 var kl=el('ul',null,'pl-k');p.kpis.l.forEach(function(k,i){var li=el('li',null,i?'':'on');li.appendChild(el('em',GR[k[0]]+(i?'':' · Empieza por este')));li.appendChild(el('b',k[1]));li.appendChild(el('span',k[2]));li.appendChild(el('small',k[3]));kl.appendChild(li)});n.appendChild(kl);
 n.appendChild(el('h4','Qué hacer en los próximos tres meses'));
 p.orden.slice(0,3).forEach(function(k,j){var m=el('div',null,'pl-m');m.appendChild(el('strong','Mes '+(j+1)+'. '+NOM[k]));var u=el('ul');p.acciones[k].forEach(function(s){u.appendChild(el('li',s))});m.appendChild(u);m.appendChild(el('p','Cómo saber si funcionó: '+p.prueba[k],'pl-g'));n.appendChild(m)});
 var c=el('div',null,'pl-c');c.appendChild(el('p','Envíanos tu plan por WhatsApp y te decimos cómo empezar, o agenda una sesión gratuita de 45 minutos para revisarlo juntos.'));
 var wa=el('a','Enviar mi plan por WhatsApp →','btn btn-primary');wa.href='https://wa.me/51926896740?text='+encodeURIComponent(mensaje(p));wa.target='_blank';wa.rel='noopener';c.appendChild(wa);
 var b=el('a','Agenda una sesión gratuita','btn pl-ag');b.href='https://calendly.com/diagnostico-hineni/diagnostico_comercial';b.target='_blank';b.rel='noopener';b.dataset.agenda='plan';
 c.appendChild(b);n.appendChild(c);
 var x=el('div',null,'pl-x'),pr=el('button','Guardar en PDF','btn btn-line'),re=el('button','Cambiar mis respuestas','btn btn-line');pr.type=re.type='button';pr.onclick=function(){guardar(p,pr,av)};re.onclick=function(){i=0;show()};x.appendChild(pr);x.appendChild(re);n.appendChild(x);
 var av=el('p',null,'pl-av');av.setAttribute('role','status');n.appendChild(av);put(n,h);cargar().catch(function(){})};

/* PDF: se genera en el navegador. La librería se carga al mostrar el plan. */
var RUTA=(d.currentScript&&d.currentScript.src||'/assets/plan.js').replace(/plan\.js.*$/,'plan-pdf.js'),carga;
var cargar=function(){return carga||(carga=new Promise(function(ok,no){var s=d.createElement('script');s.src=RUTA;s.onload=ok;s.onerror=function(){carga=null;s.remove();no()};d.head.appendChild(s)}))};
var pdf=function(p){
 var P=new jspdf.jsPDF({unit:'pt',format:'a4',compress:true}),F=window.HMpdf,L=48,R=547,Wd=R-L,y=0;
 [['mb','M'],['or','O'],['ob','B']].forEach(function(f){P.addFileToVFS(f[0]+'.ttf',F[f[0]]);P.addFont(f[0]+'.ttf',f[1],'normal')});
 P.setProperties({title:'Plan comercial de '+A.negocio,author:'Hineni'});
 var col=function(h){P.setTextColor(h)},fo=function(n,z){P.setFont(n,'normal');P.setFontSize(z)};
 var alto=function(t,n,z,an){fo(n,z);return P.splitTextToSize(t,an).length*z*1.42};
 var sitio=function(h){if(y+h>794){P.addPage();y=44}};
 var tx=function(t,n,z,c,X,an){fo(n,z);var q=P.splitTextToSize(t,an);q.forEach(function(l){sitio(z*1.42);fo(n,z);col(c);P.text(l,X,y+z);y+=z*1.42})};
 var h4=function(t,min){y+=14;sitio(min||90);tx(t,'M',14,'#1a00a8',L,Wd);y+=6};
 P.setFillColor('#0e0640');P.rect(0,0,596,64,'F');P.addImage(F.logo,'PNG',L,16,143,32);
 fo('O',10);col('#ffffff');P.text(new Date().toLocaleDateString('es-PE',{day:'numeric',month:'long',year:'numeric'}),R,36,{align:'right'});
 y=80;tx('Plan comercial de '+A.negocio,'B',11,'#5b5770',L,Wd);y+=2;tx('Empieza por '+p.titulo[p.orden[0]],'M',20,'#1a00a8',L,Wd);y+=4;tx(p.lectura+' '+p.porque,'O',11.5,'#17122e',L,Wd);
 h4('Cómo está tu sistema comercial hoy',130);
 ['A','C','S','M'].forEach(function(k){var h=Math.max(18,alto(p.razon[k],'O',10.5,Wd-180))+11;sitio(h);var y0=y;P.setDrawColor('#d9d5ea');P.setLineWidth(.8);P.line(L,y0,R,y0);
  fo('B',11);col('#17122e');P.text(NOM[k],L,y0+18);var e=p.estado[k];P.setLineWidth(1);P.setDrawColor(e?'#1a00a8':'#c8102e');P.setFillColor(e===2?'#1a00a8':e?'#ffffff':'#c8102e');P.roundedRect(L+94,y0+7,66,16,8,8,'FD');fo('B',9);col(e===1?'#1a00a8':'#ffffff');P.text(EST[e],L+127,y0+18.2,{align:'center'});
  y=y0+7;tx(p.razon[k],'O',10.5,'#17122e',L+180,Wd-180);y=y0+h});
 h4(p.kpis.t,130);tx(KI[p.kpi]+' '+p.kpis.n,'O',10.5,'#17122e',L,Wd);y+=8;
 for(var j=0;j<p.kpis.l.length;j+=2){var par=p.kpis.l.slice(j,j+2),cw=par.length>1?(Wd-14)/2:Wd;
  var hs=Math.max.apply(0,par.map(function(k){return 21+alto(k[1],'B',11,cw-24)+alto(k[2],'O',10,cw-24)+alto(k[3],'O',9,cw-24)}));if(y+hs>796){P.addPage();y=44}var yy=y;
  par.forEach(function(k,c){var on=!(j+c),X=L+c*(cw+14);P.setFillColor(on?'#fff0f8':'#f4f2fb');P.roundedRect(X,yy,cw,hs,8,8,'F');P.setFillColor(on?'#ff0099':'#1a00a8');P.roundedRect(X+5,yy+8,3,hs-16,1.5,1.5,'F');y=yy+5;
   tx(GR[k[0]]+(on?' · Empieza por este':''),'B',8.5,on?'#b8006e':'#5b5770',X+14,cw-24);tx(k[1],'B',11,'#17122e',X+14,cw-24);tx(k[2],'O',10,'#17122e',X+14,cw-24);tx(k[3],'O',9,'#5b5770',X+14,cw-24)});y=yy+hs+7}
 h4('Qué hacer en los próximos tres meses',150);
 p.orden.slice(0,3).forEach(function(k,j){var g='Cómo saber si funcionó: '+p.prueba[k],h=alto('M','M',12,300)+alto(g,'B',10,Wd-18)+8;p.acciones[k].forEach(function(s){h+=alto(s,'O',10.5,Wd-32)+3});sitio(h);var y0=y;
  tx('Mes '+(j+1)+'. '+NOM[k],'M',12,'#17122e',L+18,Wd-18);y+=3;p.acciones[k].forEach(function(s){P.setFillColor('#ff0099');P.roundedRect(L+18,y+5,5,5,1.5,1.5,'F');tx(s,'O',10.5,'#17122e',L+32,Wd-32);y+=3});y+=3;tx(g,'B',10,'#1a00a8',L+18,Wd-18);
  P.setFillColor('#ff0099');P.roundedRect(L,y0,5,y-y0,2.5,2.5,'F');y+=9});
 sitio(58);P.setFillColor('#0e0640');P.roundedRect(L,y,Wd,58,10,10,'F');var yc=y;y=yc+9;tx('Revisa este plan con nosotros en una sesión gratuita de 45 minutos.','B',11.5,'#ffffff',L+18,Wd-36);y+=2;
 fo('B',11);col('#ff7a7a');P.textWithLink('Agenda tu sesión aquí',L+18,y+13,{url:'https://calendly.com/diagnostico-hineni/diagnostico_comercial?utm_source=plan_pdf&utm_medium=pdf&utm_content=plan'});
 var n=P.getNumberOfPages();for(var i=1;i<=n;i++){P.setPage(i);fo('O',9);col('#5b5770');P.text('Hineni · hineni.dev · (+51) 926 896 740',L,818);P.text(i+' de '+n,R,818,{align:'right'})}
 return P.output('blob')};
var guardar=function(p,b,av){if(b.disabled)return;b.disabled=true;b.textContent='Preparando tu PDF…';av.textContent='';
 var fin=function(){b.disabled=false;b.textContent='Guardar en PDF'};
 cargar().then(function(){var bl=pdf(p),f='Plan comercial '+(A.negocio.normalize('NFD').replace(/[^A-Za-z0-9 _-]/g,'').replace(/\s+/g,' ').trim()||'Hineni')+'.pdf';
  if(window.HMguardar)return window.HMguardar(bl,f).then(function(){av.textContent='Tu PDF se guardó.'});
  var u=URL.createObjectURL(bl),a=el('a');a.href=u;a.download=f;d.body.appendChild(a);a.click();a.remove();
  av.textContent='Tu PDF se está descargando. ¿No aparece? ';var o=el('a','Ábrelo aquí');o.href=u;o.target='_blank';o.rel='noopener';av.appendChild(o)
 }).then(function(){ga('plan_save');fin()}).catch(function(){av.textContent='No pudimos crear el PDF. Vuelve a intentarlo.';fin()})};
var abrir=function(src){if(!dlg.open)dlg.showModal();d.body.classList.add('dlg-open','pl-on');ga('plan_open',{cta_location:src||'enlace'});if(!box.firstChild){var s=d.body.dataset.sector;if(s&&s!=='otro')A.sector=s;show()}};
dlg.addEventListener('close',function(){d.body.classList.remove('pl-on')});
d.addEventListener('click',function(e){var a=e.target.closest('[data-plan]');if(!a)return;e.preventDefault();var s=a.closest('section,header,nav,footer');abrir(s?(s.id||s.className||s.tagName.toLowerCase()):'otro')});
var sp=new URLSearchParams(location.search);if(sp.has('plan')||location.hash==='#plan')setTimeout(function(){abrir('enlace')},300);
})();
