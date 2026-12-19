// "Near me": live guide to your next stop, nearest stations, AI live help,
// and a nearby search for trash cans, konbini, restrooms, lockers, ATMs and
// vending machines using free OpenStreetMap data.
// Works in the web app (GitHub Pages). Inside Claude, phone location is blocked.

const NX = {
  title:{en:'Near me', es:'Cerca de mí', it:'Vicino a me', pt:'Perto de mim', fr:'Autour de moi', de:'In der Nähe'},
  intro:{en:'Your live guide: where you are, where you go next, and what’s around you.', es:'Tu guía en vivo: dónde estás, a dónde vas y qué hay cerca.', it:'La tua guida dal vivo: dove sei, dove vai e cosa c’è intorno.', pt:'Seu guia ao vivo: onde você está, para onde vai e o que tem por perto.', fr:'Votre guide en direct : où vous êtes, où vous allez et ce qu’il y a autour.', de:'Dein Live-Guide: wo du bist, wohin es geht und was in der Nähe ist.'},
  locate:{en:'📍 Use my location', es:'📍 Usar mi ubicación', it:'📍 Usa la mia posizione', pt:'📍 Usar minha localização', fr:'📍 Utiliser ma position', de:'📍 Meinen Standort nutzen'},
  locating:{en:'Finding you…', es:'Buscándote…', it:'Ti sto cercando…', pt:'Procurando você…', fr:'Localisation…', de:'Suche dich…'},
  located:{en:'Location on. Accuracy about {m} m.', es:'Ubicación activada. Precisión de unos {m} m.', it:'Posizione attiva. Precisione circa {m} m.', pt:'Localização ativada. Precisão de cerca de {m} m.', fr:'Position activée. Précision d’environ {m} m.', de:'Standort an. Genauigkeit etwa {m} m.'},
  denied:{en:'Location is blocked. Allow it in your browser settings, or use 🧭 Take me there.', es:'La ubicación está bloqueada. Actívala en tu navegador o usa 🧭 Llévame aquí.', it:'La posizione è bloccata. Attivala nel browser o usa 🧭 Portami qui.', pt:'A localização está bloqueada. Ative no navegador ou use 🧭 Me leve até aqui.', fr:'La position est bloquée. Autorisez-la dans le navigateur ou utilisez 🧭 M’y emmener.', de:'Standort ist blockiert. Erlaube ihn im Browser oder nutze 🧭 Bring mich hin.'},
  noGeo:{en:'Live location works in the web app. Here, use 🧭 Take me there.', es:'La ubicación en vivo funciona en la app web. Aquí, usa 🧭 Llévame aquí.', it:'La posizione dal vivo funziona nella web app. Qui usa 🧭 Portami qui.', pt:'A localização ao vivo funciona no app web. Aqui, use 🧭 Me leve até aqui.', fr:'La position en direct fonctionne dans l’app web. Ici, utilisez 🧭 M’y emmener.', de:'Live-Standort funktioniert in der Web-App. Hier nutze 🧭 Bring mich hin.'},
  next:{en:'Next stop', es:'Próxima parada', it:'Prossima tappa', pt:'Próxima parada', fr:'Prochain arrêt', de:'Nächster Halt'},
  done:{en:'All stops done for today 🎉', es:'¡Terminaste las paradas de hoy! 🎉', it:'Tappe di oggi completate 🎉', pt:'Todas as paradas de hoje feitas 🎉', fr:'Tous les arrêts du jour sont faits 🎉', de:'Alle Stopps für heute geschafft 🎉'},
  walk:{en:'about {n} min walk', es:'unos {n} min a pie', it:'circa {n} min a piedi', pt:'cerca de {n} min a pé', fr:'environ {n} min à pied', de:'etwa {n} Min. zu Fuß'},
  far:{en:'Far away: take a train or bus.', es:'Está lejos: toma tren o autobús.', it:'È lontano: prendi treno o bus.', pt:'Está longe: pegue trem ou ônibus.', fr:'C’est loin : prenez le train ou le bus.', de:'Weit weg: nimm Zug oder Bus.'},
  head:{en:'Head {d}', es:'Ve hacia el {d}', it:'Vai verso {d}', pt:'Siga para o {d}', fr:'Allez vers le {d}', de:'Geh Richtung {d}'},
  arrived:{en:'You’ve arrived at {s}! 🎉', es:'¡Llegaste a {s}! 🎉', it:'Sei arrivata a {s}! 🎉', pt:'Você chegou a {s}! 🎉', fr:'Vous êtes arrivé à {s} ! 🎉', de:'Du bist bei {s} angekommen! 🎉'},
  findingPlace:{en:'Finding this place on the map…', es:'Buscando el lugar en el mapa…', it:'Cerco il luogo sulla mappa…', pt:'Procurando o lugar no mapa…', fr:'Recherche du lieu sur la carte…', de:'Suche den Ort auf der Karte…'},
  noPlace:{en:'Couldn’t pin this place exactly. 🧭 Take me there still works.', es:'No pude ubicar este lugar con exactitud. 🧭 Llévame aquí sí funciona.', it:'Non trovo il punto esatto. 🧭 Portami qui funziona comunque.', pt:'Não consegui localizar o lugar exato. 🧭 Me leve até aqui ainda funciona.', fr:'Lieu introuvable avec précision. 🧭 M’y emmener fonctionne quand même.', de:'Ort nicht genau gefunden. 🧭 Bring mich hin funktioniert trotzdem.'},
  sayIt:{en:'🔊 Tell me the way', es:'🔊 Dime el camino', it:'🔊 Dimmi la strada', pt:'🔊 Me diga o caminho', fr:'🔊 Dites-moi le chemin', de:'🔊 Sag mir den Weg'},
  here:{en:'✓ I’m here, next stop', es:'✓ Ya llegué, siguiente', it:'✓ Sono qui, prossima', pt:'✓ Cheguei, próxima', fr:'✓ J’y suis, suivant', de:'✓ Bin da, nächster Halt'},
  back:{en:'↺ Previous stop', es:'↺ Parada anterior', it:'↺ Tappa precedente', pt:'↺ Parada anterior', fr:'↺ Arrêt précédent', de:'↺ Vorheriger Halt'},
  lost:{en:'🙋 I’m lost: show staff', es:'🙋 Estoy perdido: mostrar al personal', it:'🙋 Mi sono persa: mostra al personale', pt:'🙋 Estou perdido: mostrar à equipe', fr:'🙋 Je suis perdu : montrer au personnel', de:'🙋 Verlaufen: dem Personal zeigen'},
  wantGo:{en:'I want to go here. Can you help me?', es:'Quiero ir aquí. ¿Me puede ayudar?', it:'Voglio andare qui. Può aiutarmi?', pt:'Quero ir para cá. Pode me ajudar?', fr:'Je veux aller ici. Pouvez-vous m’aider ?', de:'Ich möchte hierhin. Können Sie mir helfen?'},
  compass:{en:'🧭 Point the arrow', es:'🧭 Orientar la flecha', it:'🧭 Orienta la freccia', pt:'🧭 Apontar a seta', fr:'🧭 Orienter la flèche', de:'🧭 Pfeil ausrichten'},
  compassOn:{en:'The arrow now turns with your phone.', es:'La flecha gira con tu teléfono.', it:'La freccia ora gira con il telefono.', pt:'A seta agora gira com o celular.', fr:'La flèche tourne avec votre téléphone.', de:'Der Pfeil dreht sich jetzt mit dem Handy.'},
  stations:{en:'Nearest stations', es:'Estaciones más cercanas', it:'Stazioni più vicine', pt:'Estações mais próximas', fr:'Gares les plus proches', de:'Nächste Bahnhöfe'},
  find:{en:'Find nearby', es:'Buscar cerca', it:'Cerca vicino', pt:'Buscar por perto', fr:'Chercher autour', de:'In der Nähe suchen'},
  findP:{en:'Tap what you need. Results come from OpenStreetMap, mapped by volunteers, so some places may be missing.', es:'Toca lo que necesitas. Los resultados vienen de OpenStreetMap, hecho por voluntarios, así que pueden faltar lugares.', it:'Tocca ciò che ti serve. I risultati vengono da OpenStreetMap, curato da volontari: alcuni luoghi potrebbero mancare.', pt:'Toque no que precisa. Os resultados vêm do OpenStreetMap, feito por voluntários, então alguns lugares podem faltar.', fr:'Touchez ce dont vous avez besoin. Les résultats viennent d’OpenStreetMap, cartographié par des bénévoles : certains lieux peuvent manquer.', de:'Tippe, was du brauchst. Die Ergebnisse stammen aus OpenStreetMap, von Freiwilligen erstellt, daher können Orte fehlen.'},
  searching:{en:'Searching near you…', es:'Buscando cerca de ti…', it:'Cerco vicino a te…', pt:'Buscando perto de você…', fr:'Recherche autour de vous…', de:'Suche in deiner Nähe…'},
  none:{en:'Nothing mapped within {m} m.', es:'No hay nada en el mapa a menos de {m} m.', it:'Niente sulla mappa entro {m} m.', pt:'Nada no mapa num raio de {m} m.', fr:'Rien de cartographié à moins de {m} m.', de:'Nichts im Umkreis von {m} m kartiert.'},
  trashFallback:{en:'No bins mapped here. Showing konbini and vending machines: bins are usually inside convenience stores and next to vending machines.', es:'No hay botes mapeados aquí. Te muestro konbinis y máquinas expendedoras: suele haber botes dentro de las tiendas y junto a las máquinas.', it:'Nessun cestino mappato qui. Ti mostro konbini e distributori: i cestini di solito sono nei minimarket e accanto ai distributori.', pt:'Nenhuma lixeira mapeada aqui. Mostrando konbinis e máquinas de venda: geralmente há lixeiras dentro das lojas e ao lado das máquinas.', fr:'Aucune poubelle cartographiée ici. Voici les konbinis et distributeurs : il y a souvent des poubelles dans les supérettes et à côté des distributeurs.', de:'Hier sind keine Mülleimer kartiert. Ich zeige Konbini und Automaten: Mülleimer gibt es meist in Läden und neben Getränkeautomaten.'},
  error:{en:'The map service is busy. Try again in a minute.', es:'El servicio de mapas está ocupado. Inténtalo en un minuto.', it:'Il servizio mappe è occupato. Riprova tra un minuto.', pt:'O serviço de mapas está ocupado. Tente de novo em um minuto.', fr:'Le service de cartes est occupé. Réessayez dans une minute.', de:'Der Kartendienst ist ausgelastet. Versuch es gleich noch mal.'},
  needLoc:{en:'Tap 📍 Use my location first.', es:'Primero toca 📍 Usar mi ubicación.', it:'Prima tocca 📍 Usa la mia posizione.', pt:'Primeiro toque em 📍 Usar minha localização.', fr:'Touchez d’abord 📍 Utiliser ma position.', de:'Tippe zuerst auf 📍 Meinen Standort nutzen.'},
  go:{en:'🧭 Walk there', es:'🧭 Ir a pie', it:'🧭 Vai a piedi', pt:'🧭 Ir a pé', fr:'🧭 Y aller à pied', de:'🧭 Hinlaufen'},
  addOsm:{en:'Found a bin that’s not here? Add it to OpenStreetMap ↗', es:'¿Encontraste un bote que no aparece? Agrégalo a OpenStreetMap ↗', it:'Hai trovato un cestino che manca? Aggiungilo a OpenStreetMap ↗', pt:'Achou uma lixeira que não aparece? Adicione ao OpenStreetMap ↗', fr:'Une poubelle manque ? Ajoutez-la à OpenStreetMap ↗', de:'Mülleimer fehlt? Füge ihn bei OpenStreetMap hinzu ↗'},
  aiH:{en:'Live help', es:'Ayuda en vivo', it:'Aiuto dal vivo', pt:'Ajuda ao vivo', fr:'Aide en direct', de:'Live-Hilfe'},
  aiP:{en:'Ask anything about getting around. The guide knows where you are and where you’re going next.', es:'Pregunta lo que sea para moverte. La guía sabe dónde estás y a dónde vas.', it:'Chiedi qualsiasi cosa per muoverti. La guida sa dove sei e dove vai.', pt:'Pergunte qualquer coisa para se locomover. O guia sabe onde você está e para onde vai.', fr:'Posez n’importe quelle question pour vous déplacer. Le guide sait où vous êtes et où vous allez.', de:'Frag alles rund ums Hinkommen. Der Guide weiß, wo du bist und wohin du willst.'},
  aiPh:{en:'e.g. Which exit do I take? / I’m lost, help', es:'Ej.: ¿Qué salida tomo? / Estoy perdido, ayuda', it:'Es.: Quale uscita prendo? / Mi sono persa, aiuto', pt:'Ex.: Qual saída eu pego? / Estou perdido, ajuda', fr:'Ex. : Quelle sortie prendre ? / Je suis perdu, aidez-moi', de:'z. B. Welchen Ausgang nehme ich? / Hilfe, ich habe mich verlaufen'},
  ask:{en:'Ask the guide', es:'Preguntar a la guía', it:'Chiedi alla guida', pt:'Perguntar ao guia', fr:'Demander au guide', de:'Guide fragen'},
  q1:{en:'I’m lost, help me', es:'Estoy perdido, ayúdame', it:'Mi sono persa, aiutami', pt:'Estou perdido, me ajude', fr:'Je suis perdu, aidez-moi', de:'Hilfe, ich habe mich verlaufen'},
  q2:{en:'How do I get to my next stop?', es:'¿Cómo llego a mi próxima parada?', it:'Come arrivo alla prossima tappa?', pt:'Como chego à próxima parada?', fr:'Comment aller au prochain arrêt ?', de:'Wie komme ich zum nächsten Halt?'},
  q3:{en:'Which station and exit should I use?', es:'¿Qué estación y salida uso?', it:'Quale stazione e uscita uso?', pt:'Qual estação e saída devo usar?', fr:'Quelle gare et quelle sortie ?', de:'Welcher Bahnhof und Ausgang?'},
  thinking:{en:'The guide is thinking…', es:'La guía está pensando…', it:'La guida sta pensando…', pt:'O guia está pensando…', fr:'Le guide réfléchit…', de:'Der Guide denkt nach…'},
  aiOff:{en:'Live AI help turns on once Arly connects the free AI helper. Until then, use 🧭 Take me there and 🙋 I’m lost.', es:'La ayuda con IA se activa cuando Arly conecte el asistente gratuito. Mientras, usa 🧭 Llévame aquí y 🙋 Estoy perdido.', it:'L’aiuto con IA si attiva quando Arly collega l’assistente gratuito. Nel frattempo usa 🧭 Portami qui e 🙋 Mi sono persa.', pt:'A ajuda com IA liga quando a Arly conectar o assistente gratuito. Até lá, use 🧭 Me leve até aqui e 🙋 Estou perdido.', fr:'L’aide IA s’active quand Arly connecte l’assistant gratuit. En attendant, utilisez 🧭 M’y emmener et 🙋 Je suis perdu.', de:'KI-Hilfe startet, sobald Arly den kostenlosen Helfer verbindet. Bis dahin: 🧭 Bring mich hin und 🙋 Verlaufen.'},
  aiWarn:{en:'AI can be wrong. Always double-check with signs, Maps or staff.', es:'La IA puede equivocarse. Confirma siempre con letreros, Maps o el personal.', it:'L’IA può sbagliare. Verifica sempre con cartelli, Maps o il personale.', pt:'A IA pode errar. Confira sempre com placas, Maps ou a equipe.', fr:'L’IA peut se tromper. Vérifiez toujours avec les panneaux, Maps ou le personnel.', de:'KI kann sich irren. Prüfe immer mit Schildern, Maps oder Personal.'},
  aiFail:{en:'The guide couldn’t answer right now. Try again, or use 🧭 Take me there.', es:'La guía no pudo responder ahora. Inténtalo otra vez o usa 🧭 Llévame aquí.', it:'La guida non ha potuto rispondere. Riprova o usa 🧭 Portami qui.', pt:'O guia não conseguiu responder agora. Tente de novo ou use 🧭 Me leve até aqui.', fr:'Le guide n’a pas pu répondre. Réessayez ou utilisez 🧭 M’y emmener.', de:'Der Guide konnte gerade nicht antworten. Versuch es erneut oder nutze 🧭 Bring mich hin.'},
  saySt:{en:'Say this to staff', es:'Dile esto al personal', it:'Dì questo al personale', pt:'Diga isto à equipe', fr:'Dites ceci au personnel', de:'Sag das dem Personal'},
  cardOk:{en:'💳 usually takes foreign cards', es:'💳 suele aceptar tarjetas extranjeras', it:'💳 di solito accetta carte estere', pt:'💳 costuma aceitar cartões estrangeiros', fr:'💳 accepte souvent les cartes étrangères', de:'💳 nimmt meist ausländische Karten'},
  from:{en:'Guiding you through: {p}, Day {d}. Change it in Trip.', es:'Te guía por: {p}, día {d}. Cámbialo en Viaje.', it:'Ti guida in: {p}, giorno {d}. Cambialo in Viaggio.', pt:'Guiando você em: {p}, dia {d}. Mude em Viagem.', fr:'Vous guide pour : {p}, jour {d}. Modifiez-le dans Voyage.', de:'Führt dich durch: {p}, Tag {d}. Ändern unter Reise.'},
  m:{en:'m', es:'m', it:'m', pt:'m', fr:'m', de:'m'}
};
if (typeof I18N !== 'undefined') I18N['Near me'] = ['Cerca de mí', 'Vicino a me', 'Perto de mim', 'Autour de moi', 'In der Nähe'];
const CATS = [
  {k:'trash', i:'🗑️', r:600, q:'node["amenity"="waste_basket"];node["amenity"="recycling"];', n:{en:'Trash cans', es:'Botes de basura', it:'Cestini', pt:'Lixeiras', fr:'Poubelles', de:'Mülleimer'}},
  {k:'konbini', i:'🏪', r:800, q:'nwr["shop"="convenience"];', n:{en:'Konbini', es:'Konbini', it:'Konbini', pt:'Konbini', fr:'Konbini', de:'Konbini'}},
  {k:'toilets', i:'🚻', r:800, q:'nwr["amenity"="toilets"];', n:{en:'Restrooms', es:'Baños', it:'Bagni', pt:'Banheiros', fr:'Toilettes', de:'Toiletten'}},
  {k:'lockers', i:'🧳', r:1200, q:'nwr["amenity"="locker"];nwr["amenity"="luggage_locker"];nwr["amenity"="luggage_storage"];', n:{en:'Coin lockers', es:'Casilleros', it:'Armadietti', pt:'Armários', fr:'Consignes', de:'Schließfächer'}},
  {k:'atm', i:'🏧', r:1200, q:'nwr["amenity"="atm"];nwr["amenity"="post_office"];', n:{en:'ATMs', es:'Cajeros', it:'Bancomat', pt:'Caixas eletrônicos', fr:'Distributeurs', de:'Geldautomaten'}},
  {k:'vending', i:'🥤', r:400, q:'node["amenity"="vending_machine"];', n:{en:'Vending machines', es:'Máquinas expendedoras', it:'Distributori', pt:'Máquinas de venda', fr:'Distributeurs auto.', de:'Automaten'}}
];
const TYPE_NAME = {
  waste_basket:{en:'Trash can', es:'Bote de basura', it:'Cestino', pt:'Lixeira', fr:'Poubelle', de:'Mülleimer'},
  recycling:{en:'Recycling box', es:'Reciclaje', it:'Riciclo', pt:'Reciclagem', fr:'Recyclage', de:'Recycling'},
  convenience:{en:'Convenience store', es:'Tienda de conveniencia', it:'Minimarket', pt:'Loja de conveniência', fr:'Supérette', de:'Konbini'},
  toilets:{en:'Restroom', es:'Baño', it:'Bagno', pt:'Banheiro', fr:'Toilettes', de:'Toilette'},
  locker:{en:'Lockers', es:'Casilleros', it:'Armadietti', pt:'Armários', fr:'Consignes', de:'Schließfächer'},
  atm:{en:'ATM', es:'Cajero', it:'Bancomat', pt:'Caixa eletrônico', fr:'Distributeur', de:'Geldautomat'},
  post_office:{en:'Post office (ATM)', es:'Correos (cajero)', it:'Ufficio postale (bancomat)', pt:'Correio (caixa)', fr:'Poste (distributeur)', de:'Post (Geldautomat)'},
  vending_machine:{en:'Vending machine', es:'Máquina expendedora', it:'Distributore', pt:'Máquina de venda', fr:'Distributeur', de:'Automat'}
};
const DIRS = {
  en:['north','northeast','east','southeast','south','southwest','west','northwest'],
  es:['norte','noreste','este','sureste','sur','suroeste','oeste','noroeste'],
  it:['nord','nord-est','est','sud-est','sud','sud-ovest','ovest','nord-ovest'],
  pt:['norte','nordeste','leste','sudeste','sul','sudoeste','oeste','noroeste'],
  fr:['nord','nord-est','est','sud-est','sud','sud-ouest','ouest','nord-ouest'],
  de:['Norden','Nordosten','Osten','Südosten','Süden','Südwesten','Westen','Nordwesten']
};
const VOICE_LANG = {en:'en-US', es:'es-ES', it:'it-IT', pt:'pt-BR', fr:'fr-FR', de:'de-DE'};
const OVERPASS = ['https://overpass-api.de/api/interpreter', 'https://overpass.private.coffee/api/interpreter'];

const nl = k => (NX[k] && (NX[k][S.lang] || NX[k].en)) || '';
const nf = (k, o) => Object.entries(o).reduce((s, [a, b]) => s.split('{' + a + '}').join(b), nl(k));
const NEAR = {pos:null, watch:null, heading:null, arrived:{}, map:null, layer:null, lastCat:null, stations:[], geo:{}};
try { NEAR.geo = JSON.parse(localStorage.getItem('arly-geo') || '{}'); } catch (e) {}

function distM(a, b) {
  const R = 6371000, t = x => x * Math.PI / 180;
  const dLat = t(b.lat - a.lat), dLon = t(b.lon - a.lon);
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(t(a.lat)) * Math.cos(t(b.lat)) * Math.sin(dLon / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}
function bearing(a, b) {
  const t = x => x * Math.PI / 180, d = x => x * 180 / Math.PI;
  const y = Math.sin(t(b.lon - a.lon)) * Math.cos(t(b.lat));
  const x = Math.cos(t(a.lat)) * Math.sin(t(b.lat)) - Math.sin(t(a.lat)) * Math.cos(t(b.lat)) * Math.cos(t(b.lon - a.lon));
  return (d(Math.atan2(y, x)) + 360) % 360;
}
const dirWord = deg => (DIRS[S.lang] || DIRS.en)[Math.round(deg / 45) % 8];
const fmtDist = m => m < 1000 ? Math.round(m / 10) * 10 + ' m' : (m / 1000).toFixed(1) + ' km';
const walkMin = m => Math.max(1, Math.round(m / 75));
const walkURL = (lat, lon) => `https://www.google.com/maps/dir/?api=1&destination=${lat},${lon}&travelmode=walking`;

function dayStops() {
  try { const T = getTrip(); const d = T.days[S.day] || T.days[0]; return {T, d, list: (d.i || []).filter(x => x[5])}; } catch (e) { return {list: []}; }
}
const idxKey = () => `arly-near-${S.trip}-${S.day}`;
const getIdx = () => { try { return +(localStorage.getItem(idxKey()) || 0); } catch (e) { return 0; } };
const setIdx = n => { try { localStorage.setItem(idxKey(), String(n)); } catch (e) {} };

async function geocode(q, name) {
  if (NEAR.geo[q]) return NEAR.geo[q];
  const tries = [q, name ? name + ', Japan' : null].filter(Boolean);
  for (const t of tries) {
    try {
      const r = await fetch('https://nominatim.openstreetmap.org/search?format=jsonv2&limit=1&countrycodes=jp&accept-language=en&q=' + encodeURIComponent(t), {headers: {'Accept': 'application/json'}});
      if (!r.ok) continue;
      const a = await r.json();
      if (a && a[0]) { const g = {lat: +a[0].lat, lon: +a[0].lon}; NEAR.geo[q] = g; try { localStorage.setItem('arly-geo', JSON.stringify(NEAR.geo)); } catch (e) {} return g; }
    } catch (e) {}
    await new Promise(r => setTimeout(r, 1100));
  }
  return null;
}

async function overpass(body) {
  let lastErr;
  for (const url of OVERPASS) {
    try {
      const r = await fetch(url, {method: 'POST', body: 'data=' + encodeURIComponent(body), headers: {'Content-Type': 'application/x-www-form-urlencoded'}});
      if (r.ok) return (await r.json()).elements || [];
      lastErr = new Error('HTTP ' + r.status);
    } catch (e) { lastErr = e; }
  }
  throw lastErr;
}

function placeName(el) {
  const t = el.tags || {};
  const nm = t['name:' + S.lang] || t['name:en'] || t.brand_en || t['brand:en'] || t.name || t.brand || '';
  const kind = t.amenity || t.shop || '';
  const label = TYPE_NAME[kind] ? (TYPE_NAME[kind][S.lang] || TYPE_NAME[kind].en) : kind;
  return {nm, label};
}
function isForeignCardATM(el) {
  const t = el.tags || {}; const s = [t.name, t['name:en'], t.brand, t['brand:en'], t.operator].join(' ');
  return /seven|セブン|7-eleven|ゆうちょ|japan post|郵便/i.test(s) || t.amenity === 'post_office';
}

function ensureMap(center) {
  if (!window.L) return null;
  const el = document.getElementById('nearMap'); if (!el) return null;
  el.hidden = false;
  if (!NEAR.map) {
    NEAR.map = L.map(el, {zoomControl: true, attributionControl: true}).setView([center.lat, center.lon], 16);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {maxZoom: 19, attribution: '© OpenStreetMap contributors'}).addTo(NEAR.map);
    NEAR.layer = L.layerGroup().addTo(NEAR.map);
  }
  return NEAR.map;
}
function drawMap(points) {
  if (!NEAR.pos) return;
  const map = ensureMap(NEAR.pos); if (!map) return;
  NEAR.layer.clearLayers();
  L.circleMarker([NEAR.pos.lat, NEAR.pos.lon], {radius: 8, color: '#fff', weight: 3, fillColor: '#2f6fed', fillOpacity: 1}).addTo(NEAR.layer);
  const b = [[NEAR.pos.lat, NEAR.pos.lon]];
  points.slice(0, 15).forEach((p, i) => { L.marker([p.lat, p.lon], {title: p.title}).bindPopup(`${i + 1}. ${esc(p.title)}`).addTo(NEAR.layer); b.push([p.lat, p.lon]); });
  map.fitBounds(b, {padding: [24, 24], maxZoom: 17});
  setTimeout(() => map.invalidateSize(), 50);
}

async function searchCat(k, fallback) {
  const c = CATS.find(x => x.k === k); if (!c) return;
  NEAR.lastCat = k;
  document.querySelectorAll('[data-nearcat]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.nearcat === k)));
  const out = document.getElementById('nearResults'), msg = document.getElementById('nearMsg');
  if (!NEAR.pos) { msg.textContent = nl('needLoc'); return; }
  msg.textContent = nl('searching'); out.innerHTML = '';
  const {lat, lon} = NEAR.pos;
  const q = `[out:json][timeout:20];(${c.q.split(';').filter(Boolean).map(s => s + `(around:${c.r},${lat},${lon});`).join('')});out center 60;`;
  try {
    const els = await overpass(q);
    let items = els.map(e => ({e, lat: e.lat ?? e.center?.lat, lon: e.lon ?? e.center?.lon})).filter(x => x.lat != null)
      .map(x => ({...x, d: distM(NEAR.pos, x), b: bearing(NEAR.pos, x)})).sort((a, b) => a.d - b.d).slice(0, 20);
    if (!items.length) {
      if (k === 'trash' && !fallback) { msg.textContent = nl('trashFallback'); return searchMany(['konbini', 'vending']); }
      msg.textContent = nf('none', {m: c.r}); drawMap([]); return;
    }
    msg.textContent = fallback ? nl('trashFallback') : '';
    renderResults(items, k);
  } catch (e) { msg.textContent = nl('error'); }
}
async function searchMany(keys) {
  const {lat, lon} = NEAR.pos; const out = document.getElementById('nearResults');
  const parts = keys.map(k => CATS.find(c => c.k === k)).flatMap(c => c.q.split(';').filter(Boolean).map(s => s + `(around:${c.r},${lat},${lon});`));
  try {
    const els = await overpass(`[out:json][timeout:20];(${parts.join('')});out center 60;`);
    const items = els.map(e => ({e, lat: e.lat ?? e.center?.lat, lon: e.lon ?? e.center?.lon})).filter(x => x.lat != null)
      .map(x => ({...x, d: distM(NEAR.pos, x), b: bearing(NEAR.pos, x)})).sort((a, b) => a.d - b.d).slice(0, 20);
    if (!items.length) { out.innerHTML = ''; document.getElementById('nearMsg').textContent = nf('none', {m: 800}); return; }
    renderResults(items, 'trash');
  } catch (e) { document.getElementById('nearMsg').textContent = nl('error'); }
}
function renderResults(items, k) {
  const out = document.getElementById('nearResults');
  const pts = [];
  out.innerHTML = items.map((x, i) => {
    const {nm, label} = placeName(x.e);
    const title = nm ? `${nm}` : label;
    pts.push({lat: x.lat, lon: x.lon, title});
    const card = k === 'atm' && isForeignCardATM(x.e) ? ` <span class="tagok">${nl('cardOk')}</span>` : '';
    return `<div class="nr"><div class="nr-n">${i + 1}</div><div class="nr-b"><b>${esc(title)}</b>${nm && label ? `<small>${esc(label)}</small>` : ''}${card}<div class="nr-d">${fmtDist(x.d)} · ${esc(dirWord(x.b))} · ${nf('walk', {n: walkMin(x.d)})}</div></div><a class="nr-go" href="${walkURL(x.lat, x.lon)}" target="_blank" rel="noopener">${nl('go')}</a></div>`;
  }).join('') + (k === 'trash' && NEAR.pos ? `<p class="muted" style="margin-top:10px"><a href="https://www.openstreetmap.org/edit#map=19/${NEAR.pos.lat}/${NEAR.pos.lon}" target="_blank" rel="noopener">${nl('addOsm')}</a></p>` : '');
  drawMap(pts);
}

async function loadStations() {
  if (!NEAR.pos) return;
  const el = document.getElementById('nearStations');
  try {
    const {lat, lon} = NEAR.pos;
    const els = await overpass(`[out:json][timeout:20];(node["railway"="station"](around:1500,${lat},${lon});node["station"="subway"](around:1500,${lat},${lon}););out 20;`);
    const seen = new Set();
    NEAR.stations = els.map(e => ({e, lat: e.lat, lon: e.lon, d: distM(NEAR.pos, e), b: bearing(NEAR.pos, e)}))
      .sort((a, b) => a.d - b.d).filter(x => { const n = x.e.tags?.name || ''; if (seen.has(n)) return false; seen.add(n); return true; }).slice(0, 3);
    el.innerHTML = NEAR.stations.length ? `<span class="fl">${nl('stations')}</span>` + NEAR.stations.map(x => {
      const t = x.e.tags || {}; const en = t['name:en'] || ''; const ja = t.name || '';
      return `<div class="nr"><div class="nr-n">🚉</div><div class="nr-b"><b>${esc(en || ja)}</b>${en && ja ? `<small lang="ja">${esc(ja)}</small>` : ''}<div class="nr-d">${fmtDist(x.d)} · ${esc(dirWord(x.b))} · ${nf('walk', {n: walkMin(x.d)})}</div></div><a class="nr-go" href="${walkURL(x.lat, x.lon)}" target="_blank" rel="noopener">${nl('go')}</a></div>`;
    }).join('') : '';
  } catch (e) { el.innerHTML = ''; }
}

async function renderNext() {
  const box = document.getElementById('nearNext'); if (!box) return;
  const {list} = dayStops(); let i = getIdx();
  if (!list.length) { box.innerHTML = ''; return; }
  if (i >= list.length) { box.innerHTML = `<p class="big-done">${nl('done')}</p><div class="row"><button class="ghost" data-nearidx="-1">${nl('back')}</button></div>`; return; }
  const [t, n, j, h, note, q] = list[i];
  const navLink = 'https://www.google.com/maps/dir/?api=1&destination=' + encodeURIComponent(q) + '&travelmode=transit';
  let live = '';
  if (NEAR.pos) {
    const g = NEAR.geo[q];
    if (g) {
      const d = distM(NEAR.pos, g), b = bearing(NEAR.pos, g);
      const rot = NEAR.heading == null ? b : (b - NEAR.heading + 360) % 360;
      live = `<div class="live"><div class="arrow" style="transform:rotate(${rot}deg)" aria-hidden="true">➤</div><div><div class="ldist">${fmtDist(d)}</div><div>${esc(nf('head', {d: dirWord(b)}))} · ${d > 2500 ? esc(nl('far')) : esc(nf('walk', {n: walkMin(d)}))}</div></div></div>`;
      if (d < 50 && !NEAR.arrived[q]) { NEAR.arrived[q] = 1; speak(nf('arrived', {s: n})); if (navigator.vibrate) navigator.vibrate([200, 100, 200]); live += `<p class="arr">${esc(nf('arrived', {s: n}))}</p>`; }
    } else {
      live = `<p class="muted">${nl('findingPlace')}</p>`;
      geocode(q, n).then(g2 => { if (g2) renderNext(); else { const p = box.querySelector('.live-wait'); if (p) p.textContent = nl('noPlace'); } });
      live = `<p class="muted live-wait">${nl('findingPlace')}</p>`;
    }
  }
  let T0 = {}; try { T0 = getTrip(); } catch (e) {}
  box.innerHTML = `<p class="muted" style="margin:0 0 6px"><a href="#trips">${esc(nf('from', {p: T0.name || '', d: S.day + 1}))}</a></p><span class="fl">${nl('next')} · ${i + 1}/${list.length}</span><h3 style="margin:2px 0">${esc(n)}</h3>${j || h ? `<div class="sc-h" lang="ja">${esc(j || h)}</div>` : ''}${live}
  <button class="navbtn" id="nearAskAI" style="width:100%;border:0">🤖 ${nl('ask')}<small class="nb-s">${esc(nl('aiP'))}</small></button>
  <a class="ghost gmapsbtn" href="${navLink}" target="_blank" rel="noopener">${hl(HX.gmaps)}</a>
  <div class="row" style="margin-top:8px"><button class="ghost" id="nearSay">${nl('sayIt')}</button><button class="ghost" data-nearidx="1">${nl('here')}</button>${i > 0 ? `<button class="ghost" data-nearidx="-1">${nl('back')}</button>` : ''}</div>
  <div class="row" style="margin-top:8px"><button class="ghost" id="nearLost">${nl('lost')}</button>${NEAR.pos && 'DeviceOrientationEvent' in window && NEAR.heading == null ? `<button class="ghost" id="nearCompass">${nl('compass')}</button>` : ''}</div>`;
}

function speak(text) {
  try {
    if (!('speechSynthesis' in window)) return;
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text); u.lang = VOICE_LANG[S.lang] || 'en-US';
    const v = speechSynthesis.getVoices().find(x => x.lang && x.lang.toLowerCase().startsWith(u.lang.slice(0, 2).toLowerCase()));
    if (v) u.voice = v; speechSynthesis.speak(u);
  } catch (e) {}
}

function onPos(p) {
  NEAR.pos = {lat: p.coords.latitude, lon: p.coords.longitude, acc: p.coords.accuracy};
  const st = document.getElementById('nearStatus'); if (st) st.textContent = nf('located', {m: Math.round(p.coords.accuracy)});
  renderNext();
  if (!NEAR.stationsAt || distM(NEAR.stationsAt, NEAR.pos) > 300) { NEAR.stationsAt = {...NEAR.pos}; loadStations(); }
}

function locate() {
  const st = document.getElementById('nearStatus');
  if (!('geolocation' in navigator)) { st.textContent = nl('noGeo'); return; }
  st.textContent = nl('locating');
  try {
    if (NEAR.watch != null) navigator.geolocation.clearWatch(NEAR.watch);
    NEAR.watch = navigator.geolocation.watchPosition(onPos, err => { st.textContent = err.code === 1 ? nl('denied') : nl('noGeo'); }, {enableHighAccuracy: true, maximumAge: 5000, timeout: 20000});
  } catch (e) { st.textContent = nl('noGeo'); }
}

async function enableCompass() {
  try {
    if (typeof DeviceOrientationEvent !== 'undefined' && typeof DeviceOrientationEvent.requestPermission === 'function') {
      const r = await DeviceOrientationEvent.requestPermission(); if (r !== 'granted') return;
    }
    const h = e => { const hd = e.webkitCompassHeading != null ? e.webkitCompassHeading : (e.absolute && e.alpha != null ? 360 - e.alpha : null); if (hd != null) { NEAR.heading = hd; const a = document.querySelector('#nearNext .arrow'); if (a) renderNextArrow(); } };
    addEventListener('deviceorientationabsolute', h, true); addEventListener('deviceorientation', h, true);
    const st = document.getElementById('nearStatus'); if (st) st.textContent = nl('compassOn');
  } catch (e) {}
}
let arrowTick = 0;
function renderNextArrow() { const now = Date.now(); if (now - arrowTick < 250) return; arrowTick = now; renderNext(); }

function lostCard() {
  const {list} = dayStops(); const i = getIdx(); if (!list[i]) return;
  const [t, n, j, h, note, q] = list[i];
  const addr = String(q || '');
  showBig([`ここに行きたいです。${j ? '\n' + j : ''}`, j ? `${n}\n${addr}` : addr, 'Koko ni ikitai desu.', nl('wantGo')]);
}

function sayWay() {
  const {list} = dayStops(); const i = getIdx(); const s = list[i]; if (!s) return;
  const g = NEAR.geo[s[5]];
  if (NEAR.pos && g) { const d = distM(NEAR.pos, g), b = bearing(NEAR.pos, g); speak(`${nl('next')}: ${s[1]}. ${fmtDist(d).replace(' m', ' ' + nl('m'))}. ${nf('head', {d: dirWord(b)})}. ${d > 2500 ? nl('far') : nf('walk', {n: walkMin(d)})}.`); }
  else speak(`${nl('next')}: ${s[1]}.`);
}

let aiBusy = false;
async function askGuide(q) {
  const out = document.getElementById('aiOut'); if (aiBusy) return;
  const ai = await (window.claude?.use ? window.claude.use('sample') : Promise.resolve(null));
  if (!ai) { out.innerHTML = `<p class="muted">${nl('aiOff')}</p>`; return; }
  aiBusy = true; out.innerHTML = `<p class="muted">${nl('thinking')}</p>`;
  const {list} = dayStops(); const s = list[getIdx()];
  const ctx = {
    language: LANG_NAME[S.lang] || 'English',
    location: NEAR.pos ? {lat: +NEAR.pos.lat.toFixed(5), lon: +NEAR.pos.lon.toFixed(5), accuracy_m: Math.round(NEAR.pos.acc || 0)} : 'unknown (location off)',
    nearest_stations: NEAR.stations.map(x => ({name: x.e.tags?.['name:en'] || x.e.tags?.name, japanese: x.e.tags?.name, distance_m: Math.round(x.d), direction: DIRS.en[Math.round(x.b / 45) % 8]})),
    next_stop: s ? {name: s[1], japanese: s[2] || s[3] || '', address_or_search: s[5], note: s[4]} : null,
    next_stop_distance_m: s && NEAR.pos && NEAR.geo[s[5]] ? Math.round(distM(NEAR.pos, NEAR.geo[s[5]])) : null
  };
  const prompt = `You are a calm, friendly walking guide inside the Arly Diaries Japan travel app, helping a solo traveler who is not good with directions. Reply in ${ctx.language}.
Context (JSON): ${JSON.stringify(ctx)}
Traveler asks: ${String(q).slice(0, 500)}
Rules: Give 3 to 6 short numbered steps they can follow right now. Use the nearest stations, distances and compass directions from the context. Mention exit numbers or line colors only if you are confident; otherwise tell them to check the station's exit signs or ask staff. Never invent a precise exit, platform or schedule. If location is unknown, say so and help from the next stop's address. Keep it under 90 words.
Also give one short polite Japanese sentence they could show or say to staff about this situation.
Return only JSON: {"steps":["..."],"japanese":"","hiragana":"","romaji":"","meaning":""}`;
  try {
    const r = await ai.json(prompt, {modelTier: 'default', fast: true});
    const steps = Array.isArray(r?.steps) ? r.steps : [];
    out.innerHTML = `<ol class="aisteps">${steps.map(x => `<li>${esc(String(x).replace(/^\s*\d+[.)]\s*/, ''))}</li>`).join('')}</ol>` +
      (r?.japanese ? `<div class="sc"><span class="fl">${nl('saySt')}</span><div class="sc-j" lang="ja">${esc(r.japanese)}</div><div class="sc-h">${esc(r.hiragana || '')}</div><div class="sc-r">${esc(r.romaji || '')}</div><div class="sc-m">${esc(r.meaning || '')}</div><div class="row"><button class="ghost spk" data-say="${esc(r.japanese)}">${hl(HX.play)}</button><button class="ghost" data-big="${esc(JSON.stringify([r.japanese, r.hiragana || '', r.romaji || '', r.meaning || '']))}">${hl(HX.big)}</button></div></div>` : '') +
      `<p class="sample">${nl('aiWarn')}</p>`;
    speak(steps.join('. '));
  } catch (e) { out.innerHTML = `<p class="muted">${nl('aiFail')}</p>`; }
  aiBusy = false;
}
const LANG_NAME = {en: 'English', es: 'Spanish', it: 'Italian', pt: 'Brazilian Portuguese', fr: 'French', de: 'German'};

function renderNear() {
  const v = document.getElementById('near'); if (!v) return;
  const web = !!window.ARLY_WEB;
  v.querySelector('.wrap').innerHTML = `
  <h2 style="font-size:38px">${nl('title')}</h2><p class="muted">${nl('intro')}</p>
  <div class="card"><button id="nearLocate" class="bigbtn">${nl('locate')}</button><p class="muted" id="nearStatus" role="status" style="margin:8px 0 0">${web ? '' : nl('noGeo')}</p><div id="nearStations"></div></div>
  <div class="card" id="nearNext"></div>
  <div class="card"><h3 style="font-size:24px">🤖 ${nl('aiH')}</h3><p class="muted">${nl('aiP')}</p>
   <div class="chips">${['q1', 'q2', 'q3'].map(k => `<button data-aiq="${k}">${nl(k)}</button>`).join('')}</div>
   <textarea class="fbt" id="aiQ" placeholder="${esc(nl('aiPh'))}"></textarea><button id="aiAsk" style="margin-top:8px">${nl('ask')}</button><div id="aiOut" role="status" style="margin-top:10px"></div></div>
  <div class="card"><h3 style="font-size:24px">${nl('find')}</h3><p class="muted">${nl('findP')}</p>
   <div class="chips">${CATS.map(c => `<button data-nearcat="${c.k}" aria-pressed="${NEAR.lastCat === c.k}">${c.i} ${esc(c.n[S.lang] || c.n.en)}</button>`).join('')}</div>
   <p class="muted" id="nearMsg" role="status"></p><div id="nearMap" hidden></div><div id="nearResults"></div>
   <p class="sample" style="margin-top:10px">Map data © <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap contributors</a></p></div>`;
  if (NEAR.map) { NEAR.map.remove(); NEAR.map = null; }
  renderNext();
  if (NEAR.pos) { onPos({coords: {latitude: NEAR.pos.lat, longitude: NEAR.pos.lon, accuracy: NEAR.pos.acc}}); if (NEAR.lastCat) searchCat(NEAR.lastCat); }
}

document.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  if (b.id === 'nearLocate') locate();
  else if (b.dataset.nearcat) searchCat(b.dataset.nearcat);
  else if (b.dataset.nearidx) { const {list} = dayStops(); setIdx(Math.max(0, Math.min(list.length, getIdx() + +b.dataset.nearidx))); renderNext(); }
  else if (b.id === 'nearAskAI') { const t = document.getElementById('aiQ'); const q = nl('q2'); if (t) { t.value = q; t.scrollIntoView({behavior: 'smooth', block: 'center'}); } askGuide(q); }
  else if (b.id === 'nearSay') sayWay();
  else if (b.id === 'nearLost') lostCard();
  else if (b.id === 'nearCompass') enableCompass();
  else if (b.dataset.aiq) { const q = nl(b.dataset.aiq); const t = document.getElementById('aiQ'); if (t) t.value = q; askGuide(q); }
  else if (b.id === 'aiAsk') { const t = document.getElementById('aiQ'); if (t && t.value.trim()) askGuide(t.value.trim()); }
});

// "🧭 Take me here" on a Trip stop: open the live AI guide aimed at that stop and start GPS.
window.startGuideTo = function (q) {
  const {list} = dayStops(); const i = list.findIndex(x => x[5] === q);
  if (i >= 0) setIdx(i);
  location.hash = '#near';
  setTimeout(() => {
    const box = document.getElementById('nearNext'); if (box) box.scrollIntoView({behavior: 'smooth', block: 'start'});
    if (!NEAR.pos) locate(); else renderNext();
  }, 250);
};
document.addEventListener('click', e => { const b = e.target.closest('[data-guide]'); if (b) { e.preventDefault(); window.startGuideTo(b.dataset.guide); } });

// ---------- Day route map on the Trip page ----------
const RT = {
  h:{en:'🗺️ See this day on a map', es:'🗺️ Ver este día en el mapa', it:'🗺️ Vedi questo giorno sulla mappa', pt:'🗺️ Ver este dia no mapa', fr:'🗺️ Voir cette journée sur la carte', de:'🗺️ Diesen Tag auf der Karte'},
  load:{en:'Finding the stops…', es:'Buscando las paradas…', it:'Cerco le tappe…', pt:'Procurando as paradas…', fr:'Recherche des étapes…', de:'Suche die Stopps…'},
  miss:{en:'Not on the map: {s}', es:'No están en el mapa: {s}', it:'Non sulla mappa: {s}', pt:'Fora do mapa: {s}', fr:'Pas sur la carte : {s}', de:'Nicht auf der Karte: {s}'},
  gm:{en:'Open the whole walking route in Google Maps ↗', es:'Abrir toda la ruta a pie en Google Maps ↗', it:'Apri tutto il percorso a piedi in Google Maps ↗', pt:'Abrir a rota a pé no Google Maps ↗', fr:'Ouvrir tout l’itinéraire à pied dans Google Maps ↗', de:'Ganze Fußroute in Google Maps öffnen ↗'}
};
const rl = o => o[S.lang] || o.en;
let routeMap = null, routeKey = '', routeOpen = false;
window.renderDayRoute = function () {
  const w = document.getElementById('routeWrap'); if (!w || !window.L) { if (w) w.innerHTML = ''; return; }
  const {list} = dayStops(); const key = S.trip + ':' + S.day;
  if (list.length < 2) { w.innerHTML = ''; return; }
  if (routeMap) { routeMap.remove(); routeMap = null; }
  w.innerHTML = `<details class="sugs" id="routeBox"${routeOpen ? ' open' : ''}><summary>${rl(RT.h)} <small>(${list.length})</small><span class="sg-o">▾</span></summary><div id="routeMap" style="height:320px;border-radius:14px;overflow:hidden"></div><p class="muted" id="routeMsg" style="margin:8px 0 0"></p><a class="ghost gmapsbtn" id="routeGm" target="_blank" rel="noopener" hidden></a></details>`;
  const box = document.getElementById('routeBox');
  box.addEventListener('toggle', () => { routeOpen = box.open; if (box.open) drawRoute(key); });
  routeKey = key; if (routeOpen) drawRoute(key);
};
async function drawRoute(key) {
  const {list} = dayStops(); const msg = document.getElementById('routeMsg'); const el = document.getElementById('routeMap');
  if (!el) return;
  if (!routeMap) {
    routeMap = L.map(el, {zoomControl: true, attributionControl: true}).setView([35.0, 135.76], 12);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {maxZoom: 19, attribution: '© OpenStreetMap'}).addTo(routeMap);
  }
  setTimeout(() => routeMap && routeMap.invalidateSize(), 60);
  const layer = L.layerGroup().addTo(routeMap); const pts = [], miss = [];
  const line = L.polyline([], {color: '#5d7254', weight: 4, dashArray: '6 8', opacity: .85}).addTo(layer);
  if (msg) msg.textContent = rl(RT.load);
  for (let i = 0; i < list.length; i++) {
    if (routeKey !== key) return; // day changed while loading
    const [, n, , , , q] = list[i];
    const g = await geocode(q, n);
    if (!g) { miss.push(n); continue; }
    pts.push({...g, i: i + 1, n});
    L.marker([g.lat, g.lon], {icon: L.divIcon({className: 'rtpin', html: `<b>${i + 1}</b>`, iconSize: [30, 30], iconAnchor: [15, 15]})}).bindPopup(`${i + 1}. ${esc(n)}`).addTo(layer);
    if (pts.length > 1) { line.setLatLngs(pts.map(p => [p.lat, p.lon])); routeMap.fitBounds(pts.map(p => [p.lat, p.lon]), {padding: [30, 30], maxZoom: 16}); }
    else routeMap.setView([g.lat, g.lon], 15);
  }
  if (msg) msg.textContent = miss.length ? nf2(rl(RT.miss), miss.join(', ')) : '';
  const gm = document.getElementById('routeGm');
  if (gm && pts.length > 1) {
    const ll = p => p.lat.toFixed(5) + ',' + p.lon.toFixed(5);
    const mid = pts.slice(1, -1).slice(0, 8).map(ll).join('|');
    gm.href = `https://www.google.com/maps/dir/?api=1&origin=${ll(pts[0])}&destination=${ll(pts[pts.length - 1])}${mid ? '&waypoints=' + encodeURIComponent(mid) : ''}&travelmode=walking`;
    gm.textContent = rl(RT.gm); gm.hidden = false;
  }
}
function nf2(t, s) { return t.replace('{s}', s); }
(() => { const st = document.createElement('style'); st.textContent = '.rtpin{background:#2e251e;color:#fffaf3;border:3px solid #fffaf3;border-radius:50%;display:flex;align-items:center;justify-content:center;font:700 14px/1 Inter,system-ui,sans-serif;box-shadow:0 2px 6px rgba(0,0,0,.35)}#routeBox .leaflet-container{font:inherit}'; document.head.appendChild(st); })();
