// Travel helpers: "Show this to staff" cards, station guide, food & allergy card,
// pronunciation tip and saved phrases. Meanings in en, es, it, pt (Brazil), fr, de.

const STAFF = {
  food: [
    {j:'一人です。', h:'ひとりです。', r:'Hitori desu.', m:{en:'Just one person.', es:'Solo una persona.', it:'Una persona sola.', pt:'Só uma pessoa.', fr:'Une seule personne.', de:'Nur eine Person.'}},
    {j:'おすすめは何ですか。', h:'おすすめは なんですか。', r:'Osusume wa nan desu ka?', m:{en:'What do you recommend?', es:'¿Qué me recomienda?', it:'Cosa mi consiglia?', pt:'O que você recomenda?', fr:'Que me conseillez-vous ?', de:'Was empfehlen Sie?'}},
    {j:'これをお願いします。', h:'これを おねがいします。', r:'Kore o onegai shimasu.', m:{en:'This one, please.', es:'Esto, por favor.', it:'Questo, per favore.', pt:'Este, por favor.', fr:'Celui-ci, s’il vous plaît.', de:'Das hier, bitte.'}},
    {j:'カードは使えますか。', h:'かーどは つかえますか。', r:'Kādo wa tsukaemasu ka?', m:{en:'Can I pay by card?', es:'¿Puedo pagar con tarjeta?', it:'Posso pagare con la carta?', pt:'Posso pagar com cartão?', fr:'Puis-je payer par carte ?', de:'Kann ich mit Karte zahlen?'}},
    {j:'お会計をお願いします。', h:'おかいけいを おねがいします。', r:'Okaikei o onegai shimasu.', m:{en:'The check, please.', es:'La cuenta, por favor.', it:'Il conto, per favore.', pt:'A conta, por favor.', fr:'L’addition, s’il vous plaît.', de:'Die Rechnung, bitte.'}}
  ],
  cafe: [
    {j:'店内で飲みます。', h:'てんないで のみます。', r:'Tennai de nomimasu.', m:{en:'For here, please.', es:'Para tomar aquí.', it:'Da bere qui.', pt:'Para tomar aqui.', fr:'Sur place, s’il vous plaît.', de:'Zum Hiertrinken, bitte.'}},
    {j:'持ち帰りでお願いします。', h:'もちかえりで おねがいします。', r:'Mochikaeri de onegai shimasu.', m:{en:'To go, please.', es:'Para llevar, por favor.', it:'Da portare via, per favore.', pt:'Para viagem, por favor.', fr:'À emporter, s’il vous plaît.', de:'Zum Mitnehmen, bitte.'}},
    {j:'氷なしでお願いします。', h:'こおりなしで おねがいします。', r:'Kōri nashi de onegai shimasu.', m:{en:'No ice, please.', es:'Sin hielo, por favor.', it:'Senza ghiaccio, per favore.', pt:'Sem gelo, por favor.', fr:'Sans glaçons, s’il vous plaît.', de:'Ohne Eis, bitte.'}},
    {j:'カードは使えますか。', h:'かーどは つかえますか。', r:'Kādo wa tsukaemasu ka?', m:{en:'Can I pay by card?', es:'¿Puedo pagar con tarjeta?', it:'Posso pagare con la carta?', pt:'Posso pagar com cartão?', fr:'Puis-je payer par carte ?', de:'Kann ich mit Karte zahlen?'}}
  ],
  temple: [
    {j:'写真を撮ってもいいですか。', h:'しゃしんを とっても いいですか。', r:'Shashin o tottemo ii desu ka?', m:{en:'May I take photos?', es:'¿Puedo tomar fotos?', it:'Posso fare foto?', pt:'Posso tirar fotos?', fr:'Puis-je prendre des photos ?', de:'Darf ich fotografieren?'}},
    {j:'御朱印をお願いします。', h:'ごしゅいんを おねがいします。', r:'Goshuin o onegai shimasu.', m:{en:'A goshuin (temple stamp), please.', es:'Un goshuin (sello del templo), por favor.', it:'Un goshuin (timbro del tempio), per favore.', pt:'Um goshuin (carimbo do templo), por favor.', fr:'Un goshuin (sceau du temple), s’il vous plaît.', de:'Ein Goshuin (Tempelstempel), bitte.'}},
    {j:'入口はどこですか。', h:'いりぐちは どこですか。', r:'Iriguchi wa doko desu ka?', m:{en:'Where is the entrance?', es:'¿Dónde está la entrada?', it:'Dov’è l’ingresso?', pt:'Onde fica a entrada?', fr:'Où est l’entrée ?', de:'Wo ist der Eingang?'}}
  ],
  transit: [
    {j:'何番線ですか。', h:'なんばんせんですか。', r:'Nan-bansen desu ka?', m:{en:'Which platform?', es:'¿Qué andén?', it:'Quale binario?', pt:'Qual plataforma?', fr:'Quel quai ?', de:'Welches Gleis?'}},
    {j:'この切符で乗れますか。', h:'この きっぷで のれますか。', r:'Kono kippu de noremasu ka?', m:{en:'Can I ride with this ticket?', es:'¿Puedo viajar con este boleto?', it:'Posso viaggiare con questo biglietto?', pt:'Posso viajar com este bilhete?', fr:'Puis-je voyager avec ce billet ?', de:'Kann ich mit diesem Ticket fahren?'}},
    {j:'乗り換えはどこですか。', h:'のりかえは どこですか。', r:'Norikae wa doko desu ka?', m:{en:'Where do I transfer?', es:'¿Dónde hago transbordo?', it:'Dove devo cambiare?', pt:'Onde faço a baldeação?', fr:'Où dois-je changer ?', de:'Wo muss ich umsteigen?'}},
    {j:'コインロッカーはどこですか。', h:'こいんろっかーは どこですか。', r:'Koin rokkā wa doko desu ka?', m:{en:'Where are the coin lockers?', es:'¿Dónde están los casilleros?', it:'Dove sono gli armadietti?', pt:'Onde ficam os armários?', fr:'Où sont les consignes ?', de:'Wo sind die Schließfächer?'}}
  ],
  shop: [
    {j:'免税できますか。', h:'めんぜい できますか。', r:'Menzei dekimasu ka?', m:{en:'Can I buy this tax-free?', es:'¿Puedo comprarlo libre de impuestos?', it:'Posso comprarlo tax-free?', pt:'Posso comprar sem imposto?', fr:'Puis-je l’acheter en détaxe ?', de:'Kann ich das steuerfrei kaufen?'}},
    {j:'これはありますか。', h:'これは ありますか。', r:'Kore wa arimasu ka?', m:{en:'Do you have this? (show a photo)', es:'¿Tienen esto? (muestra una foto)', it:'Avete questo? (mostra una foto)', pt:'Vocês têm isto? (mostre uma foto)', fr:'Avez-vous ceci ? (montrez une photo)', de:'Haben Sie das? (Foto zeigen)'}},
    {j:'袋はいりません。', h:'ふくろは いりません。', r:'Fukuro wa irimasen.', m:{en:'I don’t need a bag.', es:'No necesito bolsa.', it:'Non mi serve la busta.', pt:'Não preciso de sacola.', fr:'Je n’ai pas besoin de sac.', de:'Ich brauche keine Tüte.'}}
  ],
  onsen: [
    {j:'タトゥーがあっても入れますか。', h:'たとぅーが あっても はいれますか。', r:'Tatū ga attemo hairemasu ka?', m:{en:'Can I go in if I have a tattoo?', es:'¿Puedo entrar si tengo un tatuaje?', it:'Posso entrare se ho un tatuaggio?', pt:'Posso entrar se tiver tatuagem?', fr:'Puis-je entrer si j’ai un tatouage ?', de:'Darf ich mit Tattoo hinein?'}},
    {j:'タオルはありますか。', h:'たおるは ありますか。', r:'Taoru wa arimasu ka?', m:{en:'Do you have towels?', es:'¿Tienen toallas?', it:'Avete asciugamani?', pt:'Vocês têm toalhas?', fr:'Avez-vous des serviettes ?', de:'Haben Sie Handtücher?'}}
  ],
  hotel: [
    {j:'チェックインをお願いします。', h:'ちぇっくいんを おねがいします。', r:'Chekkuin o onegai shimasu.', m:{en:'I’d like to check in, please.', es:'Quisiera hacer el check-in, por favor.', it:'Vorrei fare il check-in, per favore.', pt:'Gostaria de fazer o check-in, por favor.', fr:'Je voudrais faire le check-in, s’il vous plaît.', de:'Ich möchte bitte einchecken.'}},
    {j:'荷物を預かってもらえますか。', h:'にもつを あずかって もらえますか。', r:'Nimotsu o azukatte moraemasu ka?', m:{en:'Could you keep my luggage?', es:'¿Me pueden guardar el equipaje?', it:'Potete tenermi i bagagli?', pt:'Vocês podem guardar minha bagagem?', fr:'Pouvez-vous garder mes bagages ?', de:'Können Sie mein Gepäck aufbewahren?'}}
  ],
  sight: [
    {j:'チケットはどこで買えますか。', h:'ちけっとは どこで かえますか。', r:'Chiketto wa doko de kaemasu ka?', m:{en:'Where can I buy tickets?', es:'¿Dónde compro las entradas?', it:'Dove posso comprare i biglietti?', pt:'Onde compro os ingressos?', fr:'Où puis-je acheter des billets ?', de:'Wo kann ich Tickets kaufen?'}},
    {j:'トイレはどこですか。', h:'といれは どこですか。', r:'Toire wa doko desu ka?', m:{en:'Where is the restroom?', es:'¿Dónde está el baño?', it:'Dov’è il bagno?', pt:'Onde fica o banheiro?', fr:'Où sont les toilettes ?', de:'Wo ist die Toilette?'}},
    {j:'ゴミ箱はありますか。', h:'ごみばこは ありますか。', r:'Gomibako wa arimasu ka?', m:{en:'Is there a trash can?', es:'¿Hay un bote de basura?', it:'C’è un cestino?', pt:'Tem uma lixeira?', fr:'Y a-t-il une poubelle ?', de:'Gibt es einen Mülleimer?'}}
  ]
};

const STAFF_LABEL = {
  food:{en:'At the restaurant', es:'En el restaurante', it:'Al ristorante', pt:'No restaurante', fr:'Au restaurant', de:'Im Restaurant'},
  cafe:{en:'At the café', es:'En la cafetería', it:'Al bar', pt:'Na cafeteria', fr:'Au café', de:'Im Café'},
  temple:{en:'At the temple or shrine', es:'En el templo o santuario', it:'Al tempio o santuario', pt:'No templo ou santuário', fr:'Au temple ou sanctuaire', de:'Am Tempel oder Schrein'},
  transit:{en:'At the station', es:'En la estación', it:'In stazione', pt:'Na estação', fr:'À la gare', de:'Am Bahnhof'},
  shop:{en:'While shopping', es:'De compras', it:'Fare shopping', pt:'Nas compras', fr:'En boutique', de:'Beim Einkaufen'},
  onsen:{en:'At the onsen', es:'En el onsen', it:'All’onsen', pt:'No onsen', fr:'À l’onsen', de:'Im Onsen'},
  hotel:{en:'At your stay', es:'En tu alojamiento', it:'All’alloggio', pt:'Na hospedagem', fr:'À l’hébergement', de:'In der Unterkunft'},
  sight:{en:'At the sight', es:'En el lugar', it:'Sul posto', pt:'No local', fr:'Sur place', de:'Vor Ort'}
};

const HX = {
  nav:{en:'🧭 Take me here', es:'🧭 Llévame aquí', it:'🧭 Portami qui', pt:'🧭 Me leve até aqui', fr:'🧭 M’y emmener', de:'🧭 Bring mich hin'},
  guideHint:{en:'Live AI guide: step by step from where you are', es:'Guía IA en vivo: paso a paso desde donde estás', it:'Guida IA dal vivo: passo dopo passo da dove sei', pt:'Guia IA ao vivo: passo a passo de onde você está', fr:'Guide IA en direct : pas à pas depuis où vous êtes', de:'Live-KI-Guide: Schritt für Schritt von deinem Standort'},
  gmaps:{en:'🗺️ Directions in Google Maps', es:'🗺️ Ruta en Google Maps', it:'🗺️ Percorso su Google Maps', pt:'🗺️ Rota no Google Maps', fr:'🗺️ Itinéraire dans Google Maps', de:'🗺️ Route in Google Maps'},
  navHint:{en:'Opens Google Maps with directions from where you are now.', es:'Abre Google Maps con la ruta desde donde estás ahora.', it:'Apre Google Maps con il percorso da dove sei ora.', pt:'Abre o Google Maps com a rota de onde você está agora.', fr:'Ouvre Google Maps avec l’itinéraire depuis votre position.', de:'Öffnet Google Maps mit der Route von deinem Standort.'},
  show:{en:'🙋 Show staff', es:'🙋 Mostrar al personal', it:'🙋 Mostra al personale', pt:'🙋 Mostrar à equipe', fr:'🙋 Montrer au personnel', de:'🙋 Dem Personal zeigen'},
  hide:{en:'Hide', es:'Ocultar', it:'Nascondi', pt:'Ocultar', fr:'Masquer', de:'Ausblenden'},
  big:{en:'⛶ Full screen', es:'⛶ Pantalla completa', it:'⛶ Schermo intero', pt:'⛶ Tela cheia', fr:'⛶ Plein écran', de:'⛶ Vollbild'},
  play:{en:'🔊 Play', es:'🔊 Escuchar', it:'🔊 Ascolta', pt:'🔊 Ouvir', fr:'🔊 Écouter', de:'🔊 Abspielen'},
  save:{en:'☆ Save', es:'☆ Guardar', it:'☆ Salva', pt:'☆ Salvar', fr:'☆ Enregistrer', de:'☆ Merken'},
  saved:{en:'★ Saved', es:'★ Guardada', it:'★ Salvata', pt:'★ Salva', fr:'★ Enregistrée', de:'★ Gemerkt'},
  close:{en:'Close', es:'Cerrar', it:'Chiudi', pt:'Fechar', fr:'Fermer', de:'Schließen'},
  turn:{en:'Turn your phone toward the staff member.', es:'Gira el teléfono hacia la persona del personal.', it:'Gira il telefono verso il personale.', pt:'Vire o celular para a pessoa da equipe.', fr:'Tournez votre téléphone vers le membre du personnel.', de:'Dreh dein Handy zum Personal.'},
  stationH:{en:'How to find your platform', es:'Cómo encontrar tu andén', it:'Come trovare il binario', pt:'Como encontrar sua plataforma', fr:'Trouver votre quai', de:'So findest du dein Gleis'},
  myH:{en:'My saved phrases', es:'Mis frases guardadas', it:'Le mie frasi salvate', pt:'Minhas frases salvas', fr:'Mes phrases enregistrées', de:'Meine gemerkten Sätze'},
  myEmpty:{en:'Tap ☆ Save on any phrase to keep it here for quick practice.', es:'Toca ☆ Guardar en cualquier frase para tenerla aquí y practicar.', it:'Tocca ☆ Salva su una frase per tenerla qui e ripassarla.', pt:'Toque em ☆ Salvar em qualquer frase para guardá-la aqui e praticar.', fr:'Touchez ☆ Enregistrer sur une phrase pour la garder ici et vous entraîner.', de:'Tippe bei einem Satz auf ☆ Merken, um ihn hier zum Üben zu speichern.'},
  remove:{en:'Remove', es:'Quitar', it:'Rimuovi', pt:'Remover', fr:'Retirer', de:'Entfernen'},
  allH:{en:'Food & allergy card', es:'Tarjeta de comida y alergias', it:'Scheda cibo e allergie', pt:'Cartão de comida e alergias', fr:'Carte repas et allergies', de:'Essens- und Allergiekarte'},
  allP:{en:'Pick what you can’t eat. Show the Japanese card to staff before you order.', es:'Elige lo que no puedes comer. Muestra la tarjeta en japonés al personal antes de pedir.', it:'Scegli cosa non puoi mangiare. Mostra la scheda in giapponese al personale prima di ordinare.', pt:'Escolha o que você não pode comer. Mostre o cartão em japonês à equipe antes de pedir.', fr:'Choisissez ce que vous ne pouvez pas manger. Montrez la carte en japonais au personnel avant de commander.', de:'Wähle, was du nicht essen darfst. Zeig dem Personal die japanische Karte vor dem Bestellen.'},
  allNote:{en:'A card helps, but cross-contamination can still happen. With a severe allergy, carry your medication and confirm every dish.', es:'La tarjeta ayuda, pero puede haber contaminación cruzada. Si tu alergia es grave, lleva tu medicamento y confirma cada plato.', it:'La scheda aiuta, ma la contaminazione crociata può succedere. Con un’allergia grave, porta i tuoi farmaci e conferma ogni piatto.', pt:'O cartão ajuda, mas pode haver contaminação cruzada. Se sua alergia for grave, leve seu medicamento e confirme cada prato.', fr:'La carte aide, mais une contamination croisée reste possible. En cas d’allergie grave, gardez vos médicaments et vérifiez chaque plat.', de:'Die Karte hilft, aber Kreuzkontamination ist möglich. Bei schwerer Allergie: Medikamente dabeihaben und jedes Gericht bestätigen lassen.'},
  allPick:{en:'Choose at least one item above.', es:'Elige al menos una opción arriba.', it:'Scegli almeno una voce sopra.', pt:'Escolha pelo menos um item acima.', fr:'Choisissez au moins un élément ci-dessus.', de:'Wähle oben mindestens einen Punkt.'},
  allergies:{en:'Allergies', es:'Alergias', it:'Allergie', pt:'Alergias', fr:'Allergies', de:'Allergien'},
  diet:{en:'I don’t eat', es:'No como', it:'Non mangio', pt:'Não como', fr:'Je ne mange pas', de:'Ich esse nicht'}
};

const STATION_TIPS = {
  en:['Each line has a color and a letter. Stations have codes like G09 (Ginza Line, station 9), so you can follow them without reading kanji.','Platforms are numbered (〜番線, -bansen). Check the platform and the direction sign (〜方面, -hōmen, “toward…”).','Big stations have many exits, like A1 or 南口 (south exit). Pick your exit in Google Maps before you leave the gates.','Lost? Show “何番線ですか” to station staff with your destination on screen.'],
  es:['Cada línea tiene un color y una letra. Las estaciones tienen códigos como G09 (línea Ginza, estación 9), así puedes seguirlas sin leer kanji.','Los andenes van numerados (〜番線, -bansen). Revisa el andén y el letrero de dirección (〜方面, -hōmen, “hacia…”).','Las estaciones grandes tienen muchas salidas, como A1 o 南口 (salida sur). Elige tu salida en Google Maps antes de pasar los torniquetes.','¿Perdido? Muestra “何番線ですか” al personal de la estación con tu destino en pantalla.'],
  it:['Ogni linea ha un colore e una lettera. Le stazioni hanno codici come G09 (linea Ginza, stazione 9), così puoi seguirle senza leggere i kanji.','I binari sono numerati (〜番線, -bansen). Controlla il binario e il cartello della direzione (〜方面, -hōmen, “verso…”).','Le grandi stazioni hanno molte uscite, come A1 o 南口 (uscita sud). Scegli l’uscita su Google Maps prima dei tornelli.','Perso? Mostra “何番線ですか” al personale con la tua destinazione sullo schermo.'],
  pt:['Cada linha tem uma cor e uma letra. As estações têm códigos como G09 (linha Ginza, estação 9), então dá para segui-las sem ler kanji.','As plataformas são numeradas (〜番線, -bansen). Confira a plataforma e a placa de direção (〜方面, -hōmen, “sentido…”).','Estações grandes têm muitas saídas, como A1 ou 南口 (saída sul). Escolha a saída no Google Maps antes de passar pelas catracas.','Perdido? Mostre “何番線ですか” à equipe da estação com o destino na tela.'],
  fr:['Chaque ligne a une couleur et une lettre. Les gares ont des codes comme G09 (ligne Ginza, station 9) : vous pouvez les suivre sans lire les kanji.','Les quais sont numérotés (〜番線, -bansen). Vérifiez le quai et le panneau de direction (〜方面, -hōmen, « vers… »).','Les grandes gares ont beaucoup de sorties, comme A1 ou 南口 (sortie sud). Choisissez votre sortie sur Google Maps avant les portiques.','Perdu ? Montrez « 何番線ですか » au personnel avec votre destination à l’écran.'],
  de:['Jede Linie hat eine Farbe und einen Buchstaben. Stationen haben Codes wie G09 (Ginza-Linie, Station 9), so findest du dich ohne Kanji zurecht.','Gleise sind nummeriert (〜番線, -bansen). Achte auf das Gleis und das Richtungsschild (〜方面, -hōmen, „Richtung…“).','Große Bahnhöfe haben viele Ausgänge, z. B. A1 oder 南口 (Südausgang). Wähle deinen Ausgang in Google Maps, bevor du durch die Sperre gehst.','Verlaufen? Zeig dem Personal „何番線ですか“ mit deinem Ziel auf dem Bildschirm.']
};

const PRON = {
  en:{t:'How to read romaji', b:'Japanese has five vowels and they never change: a as in “father”, i as in “see”, u as in “food” (short), e as in “get”, o as in “go” (short). A line over a vowel (ō, ū) means hold it a little longer.'},
  es:{t:'Ventaja para hispanohablantes', b:'Las cinco vocales japonesas (a, i, u, e, o) suenan casi igual que en español. Lee el romaji como si fuera español y sonarás natural. Una rayita encima (ō, ū) significa alargar un poco la vocal. Ojo: la “j” suena como “ll” en “llave” y la “r” es suave, como en “pero”.'},
  it:{t:'Un vantaggio per chi parla italiano', b:'Le cinque vocali giapponesi (a, i, u, e, o) suonano quasi come in italiano. Leggi il romaji come se fosse italiano e suonerai naturale. Un trattino sopra (ō, ū) vuol dire allungare un po’ la vocale. Attenzione: “ch” si legge come in “ciao”, “j” come in “giro” e “sh” come “sc” in “scena”.'},
  pt:{t:'Vantagem para quem fala português', b:'As cinco vogais japonesas (a, i, u, e, o) soam quase como em português, mas sempre abertas e curtas, nunca nasais. Leia o romaji como em português e você vai soar natural. Um tracinho em cima (ō, ū) significa alongar um pouco a vogal. Atenção: “r” é suave como em “caro”, e “j” soa como “dj”.'},
  fr:{t:'Lire le romaji', b:'Le japonais a cinq voyelles qui ne changent jamais : a comme dans « papa », i comme dans « lit », u proche de « ou », e comme dans « été », o comme dans « mot ». Un trait au-dessus (ō, ū) signifie qu’on allonge un peu la voyelle. « sh » se lit « ch », « ch » se lit « tch » et « j » se lit « dj ».'},
  de:{t:'Romaji richtig lesen', b:'Die fünf japanischen Vokale (a, i, u, e, o) klingen fast wie im Deutschen. Ein Strich darüber (ō, ū) bedeutet: etwas länger sprechen. Achtung: „sh“ wie „sch“, „ch“ wie „tsch“, „j“ wie „dsch“, „z“ wie ein weiches „s“ und „y“ wie „j“.'}
};

const ALLERGENS = [
  {k:'peanut', j:'落花生（ピーナッツ）', h:'らっかせい（ぴーなっつ）', r:'rakkasei (pīnattsu)', m:{en:'peanuts', es:'cacahuates', it:'arachidi', pt:'amendoim', fr:'arachides', de:'Erdnüsse'}},
  {k:'nuts', j:'ナッツ類', h:'なっつるい', r:'nattsu-rui', m:{en:'tree nuts', es:'frutos secos', it:'frutta a guscio', pt:'castanhas e nozes', fr:'fruits à coque', de:'Schalenfrüchte'}},
  {k:'shell', j:'えび・かに', h:'えび・かに', r:'ebi, kani', m:{en:'shrimp & crab', es:'camarón y cangrejo', it:'gamberi e granchio', pt:'camarão e caranguejo', fr:'crevettes et crabe', de:'Garnelen & Krabben'}},
  {k:'fish', j:'魚', h:'さかな', r:'sakana', m:{en:'fish', es:'pescado', it:'pesce', pt:'peixe', fr:'poisson', de:'Fisch'}},
  {k:'egg', j:'卵', h:'たまご', r:'tamago', m:{en:'eggs', es:'huevo', it:'uova', pt:'ovo', fr:'œufs', de:'Eier'}},
  {k:'milk', j:'乳製品', h:'にゅうせいひん', r:'nyūseihin', m:{en:'dairy', es:'lácteos', it:'latticini', pt:'laticínios', fr:'produits laitiers', de:'Milchprodukte'}},
  {k:'wheat', j:'小麦', h:'こむぎ', r:'komugi', m:{en:'wheat (gluten)', es:'trigo (gluten)', it:'grano (glutine)', pt:'trigo (glúten)', fr:'blé (gluten)', de:'Weizen (Gluten)'}},
  {k:'soba', j:'そば', h:'そば', r:'soba', m:{en:'buckwheat (soba)', es:'trigo sarraceno (soba)', it:'grano saraceno (soba)', pt:'trigo-sarraceno (soba)', fr:'sarrasin (soba)', de:'Buchweizen (Soba)'}},
  {k:'soy', j:'大豆', h:'だいず', r:'daizu', m:{en:'soy', es:'soya', it:'soia', pt:'soja', fr:'soja', de:'Soja'}},
  {k:'sesame', j:'ごま', h:'ごま', r:'goma', m:{en:'sesame', es:'ajonjolí', it:'sesamo', pt:'gergelim', fr:'sésame', de:'Sesam'}}
];

const DIETS = [
  {k:'veg', j:'ベジタリアンです。肉と魚は食べられません。', h:'べじたりあんです。にくと さかなは たべられません。', r:'Bejitarian desu. Niku to sakana wa taberaremasen.', m:{en:'vegetarian', es:'vegetariano/a', it:'vegetariano/a', pt:'vegetariano/a', fr:'végétarien(ne)', de:'vegetarisch'}},
  {k:'vegan', j:'ヴィーガンです。肉、魚、卵、乳製品は食べられません。', h:'ゔぃーがんです。にく、さかな、たまご、にゅうせいひんは たべられません。', r:'Vīgan desu. Niku, sakana, tamago, nyūseihin wa taberaremasen.', m:{en:'vegan', es:'vegano/a', it:'vegano/a', pt:'vegano/a', fr:'végane', de:'vegan'}},
  {k:'pork', j:'豚肉は食べられません。', h:'ぶたにくは たべられません。', r:'Butaniku wa taberaremasen.', m:{en:'no pork', es:'sin cerdo', it:'niente maiale', pt:'sem carne de porco', fr:'pas de porc', de:'kein Schweinefleisch'}},
  {k:'alcohol', j:'アルコールは飲めません。料理に入っているものもだめです。', h:'あるこーるは のめません。りょうりに はいっている ものも だめです。', r:'Arukōru wa nomemasen. Ryōri ni haitte iru mono mo dame desu.', m:{en:'no alcohol, even in cooking', es:'sin alcohol, ni en la comida', it:'niente alcol, nemmeno nei piatti', pt:'sem álcool, nem na comida', fr:'pas d’alcool, même en cuisine', de:'kein Alkohol, auch nicht im Essen'}}
];

// What each allergy sentence means, in the traveler's language. {x} = the list.
const ALL_MEAN = {
  en:'I am allergic to {x}. I can’t eat even a small amount. Do you have dishes without {x}?',
  es:'Soy alérgico/a a {x}. No puedo comer ni un poco. ¿Tienen platos sin {x}?',
  it:'Sono allergico/a a {x}. Non posso mangiarne nemmeno un po’. Avete piatti senza {x}?',
  pt:'Tenho alergia a {x}. Não posso comer nem um pouco. Vocês têm pratos sem {x}?',
  fr:'Je suis allergique à : {x}. Je ne peux pas en manger, même un peu. Avez-vous des plats sans {x} ?',
  de:'Ich bin allergisch gegen {x}. Ich darf nicht einmal kleine Mengen essen. Haben Sie Gerichte ohne {x}?'
};

// Pick a set of staff cards from the stop's name and note.
function stopKind(n, note, t) {
  const s = (n + ' ' + (note || '')).toLowerCase();
  const nm = ((t || '') + ' ' + n).toLowerCase();
  if (/onsen|sentō|sento|public bath|hot spring/.test(nm)) return 'onsen';
  if (/station|shinkansen|airport|limousine|bus\b|→ ?tokyo|train|ferry|travel day|depart|arrive kix|kansai international/.test(nm)) return 'transit';
  if (/coffee|café|cafe|tea\b|matcha|starbucks|komeda/.test(nm)) return 'cafe';
  if (/lunch|dinner|breakfast|ramen|sushi|izakaya|restaurant|yokocho|food|takoyaki|okonomiyaki|ichiran|jiyuken|market/.test(nm)) return 'food';
  if (/check[- ]?in|hotel|ryokan|stay|airbnb|inn\b/.test(nm)) return 'hotel';
  if (/shrine|temple|taisha|jinja|jingu|jingū|-ji\b|dera\b|pagoda|inari|kannon|goshuin/.test(s)) return 'temple';
  if (/shopping|shop|street|arcade|don quijote|souvenir|kappabashi|mall|suji|dōri|dori|ninenzaka|sannenzaka|nishiki|nakamise|komachi|teramachi/.test(nm)) return 'shop';
  return 'sight';
}

const hl = o => (o && (o[S.lang] || o.en)) || '';
const savedPhr = () => { try { return JSON.parse(localStorage.getItem('arly-saved-phr') || '[]'); } catch (e) { return []; } };
const setSavedPhr = a => { try { localStorage.setItem('arly-saved-phr', JSON.stringify(a)); } catch (e) {} };
const isSaved = j => savedPhr().some(x => x.j === j);

function staffCardHTML(c) {
  const sv = isSaved(c.j);
  return `<div class="sc"><div class="sc-j">${esc(c.j)}</div><div class="sc-h">${esc(c.h)}</div><div class="sc-r">${esc(c.r)}</div><div class="sc-m">${esc(hl(c.m))}</div>
  <div class="row"><button class="ghost spk" data-say="${esc(c.j)}">${hl(HX.play)}</button><button class="ghost" data-big="${esc(JSON.stringify([c.j, c.h, c.r, hl(c.m)]))}">${hl(HX.big)}</button><button class="ghost" data-savephr="${esc(JSON.stringify({j: c.j, h: c.h, r: c.r, m: c.m}))}" aria-pressed="${sv}">${hl(sv ? HX.saved : HX.save)}</button></div></div>`;
}

function staffBlockHTML(kind, idx) {
  const extra = kind === 'transit' ? `<div class="sc-guide"><b>${hl(HX.stationH)}</b><ul>${(STATION_TIPS[S.lang] || STATION_TIPS.en).map(t => `<li>${esc(t)}</li>`).join('')}</ul></div>` : '';
  return `<details class="staff" data-stop="${idx}"><summary>${hl(HX.show)} <small>${hl(STAFF_LABEL[kind])}</small></summary><div class="sc-list">${STAFF[kind].map(staffCardHTML).join('')}${extra}</div></details>`;
}

function renderSaved() {
  const el = document.getElementById('savedPhr'); if (!el) return;
  const a = savedPhr();
  const ss = document.getElementById('sumSaved'); if (ss) ss.textContent = '⭐ ' + hl(HX.myH) + (a.length ? ' (' + a.length + ')' : '');
  el.innerHTML = `<h2 style="font-size:30px;margin-top:24px">${hl(HX.myH)}</h2>` + (a.length ? a.map(c => `<div class="sc">${`<div class="sc-j">${esc(c.j)}</div><div class="sc-h">${esc(c.h)}</div><div class="sc-r">${esc(c.r)}</div><div class="sc-m">${esc(hl(c.m))}</div>`}<div class="row"><button class="ghost spk" data-say="${esc(c.j)}">${hl(HX.play)}</button><button class="ghost" data-big="${esc(JSON.stringify([c.j, c.h, c.r, hl(c.m)]))}">${hl(HX.big)}</button><button class="ghost" data-unsave="${esc(c.j)}">${hl(HX.remove)}</button></div></div>`).join('') : `<p class="muted">${hl(HX.myEmpty)}</p>`);
}

function renderPron() {
  const el = document.getElementById('pronCard'); if (!el) return;
  const p = PRON[S.lang] || PRON.en;
  const sp = document.getElementById('sumPron'); if (sp) sp.textContent = '🗣️ ' + p.t;
  el.innerHTML = `<b>🗣️ ${esc(p.t)}</b><p style="margin:6px 0 0">${esc(p.b)}</p>`;
}

function renderAllergy() {
  const el = document.getElementById('allergyCard'); if (!el) return;
  const pick = (() => { try { return JSON.parse(localStorage.getItem('arly-allergy') || '{}'); } catch (e) { return {}; } })();
  const chip = (x, grp) => `<button class="chip" data-allergy="${x.k}" aria-pressed="${!!pick[x.k]}">${esc(hl(x.m))}</button>`;
  const A = ALLERGENS.filter(x => pick[x.k]), D = DIETS.filter(x => pick[x.k]);
  const sa = document.getElementById('sumAllergy'); if (sa) sa.textContent = '🍽️ ' + hl(HX.allH);
  let out = '';
  if (A.length || D.length) {
    const J = [], H = [], R = [], M = [];
    if (A.length) {
      const xj = A.map(x => x.j).join('、'), xh = A.map(x => x.h).join('、'), xr = A.map(x => x.r).join(', ');
      J.push(`私は${xj}のアレルギーがあります。少しでも食べられません。${xj}が入っていない料理はありますか。`);
      H.push(`わたしは ${xh}の あれるぎーが あります。すこしでも たべられません。${xh}が はいっていない りょうりは ありますか。`);
      const XR = xr.charAt(0).toUpperCase() + xr.slice(1);
      R.push(`Watashi wa ${xr} no arerugī ga arimasu. Sukoshi demo taberaremasen. ${XR} ga haitte inai ryōri wa arimasu ka?`);
      M.push((ALL_MEAN[S.lang] || ALL_MEAN.en).split('{x}').join(A.map(x => hl(x.m)).join(', ')));
    }
    D.forEach(x => { J.push(x.j); H.push(x.h); R.push(x.r); M.push(hl(x.m)); });
    const c = {j: J.join(''), h: H.join(' '), r: R.join(' '), m: M.join(' · ')};
    out = `<div class="sc"><div class="sc-j">${esc(c.j)}</div><div class="sc-h">${esc(c.h)}</div><div class="sc-r">${esc(c.r)}</div><div class="sc-m">${esc(c.m)}</div><div class="row"><button class="ghost spk" data-say="${esc(c.j)}">${hl(HX.play)}</button><button class="ghost" data-big="${esc(JSON.stringify([c.j, c.h, c.r, c.m]))}">${hl(HX.big)}</button></div></div>`;
  } else out = `<p class="muted">${hl(HX.allPick)}</p>`;
  el.innerHTML = `<h2 style="font-size:30px;margin-top:24px">${hl(HX.allH)}</h2><p class="muted">${hl(HX.allP)}</p><span class="fl">${hl(HX.allergies)}</span><div class="chips">${ALLERGENS.map(chip).join('')}</div><span class="fl">${hl(HX.diet)}</span><div class="chips">${DIETS.map(chip).join('')}</div>${out}<p class="sample" style="margin-top:8px">${hl(HX.allNote)}</p>`;
}

function showBig(arr) {
  const [j, h, r, m] = arr; const ov = document.getElementById('bigOv'); if (!ov) return;
  ov.querySelector('.bo-j').textContent = j; ov.querySelector('.bo-h').textContent = h; ov.querySelector('.bo-r').textContent = r; ov.querySelector('.bo-m').textContent = m;
  ov.querySelector('.bo-say').dataset.say = j; ov.querySelector('.bo-say').textContent = hl(HX.play);
  ov.querySelector('.bo-x').textContent = hl(HX.close); ov.querySelector('.bo-t').textContent = hl(HX.turn);
  ov.hidden = false; ov.querySelector('.bo-x').focus();
}


const CONV = {
  h:{en:'Live conversation', es:'Conversación en vivo', it:'Conversazione dal vivo', pt:'Conversa ao vivo', fr:'Conversation en direct', de:'Live-Gespräch'},
  p:{en:'Take turns. Tap your button and talk, then tap theirs and hand them the phone. The app translates and speaks for both of you.', es:'Túrnense. Toca tu botón y habla; luego toca el suyo y pásale el teléfono. La app traduce y habla por los dos.', it:'Fate a turno. Tocca il tuo pulsante e parla, poi tocca il suo e passagli il telefono. L’app traduce e parla per entrambi.', pt:'Revezem. Toque no seu botão e fale; depois toque no da outra pessoa e entregue o celular. O app traduz e fala pelos dois.', fr:'Parlez chacun votre tour. Touchez votre bouton et parlez, puis touchez le sien et tendez-lui le téléphone. L’app traduit et parle pour vous deux.', de:'Abwechselnd sprechen: Tippe auf deinen Knopf und sprich, dann auf ihren und gib das Handy weiter. Die App übersetzt und spricht für euch beide.'},
  me:{en:'🎙 Me', es:'🎙 Yo', it:'🎙 Io', pt:'🎙 Eu', fr:'🎙 Moi', de:'🎙 Ich'},
  them:{en:'🎙 Them', es:'🎙 Ellos', it:'🎙 Loro', pt:'🎙 A pessoa', fr:'🎙 L’autre', de:'🎙 Gegenüber'},
  pw:{en:'Tap and talk, either of you. The app hears who’s speaking, translates it and says it out loud.', es:'Toca y habla, cualquiera de los dos. La app reconoce quién habla, traduce y lo dice en voz alta.', it:'Tocca e parla, chiunque dei due. L’app capisce chi parla, traduce e lo dice ad alta voce.', pt:'Toque e fale, qualquer um de vocês. O app reconhece quem fala, traduz e fala em voz alta.', fr:'Touchez et parlez, l’un ou l’autre. L’app reconnaît qui parle, traduit et le dit à voix haute.', de:'Tippen und sprechen, ihr beide. Die App erkennt, wer spricht, übersetzt und sagt es laut.'},
  scan:{en:'📷 Scan a menu or sign', es:'📷 Escanear un menú o letrero', it:'📷 Scansiona un menù o cartello', pt:'📷 Escanear um cardápio ou placa', fr:'📷 Scanner un menu ou un panneau', de:'📷 Speisekarte oder Schild scannen'},
  type:{en:'⌨️ Type, or pick who’s talking', es:'⌨️ Escribir, o elegir quién habla', it:'⌨️ Scrivi, o scegli chi parla', pt:'⌨️ Digitar, ou escolher quem fala', fr:'⌨️ Écrire, ou choisir qui parle', de:'⌨️ Tippen, oder wählen, wer spricht'},
  smart:{en:'🎙 Tap & talk', es:'🎙 Toca y habla', it:'🎙 Tocca e parla', pt:'🎙 Toque e fale', fr:'🎙 Touchez et parlez', de:'🎙 Tippen & sprechen'},
  smartS:{en:'Either of you. The app knows who’s speaking', es:'Cualquiera de los dos. La app sabe quién habla', it:'Chiunque dei due. L’app capisce chi parla', pt:'Qualquer um de vocês. O app sabe quem está falando', fr:'L’un ou l’autre. L’app sait qui parle', de:'Ihr beide. Die App erkennt, wer spricht'},
  f2f:{en:'👥 Face-to-face mode', es:'👥 Modo cara a cara', it:'👥 Modalità faccia a faccia', pt:'👥 Modo cara a cara', fr:'👥 Mode face à face', de:'👥 Gegenüber-Modus'},
  lang:{en:'English', es:'Español', it:'Italiano', pt:'Português', fr:'Français', de:'Deutsch'}
};
function renderConvBar() {
  const el = document.getElementById('convBar'); if (!el) return;
  const meThem = `<button class="cv cv-me" data-conv="me">${hl(CONV.me)}<small>${hl(CONV.lang)}</small></button><button class="cv cv-them" data-conv="them">${hl(CONV.them)}<small lang="ja">日本語</small></button>`;
  if (window.ARLY_WEB) {
    el.innerHTML = `<h3 style="font-size:24px;margin:0">${hl(CONV.h)}</h3><p class="muted" style="margin:4px 0 10px">${hl(CONV.pw)}</p>
    <div class="smartrow"><button class="smartmic" id="smartMic"><span class="sm-l">${hl(CONV.smart)}</span><small>${hl(CONV.smartS)}</small></button><button class="ghost f2fbtn" id="f2fBtn">${hl(CONV.f2f)}</button><label class="ghost f2fbtn scanbtn">${hl(CONV.scan)}<input type="file" id="ph2" accept="image/*" capture="environment" hidden></label></div><p class="muted" id="smartStatus" role="status" style="margin:8px 0 0"></p>`;
    const sm = document.getElementById('convSmall'); if (sm) sm.innerHTML = `<div class="convsmall">${meThem}</div>`;
    const ts = document.getElementById('typeSum'); if (ts) ts.textContent = hl(CONV.type);
    return;
  }
  el.innerHTML = `<h3 style="font-size:24px;margin:0">${hl(CONV.h)}</h3><p class="muted" style="margin:4px 0 10px">${hl(CONV.p)}</p>
  <div class="convbtns">${meThem}</div>`;
}
document.addEventListener('click', e => {
  const b = e.target.closest('[data-conv]'); if (!b) return;
  const mic = document.getElementById('mic'), modeBtn = document.getElementById(b.dataset.conv === 'me' ? 'mSay' : 'mHeard');
  if (mic && mic.dataset.on) { mic.click(); return; }
  if (modeBtn && modeBtn.getAttribute('aria-pressed') !== 'true') modeBtn.click();
  document.querySelectorAll('[data-conv]').forEach(x => x.classList.toggle('on', x === b));
  setTimeout(() => { if (mic && !mic.hidden) mic.click(); else { const t = document.getElementById('tx'); if (t) t.focus(); } }, 60);
});

function renderHelpers() { renderPron(); renderAllergy(); renderSaved(); renderConvBar(); }

document.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  if (b.dataset.big) { try { showBig(JSON.parse(b.dataset.big)); } catch (x) {} }
  else if (b.dataset.savephr) {
    try { const c = JSON.parse(b.dataset.savephr); let a = savedPhr(); const on = a.some(x => x.j === c.j); a = on ? a.filter(x => x.j !== c.j) : [c, ...a].slice(0, 60); setSavedPhr(a); b.setAttribute('aria-pressed', String(!on)); b.textContent = hl(!on ? HX.saved : HX.save); renderSaved(); } catch (x) {}
  }
  else if (b.dataset.unsave) { setSavedPhr(savedPhr().filter(x => x.j !== b.dataset.unsave)); renderSaved(); }
  else if (b.dataset.allergy) {
    let p = {}; try { p = JSON.parse(localStorage.getItem('arly-allergy') || '{}'); } catch (x) {}
    p[b.dataset.allergy] = !p[b.dataset.allergy]; try { localStorage.setItem('arly-allergy', JSON.stringify(p)); } catch (x) {}
    renderAllergy();
  }
  else if (b.classList.contains('bo-x')) { document.getElementById('bigOv').hidden = true; }
});
document.addEventListener('keydown', e => { if (e.key === 'Escape') { const ov = document.getElementById('bigOv'); if (ov) ov.hidden = true; } });

const navURL = q => 'https://www.google.com/maps/dir/?api=1&destination=' + encodeURIComponent(q) + '&travelmode=transit';
