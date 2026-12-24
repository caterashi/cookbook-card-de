// cookbook-card: Rezepte, Vorrat, Wochenplan und Einkaufsliste für Home Assistant
// https://github.com/caterashi/cookbook-card – Code: MIT, Rezepte und Fotos: CC BY-SA 3.0, Koch-Wiki (kochwiki.org)
  const VERSION = '1.0.0';
  const LANG = 'de', KOMMA = LANG === 'de' ? ',' : '.', ORT = LANG === 'de' ? 'de' : 'en';
  const L = (s, ...w) => (w.length ? s.replace(/\{(\d)\}/g, (_, i) => w[i]) : s);
  const WIKI = 'https://www.kochwiki.org/wiki/';
  const FOTOS = ['https://cdn.jsdelivr.net/gh/caterashi/cookbook-card@main/img/', 'https://raw.githubusercontent.com/caterashi/cookbook-card/main/img/'];
  const ADJ = /\b(fein|frisch|gehackte[rsn]?|gemahlene[rsn]?|frische[rsn]?|kleine[rsn]?|große[rsn]?|rohe[rsn]?|ganze[rsn]?|gewürfelte[rsn]?|geriebene[rsn]?|geschälte[rsn]?|geröstete[rsn]?|kalte[rsn]?|geschmolzene[rsn]?|ungesalzene[rsn]?|gesalzene[rsn]?|unbehandelte[rsn]?|ungesüßte[rsn]?|flüssige[rsn]?|gekochte[rsn]?|reife[rsn]?|neue|native[rsn]?|extra|verquirlte?[rsn]?)\b/g;
  const GRUPPEN = [
    [/^(hähnchen|hühner)-?(flügel|flügerl|wings)/, 'haehnchenfluegel', 'Hähnchenflügel'], [/^(hähnchen|hühner)-?(ober|unter)?-?(keule|schenkel)/, 'haehnchenkeule', 'Hähnchenkeulen'], [/^(hähnchen|hühner)-?(brust|brüst|filet|innenfilet|schnitzel|geschnetzelt)/, 'haehnchenbrust', 'Hähnchenbrust'],
    [/^(ganzes? (hähnchen|huhn)|brathähnchen|brathuhn|suppenhuhn|suppenhühner|poularde|hähnchen ganz)$/, 'haehnchenganz', 'Ganzes Hähnchen'], [/^(hähnchen|huhn|hühner|hühnchen|(hähnchen|hühner|geflügel)fleisch|geflügel)$/, 'haehnchen', 'Hähnchen'],
    [/^(puten|truthahn)-?(brust|brüst|filet|schnitzel|geschnetzelt)/, 'putenbrust', 'Putenbrust'], [/^puten-?(ober|unter)?(keule|schenkel)/, 'putenkeule', 'Putenkeulen'], [/^(pute|truthahn|babypute|puten-?fleisch)$/, 'pute', 'Pute'],
    [/^enten-?(brust|brüst|filet)/, 'entenbrust', 'Entenbrust'], [/^enten-?keule/, 'entenkeule', 'Entenkeulen'], [/^(bauern|flug)?ente$/, 'ente', 'Ente'],
    [/^((mageres|gemischtes) )?(rinder-?hack(fleisch)?|tatar)$/, 'rinderhack', 'Rinderhackfleisch', /gemischt/], [/^(gemischtes )?hack(fleisch)?( gemischt)?$/, 'hack', 'Hackfleisch'], [/^schweine-?(hack(fleisch)?|mett)$|^mett$/, 'schweinehack', 'Schweinehackfleisch'],
    [/^(rinder-?|rump|hüft|flank|rib-?eye-?|sirloin-?)?steaks?$|^entrec[oô]te$|^roastbeef$/, 'rindersteak', 'Rindersteak'], [/^rinderfilets?(steaks?)?$/, 'rinderfilet', 'Rinderfilet'], [/^(rinder)?gulasch(fleisch)?$|^rinderschulter$/, 'rindergulasch', 'Rindergulasch'], [/^rinderrouladen?$/, 'rinderrouladen', 'Rinderrouladen'], [/^((mageres) )?rind(fleisch)?$/, 'rind', 'Rindfleisch'],
    [/^schweine-?(filet|lende|medaillon)/, 'schweinefilet', 'Schweinefilet'], [/^(schweine)?-?schnitzel(fleisch)?$/, 'schweineschnitzel', 'Schweineschnitzel'], [/^(schweine|stiel)?-?koteletts?$/, 'schweinekotelett', 'Schweinekoteletts'], [/^schweine-?(nacken|hals|kamm)/, 'schweinenacken', 'Schweinenacken'], [/^schweine-?bauch/, 'schweinebauch', 'Schweinebauch'], [/^schweine-?(braten|schulter)/, 'schweinebraten', 'Schweinebraten'], [/^((mageres) )?schwein(e|efleisch)?$/, 'schwein', 'Schweinefleisch'],
    [/^lamm-?keule/, 'lammkeule', 'Lammkeule'], [/^lamm-?(kotelett|karree|lachs)/, 'lammkotelett', 'Lammkoteletts'], [/^lamm(fleisch|schulter)?$/, 'lamm', 'Lammfleisch'],
    [/^(gekochte[rn]? schinken|(scheiben )?kochschinken)$/, 'kochschinken', 'Kochschinken'], [/^((roher|geräucherter|italienischer) schinken|(serrano|parma|ibérico|räucher|roh)-?schinken|prosciutto)$/, 'rohschinken', 'Rohschinken'], [/^schinken$/, 'schinken', 'Schinken'], [/^bratw(u|ü)rste?$/, 'bratwurst', 'Bratwürste'],
    [/^lachs(filets?)?$/, 'lachs', 'Lachs'], [/^(kabeljau|dorsch)-?(filets?)?$/, 'kabeljau', 'Kabeljau'],
    [/^(kirsch|zwetschgen|himbeer)wasser$/, 'kirschwasser', 'Kirschwasser'], [/^((rote|grüne|getrocknete|frische|kleine) )*(chilischoten?|peperoncin[io])$/, 'chili', 'Chili'], [/^(rosen|edelsüß|delikatess)-?paprika(pulver)?$/, 'paprikapulver', 'Paprikapulver'], [/^((dunkle|bittere) schokolade|(zart)?bitter-?(schokolade|kuvertüre))$/, 'zartbitter', 'Zartbitterschokolade'],
    [/^parmesankäse$/, 'parmesan', 'Parmesan'], [/^(risotto|langkorn|rundkorn|sushi|parboiled|duft)-?reis$/, 'reis', 'Reis'], [/^ingwer(wurzel|pulver)$/, 'ingwer', 'Ingwer'], [/^((geräucherter|durchwachsener|magerer|gewürfelter) )*((räucher|bauch|frühstücks)?speck|bacon(würfel)?)$/, 'speck', 'Speck'], [/^speiseöl$|^((weißer|weißen|braunen|raffinierter) )?(roh-|fein)?(kristall|roh|rohr|haushalts|fein|feinkristall)?zucker$|^rauchsalz$|^((weiße|bunte) )?pfefferkörner$/, '*', ''],
    [/^((helle|dunkle|süße) )?sojaso(ß|ss|uc)e$/, 'sojasauce', 'Sojasauce'], [/^(wein|kräuter|sherry|himbeer|tafel)essig$/, 'essig', 'Essig'], [/^(tagliatelle|penne|fusilli|bandnudeln|maccheroni|spirelli)$/, 'pasta', 'Pasta'], [/^((gehobelte|gestiftelte|blanchierte) )?mandel(n|blätter|stifte)$/, 'mandel', 'Mandeln'], [/^(bio-)?(zitronen(schale|zesten)|zitrone)$/, 'zitrone', 'Zitrone'], [/^bio-orangen?$/, 'orange', 'Orangen'],
    [/^((süße|süßer|flüssiger) )?(schlag|süß)?(rahm|obers)$/, 'sahne', 'Sahne'], [/^(kumin|cumin)(körner|samen)?$/, 'kreuzkuemmel', 'Kreuzkümmel'], [/^koriander(körner|pulver)$/, 'koriander', 'Koriander (Gewürz)'], [/^korianderkraut$/, 'koriandergruen', 'Koriandergrün'],
    [/^(stückige tomaten|pizzatomaten|passata)$/, 'dosentomaten', 'Dosentomaten'], [/^(cocktail|cherry|strauch|flaschen|roma|eier|kirsch)-?tomaten?$/, 'tomate', 'Tomaten'], [/^zimt(pulver|stangen?)$/, 'zimt', 'Zimt'], [/^nelkenpulver$|^gewürznelken?$/, 'nelke', 'Nelken'], [/^(bio)?(frisch|trocken|back|germ)?(hefe|germ)$/, 'hefe', 'Hefe'], [/^(bienen|wald|blüten|akazien)honig$/, 'honig', 'Honig'],
    [/^(weizen)?stärke$/, 'staerke', 'Speisestärke'], [/^(dijon|estragon|süßer)-?\s?senf$/, 'senf', 'Senf'], [/^(gambas|krabben|nordseekrabben|shrimps?|riesengarnelen)$/, 'garnelen', 'Garnelen'], [/^(misch)?pilze$/, 'champignons', 'Champignons'], [/^bio-butter$|^butterwürfel$/, 'butter', 'Butter'],
    [/^(dosentomaten|gehackte tomaten|gewürfelte tomaten|passierte tomaten)/, 'dosentomaten', 'Dosentomaten'],
    [/getrocknete tomaten/, 'getrocknete tomaten', 'Getrocknete Tomaten'],
    [/wasser$/, '*', '', /blut|rosen|blüten|soda|gurken/], [/(^|\s|grobes |meer)salz$/, '*', '', /sellerie|zwiebel/], [/^(gemahlener )?(ganze )?(schwarze[rn]? )?pfeffer(körner)?$/, '*', ''],
    [/^(feinster |feiner |brauner |dunkelbrauner |hellbrauner |demerara-|muscovado-)?(rohr)?zucker$/, '*', ''],
    [/^(natives )?(olivenöl|pflanzenöl|sonnenblumenöl|rapsöl|öl|hitzebeständiges bratöl)( extra)?$/, '*', ''], [/^eiswürfel$/, '*', ''],
    [/^(rote |gehackte )?zwiebeln?$/, 'zwiebel', 'Zwiebeln'], [/^(gehackter )?knoblauch(zehe|knolle)?$/, 'knoblauch', 'Knoblauch'],
    [/^(ei|eier|eigelb|eiweiß|freiland.*|verquirltes ei.*)$/, 'ei', 'Eier'],
    [/^(gehackte )?(kirsch|fleisch|eier|rispen|dattel|mini-eier)?tomaten?$/, 'tomate', 'Tomaten'],
    [/kartoffeln?$/, 'kartoffel', 'Kartoffeln', /süß/],
    [/rinderhackfleisch$/, 'rinderhack', 'Rinderhackfleisch'], [/^(weizen|weizenbrot|brot)?mehl( mit backpulver)?$/, 'mehl', 'Mehl'],
    [/^(gesalzene |ungesalzene |geschmolzene |kalte )?butter$/, 'butter', 'Butter'], [/^(voll|fettarme )?milch$/, 'milch', 'Milch'],
    [/^(schlag|kaffee)?sahne$/, 'sahne', 'Sahne'], [/joghurt$/, 'joghurt', 'Joghurt'], [/zitronen?(saft|abrieb)?$/, 'zitrone', 'Zitrone'], [/limetten?(saft|abrieb)?$/, 'limette', 'Limette'],
    [/^orangen?(saft|abrieb)?$/, 'orange', 'Orangen'], [/petersilie$/, 'petersilie', 'Petersilie'], [/^koriander(grün|blätter)$/, 'koriandergruen', 'Koriandergrün'],
    [/koriander(samen)?$/, 'koriander', 'Koriander (Gewürz)'], [/basilikum(blätter)?$/, 'basilikum', 'Basilikum'], [/^(gemahlener )?ingwer(paste)?$/, 'ingwer', 'Ingwer'],
    [/paprikapulver$/, 'paprikapulver', 'Paprikapulver'], [/(^|\s|spitz)paprika$/, 'paprika', 'Paprika', /geröstete|peppadew/], [/chili(pulver|flocken)$/, 'chilipulver', 'Chilipulver'],
    [/chilis?$/, 'chili', 'Chili'], [/(brühe|brühwürfel|brühpulver|brühe-konzentrat|fond)$/, 'bruehe', 'Brühe'],
    [/^(spaghetti|linguine|fettuccine|farfalle|penne rigate|rigatoni|paccheri|makkaroni|nudeln)$/, 'pasta', 'Pasta'], [/^(jasmin|basmati|natur|paella|sushi)?reis$/, 'reis', 'Reis'],
    [/^(parmesan|parmigiano reggiano|pecorino)$/, 'parmesan', 'Parmesan'], [/garnelen$/, 'garnelen', 'Garnelen', /getrocknete/], [/^(speck|bauchspeck|speckwürfel)$/, 'speck', 'Speck'],
    [/champignons$/, 'champignons', 'Champignons'], [/^(mais|kartoffel|speise)stärke$/, 'staerke', 'Speisestärke'], [/^(trocken)?hefe$/, 'hefe', 'Hefe'], [/^(dunkle )?sojasauce$/, 'sojasauce', 'Sojasauce'],
    [/^(essig|weißer essig|apfelessig|(veganer )?weißweinessig|rotweinessig|sherryessig|malzessig)$/, 'essig', 'Essig'], [/haferflocken$/, 'haferflocken', 'Haferflocken'],
    [/^(flüssiger )?honig$/, 'honig', 'Honig'], [/^vanille/, 'vanille', 'Vanille', /sauce|pudding/], [/^(gemahlener )?zimt(stange)?$/, 'zimt', 'Zimt'], [/^(zartbitterschokolade|zartbitter-schokotropfen|schokotropfen)$/, 'zartbitter', 'Zartbitterschokolade'],
    [/kakao(pulver)?$/, 'kakao', 'Kakao'], [/^(gemahlene |geschälte )?mandel(n|blättchen)$/, 'mandel', 'Mandeln'], [/(^|\s|dijon)senf$/, 'senf', 'Senf'], [/kreuzkümmel(samen)?$/, 'kreuzkuemmel', 'Kreuzkümmel'],
    [/kurkuma(pulver)?$/, 'kurkuma', 'Kurkuma'], [/lorbeerbl(att|ätter)$/, 'lorbeer', 'Lorbeerblätter'], [/nelken?$/, 'nelke', 'Nelken'], [/äpfel$|^apfel$/, 'apfel', 'Äpfel'],
  ];
  const SUCH = { haehnchenkeule: 'oberkeule unterkeule hähnchenschenkel hähnchenoberkeulen hühnerkeulen hühnerschenkel', haehnchenbrust: 'hühnerbrust hähnchenfilet hähnchenbrustfilet', haehnchenfluegel: 'hühnerflügel chicken wings', haehnchenganz: 'brathähnchen huhn suppenhuhn', putenbrust: 'putenschnitzel putenfilet', hack: 'faschiertes gemischtes', rinderhack: 'faschiertes', rindersteak: 'rumpsteak hüftsteak entrecote', rohschinken: 'serrano parmaschinken prosciutto', schweinenacken: 'schopf schweinekamm', schweinefilet: 'lungenbraten' };
  const SCHNELL = [
    ['Kühlschrank', ['Eier', 'Milch', 'Butter', 'Sahne', 'Joghurt', 'Parmesan', 'Mozzarella', 'Käse', 'Frischkäse', 'Saure Sahne', 'Quark']],
    ['Gemüse & Obst', ['Zwiebeln', 'Knoblauch', 'Kartoffeln', 'Karotten', 'Tomaten', 'Paprika', 'Frühlingszwiebeln', 'Champignons', 'Ingwer', 'Chili', 'Zitrone', 'Limette', 'Äpfel', 'Petersilie']],
    ['Geflügel', ['Hähnchenbrust', 'Hähnchenkeulen', 'Hähnchenflügel', 'Ganzes Hähnchen', 'Putenbrust', 'Entenbrust']],
    ['Rind, Schwein & Lamm', ['Hackfleisch', 'Rinderhackfleisch', 'Rindersteak', 'Rindergulasch', 'Rinderfilet', 'Rinderrouladen', 'Schweineschnitzel', 'Schweinekoteletts', 'Schweinefilet', 'Schweinenacken', 'Schweinebauch', 'Lammkeule', 'Lammkoteletts']],
    ['Wurst & Schinken', ['Speck', 'Kochschinken', 'Rohschinken', 'Bratwürste', 'Salami', 'Chorizo']],
    ['Fisch & Meeresfrüchte', ['Lachs', 'Garnelen', 'Thunfisch', 'Kabeljau', 'Räucherlachs']],
    ['Vorratsschrank', ['Mehl', 'Backpulver', 'Hefe', 'Reis', 'Pasta', 'Dosentomaten', 'Tomatenmark', 'Brühe', 'Speisestärke', 'Haferflocken', 'Honig', 'Kokosmilch', 'Kichererbsen', 'Semmelbrösel', 'Essig', 'Sojasauce', 'Senf', 'Zartbitterschokolade', 'Kakao', 'Vanille']],
    ['Gewürze', ['Paprikapulver', 'Kreuzkümmel', 'Oregano', 'Thymian', 'Basilikum', 'Koriander (Gewürz)', 'Kurkuma', 'Zimt', 'Lorbeerblätter', 'Chilipulver', 'Muskatnuss']],
  ];
  const EINHEIT = [['g', /^(g|gramm)$/i, 1], ['g', /^kg$/i, 1000], ['ml', /^ml$/i, 1], ['ml', /^cl$/i, 10], ['ml', /^(l|liter)$/i, 1000], ['TL', /^TL$/, 1], ['TL', /^EL$/, 3], ['Zehe', /^zehen?$/i, 1, 'Zehen'], ['Dose', /^dosen?$/i, 1, 'Dosen'], ['Bund', /^bund$/i, 1], ['Glas', /^(glas|gläser)$/i, 1, 'Gläser'],
    ['Packung', /^(packung(en)?|pck|päckchen)$/i, 1, 'Packungen'], ['Scheibe', /^scheiben?$/i, 1, 'Scheiben'], ['Zweig', /^zweige?$/i, 1, 'Zweige'], ['Stange', /^stangen?$/i, 1, 'Stangen'], ['Becher', /^becher$/i, 1], ['Handvoll', /^handvoll$/i, 1], ['Prise', /^prisen?$/i, 1, 'Prisen'], ['Kopf', /^(kopf|köpfe)$/i, 1, 'Köpfe'], ['Knolle', /^knollen?$/i, 1, 'Knollen']];
  const KLEIN = 'TL', GROSS = 'EL';

  const KAT = [['alle', 'Alle'], ['Beef', 'Rind'], ['Chicken', 'Hähnchen'], ['Pork', 'Schwein'], ['Lamb', 'Lamm'], ['Seafood', 'Fisch & Meeresfrüchte'], ['Pasta', 'Pasta'], ['Vegetarian', 'Vegetarisch'], ['Vegan', 'Vegan'],
    ['t:suppe', 'Suppen & Eintöpfe'], ['t:salat', 'Salate'], ['Starter', 'Vorspeise'], ['Side', 'Beilage'], ['Breakfast', 'Frühstück'], ['Miscellaneous', 'Sonstiges'], ['t:xmas', 'Weihnachten'], ['t:grill', 'Grillen']];
  const SUESS = [['alle', 'Alle'], ['kuchen', 'Kuchen'], ['tarte', 'Tartes & Pies'], ['keks', 'Kekse'], ['krapfen', 'Krapfen & Waffeln'], ['creme', 'Cremes & Puddings'], ['eis', 'Eis & Obst'], ['t:xmas', 'Weihnachten']];
  const STUFE = ['', 'leicht', 'leicht bis mittel', 'mittel', 'mittel bis schwierig', 'schwierig'];
  const SAISON = [['Kohl', [10, 11, 12, 1, 2, 3]], ['Kürbis', [9, 10, 11, 12]], ['Lauch', [10, 11, 12, 1, 2, 3]], ['Wurzelgemüse', [10, 11, 12, 1, 2, 3]], ['Wintersalat', [11, 12, 1, 2]], ['Maroni', [10, 11, 12]], ['Pilze', [8, 9, 10, 11]], ['Spargel', [4, 5, 6]], ['Bärlauch', [3, 4, 5]],
    ['Spinat', [4, 5, 6, 9, 10]], ['Frühlingsgemüse', [4, 5, 6]], ['Zucchini & Co.', [6, 7, 8, 9]], ['Tomaten', [7, 8, 9]], ['Gurken', [6, 7, 8]], ['Mais', [8, 9]], ['Bohnen', [7, 8, 9]]];
  const katVon = (d) => L((SUESS.find((x) => x[0] === d.u) || KAT.find((x) => x[0] === d.cat) || ['', d.u ? 'Dessert' : d.cat || ''])[1]);
  const norm = (s) => String(s || '').toLowerCase().trim();
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const DECKT = { haehnchen: ['haehnchenbrust', 'haehnchenkeule', 'haehnchenganz'], haehnchenganz: ['haehnchen'], haehnchenbrust: ['haehnchen', 'haehnchenganz'], haehnchenkeule: ['haehnchen', 'haehnchenganz'], haehnchenfluegel: ['haehnchen', 'haehnchenganz'],
    pute: ['putenbrust', 'putenkeule'], putenbrust: ['pute'], putenkeule: ['pute'], entenbrust: ['ente'], entenkeule: ['ente'], hack: ['rinderhack', 'schweinehack'],
    rind: ['rindergulasch', 'rindersteak', 'rinderfilet'], rindergulasch: ['rind'], schwein: ['schweinebraten', 'schweinenacken', 'schweinefilet', 'schweineschnitzel'], schweinebraten: ['schwein'], lamm: ['lammkeule'], lammkeule: ['lamm'], schinken: ['kochschinken', 'rohschinken'], kochschinken: ['schinken'], rohschinken: ['schinken'] };
  const KCACHE = {};
  const kanon = (n) => {
    if (KCACHE[n]) return KCACHE[n];
    const roh = norm(n).replace(/\s*\([^)]*\)/g, '').replace(/,.*$/, '').trim(), ohne = roh.replace(ADJ, ' ').replace(/\s+/g, ' ').trim() || roh;
    let e = null;
    for (const s of [roh, ohne]) {
      const g = GRUPPEN.find((x) => x[0].test(s) && !(x[3] && x[3].test(s)));
      if (g) { e = { k: g[1], t: g[2] || n }; break; }
    }
    if (!e) e = { k: ohne.length > 5 ? ohne.replace(LANG === 'de' ? /n$/ : /e?s$/, '') : ohne, t: n };
    return (KCACHE[n] = e);
  };

  const OERTLICH = 'cookbook-card';
  const lokal = (k, w) => { try { const a = JSON.parse(localStorage.getItem(OERTLICH)) || {}; if (w === undefined) return a[k]; a[k] = w; localStorage.setItem(OERTLICH, JSON.stringify(a)); } catch (e) { /* Speicher gesperrt */ } return undefined; };
  class Liste {
    constructor(hass, art, entity) { this.hass = hass; this.art = art; this.e = entity; }
    async alle() {
      if (!this.e) return lokal(this.art) || [];
      const r = await this.hass.callWS({ type: 'todo/item/list', entity_id: this.e }); return r.items || [];
    }
    dienst(s, d) { return this.hass.callService('todo', s, d, { entity_id: this.e }); }
    async dazu(item, mehr) {
      if (this.e) return this.dienst('add_item', Object.assign({ item }, mehr));
      return lokal(this.art, (lokal(this.art) || []).concat([Object.assign({ uid: 'l' + Date.now() + Math.random().toString(36).slice(2, 7), summary: item, status: 'needs_action' }, mehr && { description: mehr.description, due: mehr.due_date })]));
    }
    async aendern(uid, d) {
      if (this.e) return this.dienst('update_item', Object.assign({ item: uid }, d));
      return lokal(this.art, (lokal(this.art) || []).map((i) => (i.uid === uid ? Object.assign(i, d.rename && { summary: d.rename }, d.description !== undefined && { description: d.description }) : i)));
    }
    async weg(uid) { return this.e ? this.dienst('remove_item', { item: uid }) : lokal(this.art, (lokal(this.art) || []).filter((i) => i.uid !== uid)); }
  }
  const LEER = { fav: false, note: 0, koch: [], txt: '' };
  class Merk {
    constructor() { this.m = {}; }
    get(id) { return this.m[id] || LEER; }
    async laden(l) {
      const m = {};
      (await l.alle()).forEach((i) => {
        const t = /^rezept:([^;]+);fav=(\d);note=(\d)(?:;koch=([\d,-]*))?(?:;txt=(\S*))?/.exec(i.description || ''); if (!t) return;
        let x = ''; try { x = decodeURIComponent(t[5] || ''); } catch (e) { /* unlesbar */ }
        m[t[1]] = { uid: i.uid, fav: t[2] === '1', note: Number(t[3]), koch: t[4] ? t[4].split(',') : [], txt: x };
      });
      this.m = m;
    }
    async setzen(l, id, name, neu) {
      const alt = this.m[id], w = Object.assign({}, LEER, alt, neu);
      const description = `rezept:${id};fav=${w.fav ? 1 : 0};note=${w.note}${w.koch.length || w.txt ? ';koch=' + w.koch.slice(0, 30).join(',') : ''}${w.txt ? ';txt=' + encodeURIComponent(w.txt) : ''}`;
      this.m[id] = w;
      if (!w.fav && !w.note && !w.koch.length && !w.txt) { delete this.m[id]; if (alt && alt.uid) await l.weg(alt.uid); return; }
      if (alt && alt.uid) await l.aendern(alt.uid, { description }); else { await l.dazu(name, { description }); await this.laden(l); }
    }
  }

  const ZAHL = '(\\d+\\s+\\d+\\/\\d+|\\d+\\/\\d+|\\d+(?:[.,]\\d+)?)';
  const MRE = new RegExp('^\\s*' + ZAHL + '(?:\\s*[-–]\\s*' + ZAHL + ')?\\s*(.*)$');
  const wert = (t) => t.trim().split(/\s+/).reduce((a, x) => a + (x.includes('/') ? x.split('/')[0] / x.split('/')[1] : parseFloat(x.replace(',', '.'))), 0);
  const ZT = '(\\d+\\s+\\d\\/\\d|\\d\\/\\d|\\d+(?:[.,]\\d+)?\\s*[½¼¾]?|[½¼¾])';
  const STD = '(?:hours?|hrs?|stunden?|std\\.?)', MIN = '(?:minutes?|mins?|minuten?)', SEK = '(?:seconds?|secs?|sekunden?)';
  const ZEIT = new RegExp('(^|[^\\d\\/.,\\w])(' + ZT + '(?:\\s*(?:-|–|to|or|bis|oder)\\s*' + ZT + ')?[\\s-]*(' + STD + '|' + MIN + '|' + SEK + ')(?:\\s*(?:and|und)?\\s*(\\d+)[\\s-]*' + MIN + ')?)(?![\\w])', 'gi');
  const zahl = (t) => { const b = { '½': 0.5, '¼': 0.25, '¾': 0.75 }, m = t.match(/[½¼¾]/), r = t.replace(/[½¼¾]/, '').trim(); return (m ? b[m[0]] : 0) + (r ? wert(r) : 0); };
  const mitZeiten = (html) => html.replace(ZEIT, (g, vor, ganz, a, b, e, zus) => {
    const f = new RegExp('^' + STD + '$', 'i').test(e) ? 3600 : new RegExp('^' + SEK + '$', 'i').test(e) ? 1 : 60, s = Math.round(zahl(a) * f + (f === 3600 && zus ? Number(zus) * 60 : 0));
    return s >= 10 && s <= 86400 ? `${vor}<button class="zeit" data-s="${s}">${ganz}</button>` : g;
  });

  const BRUCH = [[0.25, '¼'], [0.333, '⅓'], [0.5, '½'], [0.667, '⅔'], [0.75, '¾']];
  const runden = (v, n) => v.toLocaleString(ORT, { maximumFractionDigits: n, useGrouping: false });
  const schoen = (v, ganz) => {
    if (ganz) return String(v >= 100 ? Math.round(v / 5) * 5 : v < 10 ? runden(v, 1) : Math.round(v));
    const g = Math.floor(v + 0.02), rest = v - g; if (rest < 0.05) return String(g || '');
    const b = BRUCH.find(([x]) => Math.abs(rest - x) < 0.05);
    return b ? (g ? g + ' ' : '') + b[1] : String(Math.round(v * 100) / 100).replace('.', KOMMA);
  };
  const menge = (m, f) => {
    const s = (m || '').trim(), t = s.match(MRE); if (!t) return s;
    const a = wert(t[1]) * f, b = t[2] ? wert(t[2]) * f : null, rest = t[3] || '', ganz = /^(g|ml)\b/i.test(rest);
    return (schoen(a, ganz) + (b ? '–' + schoen(b, ganz) : '') + (rest ? ' ' + rest : '')).trim();
  };
  const VBRUCH = { '½': .5, '¼': .25, '¾': .75, '⅓': 1 / 3, '⅔': 2 / 3, '⅛': .125 };
  const lesenM = (text) => {
    const o = {};
    String(text || '').split(' + ').forEach((t) => {
      const z = '(?:\\d+(?:[.,]\\d+)?\\s*[½¼¾⅓⅔⅛]?|\\d+\\s*/\\s*\\d+|[½¼¾⅓⅔⅛])', m = new RegExp('^\\s*(' + z + ')(?:\\s*[–-]\\s*(' + z + '))?\\s*([A-Za-zÄÖÜäöü]*)').exec(t); if (!m) return;
      const w = (s) => { if (s.includes('/')) { const [a, b] = s.split('/'); return a / b; } let v = 0; s = s.replace(/[½¼¾⅓⅔⅛]/, (b) => { v = VBRUCH[b]; return ''; }).trim(); return v + (s ? Number(s.replace(',', '.')) : 0); };
      const u = EINHEIT.find((x) => x[1].test(m[3])) || ['', 0, 1], v = w(m[2] || m[1]) * u[2]; if (v > 0) o[u[0]] = (o[u[0]] || 0) + v;
    });
    return o;
  };
  const plusM = (a, b, f) => { const o = Object.assign({}, a); Object.keys(b).forEach((u) => { o[u] = (o[u] || 0) + f * b[u]; if (o[u] < (f < 0 ? (u === 'g' || u === 'ml' ? 6 : 0.1) : 0.02)) delete o[u]; }); return o; };
  const textM = (m) => Object.keys(m).map((u) => {
    let v = m[u], e = u; if (u === 'g' || u === 'ml') return v >= 1000 ? runden(v / 1000, 2) + (u === 'g' ? ' kg' : ' l') : runden(v >= 50 ? Math.round(v / 5) * 5 : v, v < 10 ? 1 : 0) + ' ' + u;
    if (u === KLEIN && v >= 3) { v /= 3; e = GROSS; }
    const x = EINHEIT.find((y) => y[0] === u); if (x && x[3] && v > 1) e = x[3];
    return runden(v, 1) + (e ? ' ' + e : '');
  }).join(' + ');
  const KLAMMER = /\s*\((\d[^)]*)\)$/, ohneMenge = (s) => String(s || '').replace(KLAMMER, ''), mengeVon = (s) => { const m = KLAMMER.exec(s || ''); return m ? lesenM(m[1]) : {}; };
  const leerM = (m) => !Object.keys(m).length, gleichM = (a, b) => textM(a) === textM(b), kern = (n) => kanon(ohneMenge(n)).k;

  const schritteVon = (text, max) => {
    const l = (text || '').split(/\n+/).map((s) => s.trim()).filter((s) => s.length > 2); if (!max) return l;
    const o = [];
    l.forEach((s) => {
      if (s.length <= max * 1.35) { o.push(s); return; }
      let b = '';
      (s.match(/[^.!?]+(?:[.!?]+(?=\s+[A-ZÄÖÜ]|\s*$)|[.!?]+|$)/g) || [s]).reduce((a, x) => {
        const v = a.length ? a[a.length - 1] : '';
        if (a.length && (!/[.!?]$/.test(v.trim()) || /(^|\s)(ca|z|b|bzw|etc|min|std|evtl|approx|e\.g|\d+)\.$/i.test(v.trim()) || !/^\s/.test(x))) a[a.length - 1] += x; else a.push(x);
        return a;
      }, []).forEach((x) => { if (b && (b + x).length > max) { o.push(b.trim()); b = ''; } b += x; });
      if (b.trim()) o.push(b.trim());
    });
    return o;
  };
  const iso = (d) => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  const woche = () => [0, 1, 2, 3, 4, 5, 6].map((i) => {
    const d = new Date(); d.setHours(12, 0, 0, 0); d.setDate(d.getDate() + i); const tag = d.toLocaleDateString(ORT, { weekday: 'long' });
    return { d, iso: iso(d), kurz: i ? d.toLocaleDateString(ORT, { weekday: 'short' }).replace('.', '') : L('Heute'), lang: i === 0 ? L('heute') : i === 1 ? L('morgen') : tag, dat: d.toLocaleDateString(LANG === 'de' ? 'de' : undefined, { day: 'numeric', month: 'numeric' }) };
  });
  const datum = (s) => { const t = iso(new Date()), g = iso(new Date(Date.now() - 864e5)); return s === t ? L('heute') : s === g ? L('gestern') : L('am {0}', new Date(s + 'T12:00').toLocaleDateString(ORT, { day: 'numeric', month: 'long', year: s.slice(0, 4) === t.slice(0, 4) ? undefined : 'numeric' })); };
  const minText = (m) => (m < 100 ? L('{0} Min.', m) : L('{0} Std.', String(Math.round(m / 30) / 2).replace('.', KOMMA)));
  const streu = (t) => { let h = 2166136261; for (let i = 0; i < t.length; i++) h = Math.imul(h ^ t.charCodeAt(i), 16777619); h ^= h >>> 15; h = Math.imul(h, 2246822507); return ((h ^ (h >>> 13)) >>> 0) / 4294967296; };

  const UHR = {
    l: [], box: null,
    start(s, name) { this.l.push({ ende: Date.now() + s * 1000, name }); this.ton(true); this.lauf(); },
    ton(nurWecken) {
      try {
        this.ac = this.ac || new (window.AudioContext || window.webkitAudioContext)(); this.ac.resume(); if (nurWecken) return;
        [0, .25, .5].forEach((t) => { const o = this.ac.createOscillator(), g = this.ac.createGain(), a = this.ac.currentTime + t; o.frequency.value = 880; g.gain.setValueAtTime(.25, a); g.gain.exponentialRampToValueAtTime(.001, a + .2); o.connect(g); g.connect(this.ac.destination); o.start(a); o.stop(a + .22); });
      } catch (e) { /* kein Ton */ }
    },
    lauf() {
      clearInterval(this.iv); if (this.l.length) this.iv = setInterval(() => this.zeig(), 1000); this.zeig();
    },
    zeig() {
      if (!this.box) { this.box = document.createElement('div'); this.box.style.cssText = 'position:fixed;right:16px;bottom:16px;z-index:60;display:flex;flex-direction:column;gap:8px;font-family:var(--primary-font-family,sans-serif)'; document.body.append(this.box); }
      this.box.innerHTML = '';
      this.l.forEach((t) => {
        const r = Math.round((t.ende - Date.now()) / 1000), fertig = r <= 0, b = document.createElement('button'), z = Math.abs(r);
        b.style.cssText = `border:0;border-radius:18px;padding:10px 16px;font:inherit;font-size:15px;color:#fff;cursor:pointer;text-align:left;box-shadow:0 8px 24px rgba(0,0,0,.35);background:${fertig ? '#d9480f' : 'rgba(24,30,46,.95)'}`;
        b.textContent = (fertig ? L('Fertig: ') : (z >= 3600 ? Math.floor(z / 3600) + ':' : '') + String(Math.floor(z / 60) % 60).padStart(2, '0') + ':' + String(z % 60).padStart(2, '0') + ' · ') + t.name + ' ✕';
        b.onclick = () => { this.l = this.l.filter((x) => x !== t); this.lauf(); }; this.box.append(b); if (fertig && z % 4 === 0 && z < 120) this.ton();
      });
      if (!this.l.length) clearInterval(this.iv);
    },
  };

  const HERZ = (an) => `<svg viewBox="0 0 24 24" width="22" height="22" fill="${an ? '#ff5a6e' : 'none'}" stroke="${an ? '#ff5a6e' : 'currentColor'}" stroke-width="2" stroke-linejoin="round"><path d="M12 20.5C5 15.6 2.5 12.2 2.5 8.6 2.5 5.9 4.6 4 7 4c2 0 3.8 1.1 5 3 1.2-1.9 3-3 5-3 2.4 0 4.500 1.900 4.500 4.600 0 3.600-2.500 7-9.500 11.900z"/></svg>`;
  const WUERFEL = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" style="display:block"><rect x="3.5" y="3.5" width="17" height="17" rx="4"/><g fill="currentColor" stroke="none"><circle cx="8.5" cy="8.5" r="1.6"/><circle cx="15.5" cy="8.5" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="8.5" cy="15.5" r="1.6"/><circle cx="15.5" cy="15.5" r="1.6"/></g></svg>';
  const STERNE = (n) => `<div class="sterne" role="group" aria-label="${L('Bewertung')}">${[1, 2, 3, 4, 5].map((i) => `<button data-st="${i}" class="${i <= n ? 'an' : ''}" aria-label="${i}/5">★</button>`).join('')}</div>`;
  const MARKE = (w) => (w.fav || w.note) ? `<div class="merk">${w.fav ? HERZ(true) : ''}${w.note ? '★ ' + w.note : ''}</div>` : '';
  const teller = (d) => { const f = { Beef: '#8c3b2e', Chicken: '#b7792b', Pork: '#a4574a', Lamb: '#7a4a35', Seafood: '#2f6f8a', Pasta: '#b98a2f', Vegetarian: '#4f7d3a', Vegan: '#3f7f58', Dessert: '#9a4f73' }[d.cat] || '#5a6478';
    return 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 300"><rect width="300" height="300" fill="${f}"/><circle cx="150" cy="135" r="86" fill="#fff" fill-opacity=".9"/><circle cx="150" cy="135" r="60" fill="none" stroke="#000" stroke-opacity=".12" stroke-width="3"/><g stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-opacity=".9"><path d="M36 70v130M26 70v34q0 10 10 10t10-10V70M264 200V70q-16 14-16 52h16" fill="none"/></g></svg>`); };
  const STIL = `  .herz { flex:none; width:44px; height:44px; border-radius:50%; border:0; background:rgba(255,255,255,0.11); color:#fff; cursor:pointer; display:grid; place-items:center; }
  .dkopf h2 { flex:1; min-width:0; }
  .sterne { display:flex; margin:10px 0 0 -6px; }
  .sterne button { border:0; background:none; color:rgba(255,255,255,0.26); font-size:28px; line-height:1; padding:6px; cursor:pointer; }
  .sterne button.an { color:#ffc94d; }
  .merk { position:absolute; top:8px; left:8px; display:flex; align-items:center; gap:5px; background:rgba(10,14,24,0.72); border-radius:999px; padding:4px 8px; font-size:12px; font-weight:700; color:#ffc94d; }
  .merk svg { width:14px; height:14px; }
  .knopf.rundk { flex:none; width:42px; height:42px; padding:0; display:grid; place-items:center; }
  .heute { width:100%; box-sizing:border-box; flex:none; } .heute .hk { display:flex; align-items:center; gap:10px; margin:0 2px 9px; font-size:17px; font-weight:600; } .heute .hk small { flex:1; font-weight:400; font-size:13px; opacity:.65; }
  .tipps { display:grid; grid-template-columns:repeat(3, minmax(0,1fr)); gap:12px; margin-bottom:6px; }
  .tipp { display:flex; height:124px; border-radius:18px; overflow:hidden; cursor:pointer; background:rgba(12,18,32,0.5); min-width:0; } .tipp img { width:118px; flex:none; height:100%; object-fit:cover; display:block; background:#111827; }
  .tipp > div { flex:1; min-width:0; padding:11px 13px; display:flex; flex-direction:column; gap:4px; font-size:12.5px; line-height:1.35; } .tipp b { font-size:15.5px; line-height:1.2; font-weight:600; display:-webkit-box; -webkit-line-clamp:2; -webkit-box-orient:vertical; overflow:hidden; } .tipp span { opacity:.75; } .tipp .z { margin-top:auto; opacity:1; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
  @media (max-width:760px) { .tipps { grid-template-columns:1fr; } }
  .still { opacity:.55; background:none; border-color:rgba(255,255,255,0.22); } .paar { display:inline-flex; gap:6px; } .chip.nach { background:rgba(255,184,77,0.2); border-color:rgba(255,184,77,0.7); } .chip.wahl { background:rgba(255,184,77,0.28); border-color:#ffb84d; }
  .gek { margin-top:12px; display:flex; flex-direction:column; gap:9px; font-size:13.5px; line-height:1.4; } .gek .knopf { align-self:flex-start; } .notiz { background:rgba(255,184,77,0.14); border-radius:14px; padding:10px 13px; font-size:15px; line-height:1.4; cursor:pointer; margin-bottom:14px; white-space:pre-wrap; } .notiz small { display:block; opacity:.65; font-size:12px; }
  textarea { width:100%; box-sizing:border-box; min-height:84px; background:rgba(255,255,255,0.11); border:1px solid rgba(255,184,77,0.5); border-radius:14px; color:#fff; font:inherit; font-size:16px; padding:10px 12px; outline:none; resize:none; }
  .eigl { display:flex; align-items:center; gap:12px; padding:9px 0; border-bottom:1px solid rgba(255,255,255,0.07); font-size:15px; } .eigl img { width:54px; height:44px; object-fit:cover; border-radius:10px; background:#111827; } .eigl span { flex:1; cursor:pointer; min-width:0; } .eigl small { display:block; opacity:.6; font-size:12.5px; }
  .toast button { margin-left:12px; border:0; border-radius:999px; padding:5px 12px; font:inherit; font-size:13px; background:rgba(0,43,12,0.85); color:#fff; cursor:pointer; }
  .schnell { margin-bottom:4px; } .schnell h3 { display:flex; align-items:center; gap:12px; }
  .schnell h3 button { border:0; background:none; color:#ffcf8a; font:inherit; font-size:12.5px; letter-spacing:0; text-transform:none; cursor:pointer; padding:4px 8px; }
  .haupt { display:flex; flex-direction:column; gap:10px; margin-top:14px; }
  .haupt .knopf { display:flex; align-items:center; justify-content:center; gap:9px; height:48px; font-size:16px; font-weight:600; --mdc-icon-size:21px; padding:0 14px; box-sizing:border-box; }
  .haupt .start { background:#fff; color:#10141f; }
  .tagwahl { display:grid; grid-template-columns:repeat(7, 1fr); gap:5px; }
  .tagwahl button { border:0; border-radius:12px; background:rgba(255,255,255,0.11); color:#fff; font:inherit; font-size:12px; padding:8px 0; cursor:pointer; line-height:1.3; }
  .tagwahl button.an { background:rgba(48,209,88,0.3); }
  .portion .stp { display:grid; grid-template-columns:46px 1fr 46px; align-items:center; text-align:center; }
  .portion .stp button { width:46px; height:46px; border-radius:50%; border:0; background:rgba(255,255,255,0.13); color:#fff; font-size:24px; line-height:1; cursor:pointer; }
  .portion .stp b { font-size:24px; font-weight:600; display:block; line-height:1.1; } .portion .stp span { font-size:12.5px; opacity:.7; }
  .plan { padding:18px 20px 22px; overflow-y:auto; }
  .tage { display:grid; grid-template-columns:repeat(7, minmax(0,1fr)); gap:10px; }
  .tag { background:rgba(255,255,255,0.06); border-radius:18px; padding:10px; min-height:250px; display:flex; flex-direction:column; gap:9px; box-sizing:border-box; min-width:0; }
  .tag.jetzt { background:rgba(255,184,77,0.13); }
  .tag > div:first-child { font-size:15px; font-weight:600; } .tag > div:first-child small { font-weight:400; opacity:.65; margin-left:5px; }
  .essen { position:relative; border-radius:13px; overflow:hidden; background:rgba(0,0,0,0.3); cursor:pointer; font-size:13px; line-height:1.25; }
  .essen img { width:100%; height:74px; object-fit:cover; display:block; } .essen div { padding:7px 8px 8px; } .essen small { display:block; opacity:.65; margin-top:2px; }
  .essen .weg { position:absolute; top:4px; right:4px; width:32px; height:32px; border-radius:50%; border:0; background:rgba(8,12,22,0.75); color:#fff; font-size:14px; cursor:pointer; }
  .tag .dazu { margin-top:auto; height:44px; border-radius:13px; border:0; background:rgba(255,255,255,0.09); color:#fff; font-size:22px; cursor:pointer; }
  .kliste { columns:3; column-gap:22px; margin-top:8px; }
  .kliste label { display:flex; align-items:center; gap:11px; padding:9px 0; font-size:15px; break-inside:avoid; cursor:pointer; }
  .kliste input { width:22px; height:22px; accent-color:#30d158; margin:0; flex:none; } .kliste small { opacity:.65; font-size:13px; margin-left:auto; text-align:right; }
  .koch { position:fixed; inset:0; z-index:40; background:#0b101c; display:flex; flex-direction:column; padding:22px 30px 24px; box-sizing:border-box; gap:14px; }
  .koch .oben { display:flex; align-items:center; gap:16px; } .koch .oben b { flex:1; font-size:20px; font-weight:500; opacity:.8; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
  .koch .oben span { font-size:18px; opacity:.7; white-space:nowrap; }
  .koch .balken { height:5px; border-radius:5px; background:rgba(255,255,255,0.13); overflow:hidden; flex:none; } .koch .balken i { display:block; height:100%; background:#ffb84d; border-radius:5px; transition:width .3s; }
  .koch .text { flex:1; min-height:0; overflow-y:auto; display:flex; -webkit-overflow-scrolling:touch; }
  .koch .text p { margin:auto 0; font-size:var(--kg, 36px); line-height:1.42; font-weight:400; max-width:1080px; }
  .koch .text .zeit { font-size:.92em; padding:1px 14px; }
  .koch .braucht { display:flex; flex-wrap:wrap; gap:9px; max-height:96px; overflow:hidden; } .koch .braucht span { background:rgba(255,255,255,0.10); border-radius:999px; padding:8px 15px; font-size:17px; } .koch .braucht[style] span { font-size:22px; padding:11px 19px; } .koch .braucht b { font-weight:600; color:#ffcf8a; margin-right:6px; }
  .koch .unten { display:grid; grid-template-columns:1fr 2fr; gap:14px; } .koch .unten button { height:76px; border-radius:24px; border:0; font:inherit; font-size:23px; font-weight:600; cursor:pointer; background:rgba(255,255,255,0.13); color:#fff; }
  .koch .unten button.w { background:#fff; color:#10141f; } .koch .unten button:disabled { opacity:.35; }
  :host { display:block; height:100%; font-family: var(--primary-font-family, 'Exo 2', sans-serif); color:#fff; }
  .wrap { height: var(--cb-h, calc(100vh - var(--header-height, 56px))); display:flex; flex-direction:column; padding:16px 20px 12px; box-sizing:border-box; gap:12px; }
  .glass { background: linear-gradient(165deg, rgba(255,255,255,0.11), rgba(255,255,255,0.045)), rgba(12,18,32,0.34); border:0; box-shadow:0 12px 30px rgba(0,0,0,0.22);
    border-radius: 26px; backdrop-filter: blur(26px) saturate(165%); -webkit-backdrop-filter: blur(26px) saturate(165%); }
  .ber { flex:none; display:flex; gap:3px; padding:3px; border-radius:999px; background:rgba(255,255,255,0.09); }
  .ber button { border:0; background:none; color:rgba(255,255,255,0.75); border-radius:999px; padding:0 15px; height:38px; font:inherit; font-size:16px; font-weight:500; cursor:pointer; white-space:nowrap; }
  .ber button.an { background:rgba(255,255,255,0.22); color:#fff; font-weight:600; }
  .kopf { display:flex; align-items:center; gap:12px; padding:12px 16px; }
  .titel { font-size:22px; font-weight:600; margin-right:6px; white-space:nowrap; }
  .suche { flex:1; min-width:120px; background: rgba(255,255,255,0.11); border:1px solid transparent; border-radius:999px;
    color:#fff; padding:9px 16px; font: inherit; font-size:14px; outline:none; }
  .anzahl { font-size:14px; opacity:.7; white-space:nowrap; }
  .wrap { position:relative; }
  .fdecke { position:fixed; inset:0; z-index:8; } .fpanel { position:absolute; z-index:9; right:20px; width:min(720px, calc(100% - 40px)); box-sizing:border-box; display:flex; flex-direction:column; overflow:hidden;
    border-radius:24px; background:#1a2233; box-shadow:0 18px 50px rgba(0,0,0,0.55); animation:fauf .16s ease-out; } .fdecke[hidden], .fpanel[hidden] { display:none; }
  @keyframes fauf { from { opacity:0; transform:translateY(-8px); } }
  .filter { overflow-y:auto; overscroll-behavior:contain; padding:16px 18px 6px; -webkit-overflow-scrolling:touch; } .freihe { display:flex; flex-wrap:wrap; gap:8px; margin-bottom:14px; } .gtitel { font-size:13px; opacity:.65; margin:0 2px 8px; }
  .ffuss { display:flex; justify-content:flex-end; gap:10px; padding:10px 18px 16px; }
  .knopf[data-a=filter].an { background:rgba(255,184,77,0.22); border-color:rgba(255,184,77,0.75); } .ftext { display:inline-block; max-width:130px; overflow:hidden; text-overflow:ellipsis; vertical-align:bottom; }
  .fuerz:empty { display:none; } .fuerz:not(:empty) ~ .anzahl { display:none; }
  @media (max-width:1280px) { .kopf { gap:8px; } .knopf { padding:9px 13px; } .suche { min-width:90px; } }
  .fchip { flex:none; border:1px solid transparent; background:rgba(255,255,255,0.11); color:#fff; border-radius:999px; padding:7px 14px;
    font:inherit; font-size:13.5px; cursor:pointer; white-space:nowrap; }
  .fchip.an { background: rgba(255,184,77,0.22); border-color: rgba(255,184,77,0.75); }
  .zahl { opacity:.65; margin-left:4px; }
  .fchip.kochen { border-color: rgba(48,209,88,0.5); background: rgba(48,209,88,0.10); }
  .fchip.kochen.an { border-color: #30d158; background: rgba(48,209,88,0.30); box-shadow: 0 0 14px rgba(48,209,88,0.35); }
  .ok { color:#30d158; } .fehlt { color:#ffb84d; } .karte .info.ok, .karte .info.fehlt { opacity:1; }
  .marke { position:absolute; top:8px; right:8px; background: rgba(48,209,88,0.92); color:#002b0c; font-size:11px; font-weight:700; border-radius:999px; padding:3px 8px; }
  .zutat .sym { width:20px; text-align:center; font-weight:700; }
  .zeit { display:inline; border:0; background:rgba(255,184,77,0.2); color:#ffcf8a; font:inherit; line-height:1.3; padding:0 8px; margin:0 1px; border-radius:7px; white-space:nowrap; cursor:pointer; }
  .chips { display:flex; flex-wrap:wrap; gap:8px; }
  .chip { border:1px solid transparent; background:rgba(255,255,255,0.11); color:#fff; border-radius:999px; padding:8px 12px; font:inherit; font-size:13.5px; cursor:pointer; }
  .chip.hab { background: rgba(48,209,88,0.18); border-color: rgba(48,209,88,0.6); }
  .chip small { opacity:.6; margin-left:4px; } .chip .x { margin-left:8px; opacity:.7; }
  .inv { padding:16px 20px 22px; overflow-y:auto; -webkit-overflow-scrolling: touch; }
  .eingabe { display:flex; gap:10px; margin-bottom:6px; } .leer { opacity:.55; }
  .raster { flex:1; min-height:0; overflow-y:auto; display:flex; flex-wrap:wrap; gap:12px; align-content:flex-start; align-items:flex-start;
    padding: 2px 2px 20px; -webkit-overflow-scrolling: touch; }
  .karte { box-sizing:border-box; position:relative; flex:none; width:var(--kw, 170px); height:var(--kh, 190px); border-radius:18px; overflow:hidden;
    cursor:pointer; border:1px solid transparent; background:#111827; }
  .karte img { position:absolute; inset:0; width:100%; height:100%; object-fit:cover; display:block; }
  .karte .verlauf { position:absolute; inset:0; background: linear-gradient(180deg, rgba(0,0,0,0) 45%, rgba(0,0,0,0.88) 100%); }
  .karte .name { position:absolute; left:10px; right:10px; bottom:28px; font-size:15px; font-weight:600; line-height:1.15;
    overflow:hidden; display:-webkit-box; -webkit-line-clamp:2; -webkit-box-orient:vertical; }
  .karte .info { position:absolute; left:10px; right:10px; bottom:9px; font-size:11.5px; opacity:.75; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
  .hinweis { width:100%; text-align:center; padding:40px 20px; opacity:.75; font-size:16px; line-height:1.5; }
  .overlay { position:fixed; inset:0; z-index:20; background: rgba(4,8,16,0.6); backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px);
    display:flex; align-items:center; justify-content:center; padding:24px; box-sizing:border-box; }
  .dialog { width:min(1040px, 100%); max-height: calc(100vh - 48px); overflow:hidden; display:flex; flex-direction:column;
    background: linear-gradient(135deg, rgba(30,38,56,0.92), rgba(14,18,28,0.94)); border:1px solid transparent; border-radius:26px; }
  .dkopf { display:flex; align-items:center; justify-content:space-between; padding:16px 20px; border-bottom:1px solid rgba(255,255,255,0.08); gap:12px; }
  .dkopf h2 { margin:0; font-size:24px; font-weight:500; }
  .zu { flex:none; width:40px; height:40px; border-radius:50%; border:1px solid rgba(255,255,255,0.2); background:rgba(255,255,255,0.08); color:#fff; font-size:20px; cursor:pointer; }
  .dinhalt { display:flex; gap:22px; padding:20px; overflow-y:auto; -webkit-overflow-scrolling: touch; }
  .dbild { width:300px; flex:none; align-self:flex-start; position:sticky; top:0; }
  .knopf[data-nochmal] { flex:none; display:inline-flex; align-items:center; gap:8px; white-space:nowrap; }
  .dbild img { width:300px; height:250px; object-fit:cover; border-radius:20px; display:block; }
  .meta { margin-top:12px; font-size:13px; opacity:.8; line-height:1.6; }
  .portion { margin-top:16px; padding:12px 14px; border-radius:16px; background:rgba(255,255,255,0.06); border:1px solid transparent; }
  .portion .pl { display:flex; justify-content:space-between; font-size:14px; margin-bottom:8px; }
  .portion input { width:100%; accent-color:#ffb84d; height:28px; margin:0; }
  .portion .skala { display:flex; justify-content:space-between; font-size:12px; opacity:.6; padding:0 4px; }
  .drechts { flex:1; min-width:0; }
  .zutat { display:flex; align-items:center; gap:10px; padding:8px 0; border-bottom:1px solid rgba(255,255,255,0.07); font-size:15px; }
  .zutat .zn { flex:1; } .zutat .mass { opacity:.75; font-size:13.5px; max-width:46%; text-align:right; }
  .knopf { border:1px solid transparent; background:rgba(255,255,255,0.11); color:#fff; border-radius:999px; padding:9px 16px;
    font: inherit; font-size:14px; cursor:pointer; white-space:nowrap; text-decoration:none; display:inline-block; }
  .knopf.gold { background: rgba(255,184,77,0.18); border-color: rgba(255,184,77,0.6); }
  .klein { padding:6px 12px; font-size:12.5px; }
  h3 { font-size:13px; letter-spacing:.16em; text-transform:uppercase; opacity:.65; margin:18px 0 8px; font-weight:600; }
  h3:first-child { margin-top:0; }
  .schritte { margin:0; padding-left:24px; font-size:17px; line-height:1.55; }
  .schritte li { margin-bottom:14px; padding-left:4px; } .schritte li::marker { color:#ffb84d; font-weight:600; }
  .aktionen { display:flex; gap:10px; margin-top:14px; flex-wrap:wrap; }
  .toast { position:fixed; left:50%; bottom:28px; transform:translateX(-50%); z-index:30; background: rgba(48,209,88,0.95); color:#002b0c;
    padding:10px 18px; border-radius:999px; font-weight:600; font-size:14px; }
  

  .wrap { background:radial-gradient(900px 500px at 10% 0, #2b2138 0, transparent 70%), radial-gradient(900px 600px at 100% 100%, #17384a 0, transparent 70%), #121722; border-radius:var(--ha-card-border-radius, 12px); } .wrap.klar { background:none; border-radius:0; }
  .meta a { color:#ffcf8a; } .knopf.liste { background:rgba(48,209,88,0.22); border-color:rgba(48,209,88,0.65); color:#a5f5bd; } .knopf:disabled { cursor:default; } .dbild .meta { font-size:12.5px; }
  @media (max-width:760px) {
    .fpanel { right:10px; width:calc(100% - 20px); }
    .wrap { padding:10px 10px 6px; gap:9px; } .kopf { flex-wrap:wrap; gap:8px; padding:10px; border-radius:20px; } .kopf .suche { order:5; flex:1 1 60%; } .anzahl { display:none; }
    .overlay { padding:0; } .dialog { max-height:100vh; height:100%; border-radius:0; } .dinhalt { flex-direction:column; } .dbild { width:100%; position:static; } .dbild img { width:100%; height:220px; }
    .zutat { flex-wrap:wrap; } .tage { grid-template-columns:1fr; } .tag { min-height:0; } .kliste { columns:1; } .koch { padding:16px; } .koch .text p { font-size:min(var(--kg, 36px), 26px); }
  }
`;
  const melden = (card, action) => window.dispatchEvent(new CustomEvent('cookbook-card', { cancelable: true, detail: { card, action } }));
  let DATEN = null, TEXTE = null;
  const holen = (n) => import(new URL(`./cookbook-${n}.js?v=${VERSION}`, import.meta.url).href).then((m) => m.default);

  class CookbookCard extends HTMLElement {
    setConfig(config) {
      const alt = this._cfg;
      this._cfg = Object.assign({ title: '', shopping_list: 'todo.shopping_list', pantry: '', favorites: '', meal_plan: '', recipes: '', builtin: true, photos: true, auto_pantry: true, transparent: false, height: '' }, config || {});
      this._kat = this._kat || 'alle'; this._suche = this._suche || ''; this._stil();
      if (alt && this._hass) { this._st = {}; this._merk = null; this._daten = null; this._abmelden(); this._laden(); this.hass = this._hass; }
    }
    static getStubConfig(hass) {
      const l = Object.keys((hass && hass.states) || {}).filter((e) => e.startsWith('todo.')), f = (r, s) => l.find((e) => r.test(e)) || s;
      return { shopping_list: f(/shopping|einkauf/, 'todo.shopping_list'), pantry: f(/pantry|vorrat/, ''), meal_plan: f(/meal|wochenplan|menu/, '') };
    }
    static getConfigForm() {
      const liste = { entity: { filter: { domain: 'todo' } } }, ja = { boolean: {} }, text = { text: {} };
      const T = { title: 'Titel', shopping_list: 'Einkaufsliste', pantry: 'Liste für den Vorrat (leer: nur in diesem Browser)', meal_plan: 'Liste für den Wochenplan (leer: nur in diesem Browser)', favorites: 'Liste für Favoriten und Notizen (leer: nur in diesem Browser)', recipes: 'Eigene Rezepte (Adresse einer JSON-Datei)', builtin: 'Mitgelieferte Rezepte zeigen', photos: 'Fotos laden (von GitHub)', auto_pantry: 'Gekauftes in den Vorrat übernehmen', transparent: 'Ohne eigenen Hintergrund', height: 'Höhe (z. B. 700px)' };
      return { schema: [{ name: 'title', selector: text }, { name: 'shopping_list', required: true, selector: liste }, { name: 'pantry', selector: liste }, { name: 'meal_plan', selector: liste }, { name: 'favorites', selector: liste }, { name: 'recipes', selector: text }, { name: 'builtin', default: true, selector: ja }, { name: 'photos', default: true, selector: ja }, { name: 'auto_pantry', default: true, selector: ja }, { name: 'transparent', selector: ja }, { name: 'height', selector: text }], computeLabel: (s) => T[s.name] || s.name };
    }
    getGridOptions() { return { columns: 'full', min_columns: 6 }; }
    getCardSize() { return 12; }
    _stil() { const w = this._wrap; if (!w) return; w.classList.toggle('klar', !!this._cfg.transparent); w.style.height = this._cfg.height || ''; }
    _l(art) { return new Liste(this._hass, art, this._cfg[{ vorrat: 'pantry', plan: 'meal_plan', merk: 'favorites', einkauf: 'shopping_list' }[art]]); }
    set hass(hass) {
      const erst = !this._hass; this._hass = hass; this._st = this._st || {};
      if (erst) { this._aufbauen(); this._laden(); }
      const ek = this.shadowRoot.getElementById('ek'); if (ek && ek.textContent !== this._einkaufZahl()) ek.textContent = this._einkaufZahl();
      const neu = (art, e) => { const s = e ? (hass.states[e] ? hass.states[e].last_updated : 'fehlt') : 'lokal'; if (this._st[art] === s) return false; this._st[art] = s; return true; };
      if (neu('merk', this._cfg.favorites)) { this._merk = this._merk || new Merk(); this._merk.laden(this._l('merk')).catch(() => {}).then(() => { this._tk = null; this._render(); }); }
      if (neu('plan', this._cfg.meal_plan)) this._planLaden().then(() => { this._tk = null; this._render(); });
      if (neu('vorrat', this._cfg.pantry)) this._vorratLaden();
      this._hoeren();
    }
    connectedCallback() { if (this._hass) { this._hoeren(); melden(this, 'ready'); } }
    disconnectedCallback() { this._wachEnde(); this._abmelden(); if (this._ov && this._ov.innerHTML) this._schliessen(); }
    _einkaufZahl() { const e = this._hass && this._hass.states[this._cfg.shopping_list]; return e && !isNaN(e.state) ? e.state : ''; }

    _abmelden() { if (this._abo) { Promise.resolve(this._abo).then((f) => f && f()).catch(() => {}); this._abo = null; } }
    _hoeren() {
      if (this._abo || !this.isConnected || !this._hass.connection || !this._hass.states[this._cfg.shopping_list]) return;
      this._abo = this._hass.connection.subscribeMessage((m) => this._posten(m.items || []), { type: 'todo/item/subscribe', entity_id: this._cfg.shopping_list });
      Promise.resolve(this._abo).catch(() => { this._abo = null; });
    }
    _posten(items) {
      this._offen = items.filter((i) => i.status !== 'completed');
      if (!this._bucht) { const da = new Set(this._offen.map((i) => kern(i.summary))), q = this._quellen(); let weg = false; Object.keys(q).forEach((k) => { if (!da.has(k)) { delete q[k]; weg = true; } }); if (weg) lokal('mengen', q); }
      this._markieren();
      const fertig = items.filter((i) => i.status === 'completed'), ids = fertig.map((i) => i.uid), gesehen = lokal('gesehen'); lokal('gesehen', ids);
      if (!gesehen || !this._cfg.auto_pantry || !this._daten) return;
      const neu = fertig.filter((i) => !gesehen.includes(i.uid)).map((i) => kanon(ohneMenge(i.summary))).filter((e) => e.k !== '*' && this._bekannt.has(e.k) && !(this._habe || new Set()).has(e.k));
      if (!neu.length) return;
      this._mehrere(neu.map((e) => ohneMenge(e.t))); this._toast(neu.length > 2 ? L('{0} Sachen sind jetzt im Vorrat', neu.length) : L('Jetzt im Vorrat: {0}', neu.map((e) => ohneMenge(e.t)).join(', ')));
    }
    _quellen() { return lokal('mengen') || {}; }
    async _buchen(name, m, quelle, stand) {
      const k = kern(name), l = this._l('einkauf'), da = stand.find((i) => kern(i.summary) === k), alle = this._quellen(), q = da ? alle[k] || {} : {};
      if (!da) { const s = name + (leerM(m) ? '' : ` (${textM(m)})`); await l.dazu(s); } else {
        const alt = mengeVon(da.summary), neu = plusM(typeof q[quelle] === 'object' ? plusM(alt, q[quelle], -1) : alt, m, 1);
        if (!leerM(m) && !gleichM(alt, neu)) { const s = ohneMenge(da.summary) + ` (${textM(neu)})`; await l.aendern(da.uid, { rename: s }); da.summary = s; }
      }
      q[quelle] = m; alle[k] = q; lokal('mengen', alle);
    }
    async _aufListe(was, quelle) {
      if (this._bucht) return; this._bucht = true;
      try {
        const stand = (await this._l('einkauf').alle()).filter((i) => i.status !== 'completed').map((i) => Object.assign({}, i));
        for (const [t, m] of was) await this._buchen(t, m, quelle, stand);
        this._toast(was.length === 1 ? L('{0} auf die Einkaufsliste gesetzt', was[0][0] + (leerM(was[0][1]) ? '' : ', ' + textM(was[0][1]))) : L('{0} Zutaten auf die Einkaufsliste gesetzt', was.length));
      } catch (e) { this._toast(L('Fehler: Einkaufsliste')); }
      this._bucht = false; this._markieren();
    }
    _bedarf(d, k) { const f = this._fakt(d); return d.ing.reduce((s, [n, m]) => (kanon(n).k === k ? plusM(s, lesenM(menge(m, f)), 1) : s), {}); }
    _markieren() {
      if (this._ovArt !== 'detail' || !this._ov) return;
      const d = this._find(this._ovId), liste = new Map((this._offen || []).map((i) => [kern(i.summary), i])), q = this._quellen(); if (!d) return; let da = 0, n = 0;
      this._ov.querySelectorAll('[data-kauf]').forEach((b) => {
        const k = kanon(b.dataset.kauf).k, i = liste.get(k), m = this._bedarf(d, k), hat = i ? mengeVon(i.summary) : {}, eig = (q[k] || {})[d.id]; n++; b._i = null;
        let art = '', text = '＋ ' + L('Einkaufsliste');
        if (i && !leerM(m) && !eig) { art = 'mehr'; text = L('＋ {0} dazu', textM(m)); } else if (i && eig && !leerM(m) && !gleichM(eig, m)) { art = 'mehr'; text = L('Auf {0} ändern', textM(m)); } else if (i) { art = 'da'; text = '✓ ' + (leerM(hat) ? L('Auf der Liste') : textM(hat)); b._i = i; da++; }
        b.className = 'knopf klein ' + (art === 'da' ? 'liste' : 'gold'); b.textContent = text;
      });
      const a = this._ov.querySelector('[data-alle]'); if (a && n) { a.className = 'knopf ' + (da === n ? 'liste' : 'gold'); a.textContent = da === n ? L('✓ Alles auf der Einkaufsliste') : da ? L('Noch {0} auf die Einkaufsliste', n - da) : a.dataset.text; a.disabled = da === n; }
    }
    async _vonListe(b, d) {
      const i = b._i, k = kern(i.summary), q = this._quellen(), eig = q[k] && q[k][d.id], rest = eig && typeof eig === 'object' ? plusM(mengeVon(i.summary), eig, -1) : {}, l = this._l('einkauf');
      try {
        if (!leerM(rest) && Object.keys(q[k]).length > 1) { delete q[k][d.id]; lokal('mengen', q); await l.aendern(i.uid, { rename: ohneMenge(i.summary) + ` (${textM(rest)})` }); this._toast(L('Noch {0} für andere Rezepte', textM(rest))); } else { delete q[k]; lokal('mengen', q); await l.weg(i.uid); this._toast(L('{0} ist von der Liste', ohneMenge(i.summary))); }
      } catch (e) { this._toast(L('Fehler: Einkaufsliste')); }
    }

    async _vorratLaden() {
      try { this._vorrat = (await this._l('vorrat').alle()).filter((i) => i.status !== 'completed').map((i) => ({ uid: i.uid, n: i.summary })); } catch (e) { this._vorrat = this._vorrat || []; }
      this._vorratNeu();
    }
    _vorratNeu() {
      this._tk = null; this._habe = new Set((this._vorrat || []).map((v) => kanon(v.n).k));
      const z = this.shadowRoot.getElementById('vz'); if (z) z.textContent = (this._vorrat || []).length;
      this._render(); if (this._ovArt === 'inv') this._inventar(); else if (this._ovArt === 'detail') this._detail(this._ovId);
    }
    _da(n) { const k = kanon(n).k; return k === '*' || (this._habe || new Set()).has(k); }
    _hab(n) { return this._da(n) || (DECKT[kanon(n).k] || []).some((k) => (this._habe || new Set()).has(k)); }
    _fehlend(d) { const da = new Set(), l = []; d.ing.forEach(([n]) => { const e = kanon(n); if (!this._hab(n) && !da.has(e.k)) { da.add(e.k); l.push(n); } }); return l; }
    async _mehrere(namen) {
      this._vorrat = (this._vorrat || []).concat(namen.map((n) => ({ n }))); this._vorratNeu(); const l = this._l('vorrat');
      try { for (const n of namen) await l.dazu(n); } catch (e) { this._toast(L('Fehler beim Speichern')); }
      this._vorratLaden();
    }
    async _hinzu(name) { if (this._da(name)) this._toast(L('Ist schon da')); else await this._mehrere([name]); }
    async _raus(alt) {
      this._wahl = null; this._vorrat = this._vorrat.filter((v) => !alt.includes(v)); this._vorratNeu(); const l = this._l('vorrat');
      try { const da = await l.alle(); for (const v of alt) { const i = da.find((x) => x.uid === v.uid) || da.find((x) => x.summary === v.n); if (i) await l.weg(i.uid); } } catch (e) { this._toast(L('Fehler beim Speichern')); }
      this._vorratLaden();
    }
    async _leer(namen) {
      const ks = namen.flatMap((n) => (this._da(n) ? [kanon(n).k] : DECKT[kanon(n).k] || [])), alt = (this._vorrat || []).filter((v) => ks.includes(kanon(v.n).k)); if (!alt.length) return;
      const l = this._l('einkauf'), titel = alt.map((v) => ohneMenge(kanon(v.n).t)), neu = []; await this._raus(alt);
      try { const da = new Set((await l.alle()).filter((i) => i.status !== 'completed').map((i) => kern(i.summary))); for (const t of titel) if (!da.has(kanon(t).k)) { await l.dazu(t); neu.push(t); } } catch (e) { this._toast(L('Fehler: Einkaufsliste')); return; }
      this._toast(alt.length === 1 ? L('{0} steht auf der Einkaufsliste', titel[0]) : L('{0} Sachen stehen auf der Einkaufsliste', alt.length), async () => {
        try { const da = await l.alle(); for (const n of neu) { const i = da.find((x) => x.status !== 'completed' && x.summary === n); if (i) await l.weg(i.uid); } } catch (e) { /* bleibt auf der Liste */ }
        this._mehrere(alt.map((v) => v.n));
      });
    }

    async _laden() {
      const c = this._cfg, l = []; this._fehler = '';
      if (c.builtin) try { DATEN = DATEN || (await holen('recipes')).map((r) => { const [id, n, cat, ing, src, foto, autor, p, g, min, lv, u, tg, w, x, z, nz] = r; return { id, n, cat, ing, s: src, f: foto, a: autor, p: p || 4, g, min, lv, u, tg: tg || '', w, x, z, nz }; }); l.push(...DATEN); } catch (e) { this._fehler = L('Rezepte konnten nicht geladen werden.'); console.error('cookbook-card', e); }
      if (c.recipes) try {
        const r = await fetch(c.recipes, { cache: 'no-cache' }); if (!r.ok) throw new Error(r.status);
        (await r.json()).filter((d) => d && d.n && Array.isArray(d.ing)).forEach((d) => l.unshift(Object.assign({ cat: 'Miscellaneous', tg: '', p: 4 }, d, { id: String(d.id || 'own-' + norm(d.n).replace(/[^\wäöüß]+/g, '-')), eigen: 1, text: Array.isArray(d.text) ? d.text.join('\n') : d.text || '' })));
      } catch (e) { if (!l.length) this._fehler = L('Eigene Rezepte konnten nicht geladen werden'); else setTimeout(() => this._toast(L('Eigene Rezepte konnten nicht geladen werden')), 500); }
      if (c !== this._cfg) return;
      l.forEach((d) => { d.q = norm([d.n, katVon(d), d.tg].concat(d.ing.map((i) => i[0])).join(' ')); });
      this._daten = l; const zz = {};
      l.forEach((d) => { const da = new Set(); d.ing.forEach(([n]) => { const e = kanon(n); if (e.k === '*' || da.has(e.k)) return; da.add(e.k); (zz[e.k] = zz[e.k] || { t: e.t, c: 0 }).c++; }); });
      SCHNELL.forEach(([, s]) => s.forEach((n) => { const e = kanon(n); if (!zz[e.k]) zz[e.k] = { t: e.t, c: 0 }; }));
      this._bekannt = new Set(Object.keys(zz)); this._zutaten = Object.values(zz).sort((a, b) => b.c - a.c); this._kopfRender(); this._render();
      setTimeout(() => this._texteLaden(), 800);
    }
    _texteLaden() { if (!this._tp) this._tp = TEXTE ? Promise.resolve(TEXTE) : holen('texts').then((t) => (TEXTE = t)).catch(() => { this._tp = null; return {}; }); return this._tp; }
    _find(id) { return (this._daten || []).find((x) => x.id === id); }
    _bild(d) { return d.eigen ? d.img || teller(d) : d.f && this._cfg.photos ? FOTOS[0] + d.id + '.webp' : teller(d); }
    _wert(id) { return this._merk ? this._merk.get(id) : LEER; }
    async _merken(d, neu) { this._merk = this._merk || new Merk(); try { const p = this._merk.setzen(this._l('merk'), d.id, d.n, neu); this._tk = null; this._render(); this._detail(d.id); await p; } catch (e) { this._toast(L('Fehler beim Speichern')); } }
    _pers(d) { return (this._pm && this._pm[d.id]) || d.p || 4; }
    _fakt(d, p) { return (p || this._pers(d)) / (d.p || 4); }

    async _planLaden() {
      try {
        const lst = this._l('plan'), heute = iso(new Date()), alt = iso(new Date(Date.now() - 7 * 864e5)), l = [];
        (await lst.alle()).forEach((i) => {
          const t = /^rezept:([^;]+);p=(\d+)/.exec(i.description || ''), due = String(i.due || '').slice(0, 10); if (!t) return;
          if (due && due < alt) { lst.weg(i.uid).catch(() => {}); return; } if (due >= heute) l.push({ uid: i.uid, id: t[1], p: Number(t[2]), tag: due });
        });
        this._plan = l;
      } catch (e) { this._plan = this._plan || []; }
      const z = this.shadowRoot && this.shadowRoot.getElementById('wz'); if (z) z.textContent = this._plan.length;
      if (this._ovArt === 'plan') this._planer(); else if (this._ovArt === 'detail') this._detail(this._ovId);
    }
    async _einplanen(d, tag, lang) {
      this._plan = (this._plan || []).concat([{ id: d.id, p: this._pers(d), tag }]); this._toast(L('{0} ist für {1} eingeplant', d.n, lang)); if (this._ovArt === 'detail') this._detail(d.id);
      try { await this._l('plan').dazu(d.n, { due_date: tag, description: `rezept:${d.id};p=${this._pers(d)}` }); } catch (e) { this._toast(L('Fehler beim Speichern')); }
      this._planLaden();
    }
    async _ausplanen(e) { this._plan = this._plan.filter((x) => x !== e); this._planer(); if (e.uid) try { await this._l('plan').weg(e.uid); } catch (x) { this._toast(L('Fehler beim Speichern')); } this._planLaden(); }
    _rahmen(art, titel, inhalt, extra) {
      this._ovArt = art; melden(this, 'open');
      this._ov.innerHTML = `<div class="overlay"><div class="dialog" style="${art === 'plan' || art === 'wkauf' ? 'width:min(1140px,100%)' : ''}"><div class="dkopf"><h2>${titel}</h2>${extra || ''}<button class="zu" aria-label="${L('Schließen')}">✕</button></div>${inhalt}</div></div>`;
      const o = this._ov.querySelector('.overlay'); o.onclick = (e) => { if (e.target === o) this._schliessen(); }; o.querySelector('.zu').onclick = () => this._schliessen(); return o;
    }
    _planer() {
      if (!this._daten) return;
      const l = (this._plan || []).map((e) => Object.assign(e, { d: this._find(e.id) })).filter((e) => e.d);
      const o = this._rahmen('plan', L('Wochenplan'), `<div class="plan"><div class="tage">${woche().map((t, i) => `<div class="tag ${i ? '' : 'jetzt'}"><div>${t.kurz}<small>${t.dat}</small></div>
        ${l.map((e, j) => (e.tag === t.iso ? `<div class="essen" data-j="${j}"><img src="${esc(this._bild(e.d))}" alt="" data-bild="${esc(e.d.id)}"><button class="weg" aria-label="${L('Entfernen')}">✕</button><div>${esc(e.d.n)}<small>${L('{0} Portionen', e.p)}</small></div></div>` : '')).join('')}
        <button class="dazu" data-t="${t.iso}" data-l="${esc(t.lang)}" aria-label="${L('Rezept wählen')}">+</button></div>`).join('')}</div>
        <div class="aktionen">${l.length ? `<button class="knopf gold" data-woche="1">${L('Alles für die Woche einkaufen')}</button>` : `<div class="meta" style="margin:0">${L('Tippe bei einem Tag auf + und wähle ein Rezept. Danach kommen alle Zutaten zusammengezählt auf die Einkaufsliste.')}</div>`}</div></div>`);
      o.querySelectorAll('.essen').forEach((b) => { b.onclick = (ev) => { const e = l[Number(b.dataset.j)]; if (ev.target.closest('.weg')) { this._ausplanen(e); return; } this._pm = this._pm || {}; this._pm[e.id] = e.p; this._detail(e.id); }; });
      o.querySelectorAll('.dazu').forEach((b) => { b.onclick = () => { this._fuer = { iso: b.dataset.t, lang: b.dataset.l }; this._schliessen(); this._render(); this._toast(L('Wähle ein Rezept für {0}', b.dataset.l)); }; });
      const k = o.querySelector('[data-woche]'); if (k) k.onclick = () => this._wochenkauf(l);
    }
    _wochenkauf(l) {
      const s = {};
      l.forEach((e) => { const f = this._fakt(e.d, e.p); e.d.ing.forEach(([n, m]) => { const k = kanon(n); if (this._hab(n)) return; const x = s[k.k] = s[k.k] || { t: ohneMenge(k.t), m: {} }; x.m = plusM(x.m, lesenM(menge(m, f)), 1); }); });
      const w = Object.values(s).sort((a, b) => a.t.localeCompare(b.t));
      const o = this._rahmen('wkauf', L('Einkauf für die Woche'), `<div class="plan"><div class="meta" style="margin:0">${L('{0} Rezepte, {1} Zutaten. Was in deinem Vorrat ist, fehlt hier schon. Nimm weg, was du nicht brauchst.', l.length, w.length)}</div>
        <div class="kliste">${w.map((x, i) => `<label><input type="checkbox" data-i="${i}" checked><span>${esc(x.t)}</span><small>${esc(textM(x.m))}</small></label>`).join('')}</div>
        <div class="aktionen"><button class="knopf gold" data-ok="1">${L('Auf die Einkaufsliste')}</button><button class="knopf" data-zur="1">${L('Zurück zum Plan')}</button></div></div>`);
      o.querySelector('[data-zur]').onclick = () => this._planer();
      o.querySelector('[data-ok]').onclick = async () => { const g = [...o.querySelectorAll('input:checked')].map((c) => w[Number(c.dataset.i)]); if (!g.length) { this._toast(L('Nichts ausgewählt')); return; } this._schliessen(); await this._aufListe(g.map((x) => [x.t, x.m]), 'woche'); };
    }

    _wachBleiben() {
      this._wachEnde(); const an = async () => { try { if (navigator.wakeLock && !document.hidden) this._wl = await navigator.wakeLock.request('screen'); } catch (e) { /* nicht verfügbar */ } };
      an(); this._wv = () => { if (!document.hidden) an(); }; document.addEventListener('visibilitychange', this._wv);
      const stups = () => window.dispatchEvent(new MouseEvent('mousemove', { bubbles: true })); stups(); this._wt = setInterval(stups, 10000);
    }
    _wachEnde() { clearInterval(this._wt); this._wt = null; if (this._wv) { document.removeEventListener('visibilitychange', this._wv); this._wv = null; } if (this._wl) { this._wl.release().catch(() => {}); this._wl = null; } }
    async _textVon(d) { return d.text || (await this._texteLaden())[d.id] || ''; }
    async _kochen1(d) {
      const l = schritteVon(await this._textVon(d), 230); if (!l.length) { this._toast(L('Für dieses Rezept gibt es keine Schritte')); return; }
      const f = this._fakt(d), z = d.ing.map(([n, m]) => { const k = norm(n).replace(/\s*\(.*$/, '').split(/[\s-]+/).pop(); return { n, m: menge(m, f), k: k.length > 4 ? k.replace(LANG === 'de' ? /(en|n|e|er)$/ : /(es|s)$/, '') : k }; }).filter((x) => x.k.length > 1);
      let i = this._kochSt && this._kochSt.id === d.id ? Math.min(this._kochSt.i, l.length) : 0; this._ovArt = 'koch'; melden(this, 'cooking'); this._wachBleiben();
      const zeig = () => {
        this._kochSt = { id: d.id, i }; const start = i === 0, s = start ? '' : l[i - 1], low = norm(s), txt = this._wert(d.id).txt;
        const dabei = start ? z : z.filter((x) => new RegExp('(^|[^a-zäöüß])' + x.k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).test(low)), kg = start ? 30 : s.length > 300 ? 28 : s.length > 200 ? 33 : s.length > 110 ? 38 : 44;
        this._ov.innerHTML = `<div class="koch" style="--kg:${kg}px"><div class="oben"><b>${esc(d.n)}</b><span>${start ? L('{0} Portionen', this._pers(d)) : L('Schritt {0} von {1}', i, l.length)}</span><button class="zu" aria-label="${L('Kochmodus beenden')}">✕</button></div>
          <div class="balken"><i style="width:${(i / l.length * 100).toFixed(1)}%"></i></div>
          <div class="text"><p>${start ? (txt ? `<span style="color:#ffcf8a">${L('Deine Notiz')}: ${esc(txt)}</span><br>` : '') + L('Das brauchst du:') : mitZeiten(esc(s))}</p></div>
          <div class="braucht" ${start ? 'style="max-height:none;overflow-y:auto;flex:6;align-content:flex-start"' : ''}>${dabei.map((x) => `<span>${x.m ? `<b>${esc(x.m)}</b>` : ''}${esc(x.n)}</span>`).join('')}</div>
          <div class="unten"><button data-r="-1" ${start ? 'disabled' : ''}>${L('Zurück')}</button><button class="w" data-r="1">${start ? L('Los geht’s') : i === l.length ? L('Fertig') : L('Weiter')}</button></div></div>`;
        this._ov.querySelector('.zu').onclick = () => { this._wachEnde(); this._detail(d.id); };
        this._ov.querySelectorAll('[data-r]').forEach((b) => { b.onclick = () => { i += Number(b.dataset.r); if (i > l.length) { this._kochSt = null; this._wachEnde(); this._fertig(d); return; } zeig(); }; });
        this._uhren(this._ov, d);
      };
      zeig();
    }
    _uhren(o, d) { o.querySelectorAll('.zeit').forEach((b) => { b.onclick = () => { UHR.start(Number(b.dataset.s), d.n); this._toast(L('Timer läuft: {0}', b.textContent)); }; }); }
    _heuteGekocht(d) { const t = iso(new Date()), k = this._wert(d.id).koch; return k.includes(t) ? k : [t].concat(k); }
    _fertig(d) {
      const w = this._wert(d.id), da = new Set(), z = d.ing.map(([n]) => kanon(n)).filter((k) => k.k !== '*' && this._hab(k.t) && !da.has(k.k) && da.add(k.k)), leer = new Set(); let note = w.note;
      const o = this._rahmen('fertig', L('Guten Appetit!'), `<div class="plan"><h3>${L('Wie war es?')}</h3>${STERNE(note)}<h3>${L('Notiz fürs nächste Mal')}</h3><textarea placeholder="${L('z. B. weniger Salz, 5 Minuten länger')}">${esc(w.txt)}</textarea>
        ${z.length ? `<h3>${L('Ist etwas aufgebraucht?')}</h3><div class="chips">${z.map((k, i) => `<button class="chip" data-z="${i}">${esc(k.t)}</button>`).join('')}</div><div class="meta">${L('Was du antippst, kommt aus dem Vorrat auf die Einkaufsliste.')}</div>` : ''}
        <div class="aktionen"><button class="knopf gold" data-ok="1">${L('Speichern')}</button><button class="knopf" data-nein="1">${L('Nicht merken')}</button></div></div>`);
      o.querySelectorAll('[data-st]').forEach((b) => { b.onclick = () => { note = Number(b.dataset.st) === note ? 0 : Number(b.dataset.st); o.querySelectorAll('[data-st]').forEach((x) => x.classList.toggle('an', Number(x.dataset.st) <= note)); }; });
      o.querySelectorAll('[data-z]').forEach((b) => { b.onclick = () => { const k = z[Number(b.dataset.z)].t; if (leer.has(k)) leer.delete(k); else leer.add(k); b.classList.toggle('wahl', leer.has(k)); }; });
      o.querySelector('[data-nein]').onclick = () => this._detail(d.id);
      o.querySelector('[data-ok]').onclick = async () => { const txt = o.querySelector('textarea').value.trim().slice(0, 500); await this._merken(d, { note, txt, koch: this._heuteGekocht(d) }); if (leer.size) await this._leer([...leer]); else this._toast(L('Gemerkt')); };
    }

    _tipps() {
      const t = new Date(), tag = iso(t), we = [0, 6].includes(t.getDay()), monat = t.getMonth() + 1, kalt = monat >= 10 || monat <= 3, warm = monat >= 6 && monat <= 8, nr = this._tippNr || 0;
      const key = [tag, nr, this._daten.length].join('|'); if (this._tk === key) return this._tl;
      const o = [], grenze = we ? 120 : 50;
      this._daten.forEach((d) => {
        if (d.u || d.x || ['Dessert', 'Side', 'Starter', 'Breakfast'].includes(d.cat) || (d.cat === 'Miscellaneous' && !d.eigen) || d.ing.length < 4 || (!d.f && !d.eigen) || (this._gesehen || []).includes(d.id)) return;
        const w = this._wert(d.id), z = w.koch[0], her = z ? (Date.parse(tag) - Date.parse(z)) / 864e5 : 99, m = d.min || 0; if (her < 14 || (w.note && w.note < 3) || m > grenze * 1.5 || (d.nz || []).includes(monat)) return;
        const k = new Set(d.ing.map(([n]) => kanon(n).k).filter((x) => x !== '*')), f = this._fehlend(d).length, hat = k.size ? (k.size - f) / k.size : 0, s = (d.z || []).find((i) => SAISON[i][1].includes(monat));
        o.push({ d, m, s: s === undefined ? '' : L(SAISON[s][0]), p: hat * 4 - Math.min(f, 10) * 0.18 + (m ? (m <= grenze ? 1 : 0) : -0.3) + (s === undefined ? 0 : 0.8) + (kalt ? (d.w === 1 ? 0.6 : d.w === 2 ? -0.6 : 0) : warm && d.w === 2 ? 0.6 : 0) + (w.fav ? 0.7 : 0) + (w.note > 3 ? 0.5 : 0) + (d.eigen ? 0.4 : 0) + streu(d.id + tag + nr) * 1.8 });
      });
      o.sort((a, b) => b.p - a.p); const l = [], art = new Set();
      (this._plan || []).filter((e) => e.tag === tag).forEach((e) => { const d = this._find(e.id); if (d && l.length < 3) { l.push({ d, m: d.min || 0, s: '', plan: 1 }); art.add(d.cat); } });
      for (const x of o) { if (l.length > 2) break; if (!art.has(x.d.cat) && !l.some((y) => y.d === x.d)) { l.push(x); art.add(x.d.cat); } }
      this._tk = key; return (this._tl = l);
    }
    _heuteHtml() {
      if (this._ber === 'd' || this._kat !== 'alle' || norm(this._suche) || this._favs || this._gekocht || this._kochen || this._fuer) return '';
      const l = this._tipps(); if (!l.length) return '';
      return `<div class="heute"><div class="hk">${L('Heute')}<small>${(this._vorrat || []).length < 8 ? L('Je mehr in deinem Vorrat steht, desto besser passen die Vorschläge') : L('Passend zu Vorrat, Kochzeit und Saison')}</small><button class="knopf klein" data-andere="1">${L('Andere zeigen')}</button></div><div class="tipps">${l.map((x) => {
        const f = this._fehlend(x.d);
        return `<div class="tipp" data-id="${esc(x.d.id)}"><img src="${esc(this._bild(x.d))}" alt="" data-bild="${esc(x.d.id)}"><div><b>${esc(x.d.n)}</b><span>${[x.plan ? L('Für heute geplant') : '', x.m ? minText(x.m) : '', x.s ? L('Saison: {0}', x.s) : ''].filter(Boolean).join(' · ') || esc(katVon(x.d))}</span><span class="z ${f.length ? 'fehlt' : 'ok'}">${f.length ? (f.length > 3 ? L('{0} Zutaten fehlen', f.length) : L('Fehlt: {0}', esc(f.join(', ')))) : L('Alles da')}</span></div></div>`;
      }).join('')}</div></div>`;
    }
    _zufall() {
      let l = this._auswahl(); if (this._kochen && l.length) l = l.map((d) => [this._fehlend(d).length, d]).sort((a, b) => a[0] - b[0]).slice(0, 25).map((x) => x[1]);
      if (l.length > 1) l = l.filter((d) => d.id !== this._ovId); if (!l.length) { this._toast(L('Hier gibt es gerade nichts zum Überraschen')); return; }
      this._detail(l[Math.floor(Math.random() * l.length)].id, true);
    }

    _aufbauen() {
      this.attachShadow({ mode: 'open' });
      this.shadowRoot.innerHTML = `<style>${STIL}</style><div class="wrap"><div class="kopf glass"></div><div class="raster"></div><div class="fdecke swiper" hidden></div><div class="fpanel swiper" hidden><div class="filter"></div><div class="ffuss"><button class="knopf" data-f="weg">${L('Zurücksetzen')}</button><button class="knopf gold" data-f="zu"></button></div></div></div><div id="ov" class="swiper"></div><div id="toast"></div>`;
      const q = (s) => this.shadowRoot.querySelector(s); this._wrap = q('.wrap'); this._kopf = q('.kopf'); this._filter = q('.filter'); this._raster = q('.raster'); this._ov = q('#ov'); this._stil();
      this._fpanel = this.shadowRoot.querySelector('.fpanel'); this._fdecke = this.shadowRoot.querySelector('.fdecke'); this._fesc = (e) => { if (e.key === 'Escape') this._filterAuf(false); };
      this._fdecke.onclick = this._fpanel.querySelector('[data-f=zu]').onclick = () => this._filterAuf(false);
      this._fpanel.querySelector('[data-f=weg]').onclick = () => { this._kat = 'alle'; this._kochen = this._favs = this._gekocht = false; this._render(); this._raster.scrollTop = 0; };
      const mass = () => { const w = this._raster.clientWidth - 4; if (w <= 0) return; const sp = Math.max(2, Math.floor((w + 12) / 182)), kw = Math.floor((w - 12 * (sp - 1)) / sp); this._raster.style.setProperty('--kw', kw + 'px'); this._raster.style.setProperty('--kh', Math.round(kw * 1.1) + 'px'); };
      if (window.ResizeObserver) new ResizeObserver(mass).observe(this._raster); requestAnimationFrame(mass); setTimeout(mass, 500);
      this._raster.addEventListener('click', (e) => { if (e.target.closest('[data-andere]')) { this._gesehen = (this._gesehen || []).concat((this._tl || []).map((x) => x.d.id)); this._tippNr = (this._tippNr || 0) + 1; this._render(); return; } const k = e.target.closest('.karte, .tipp'); if (k) this._detail(k.dataset.id); });
      this.shadowRoot.addEventListener('error', (e) => { const b = e.target; if (!b || !b.dataset || !b.dataset.bild) return; const v = Number(b.dataset.v || 0) + 1, d = this._find(b.dataset.bild); b.dataset.v = v; if (d && v <= 2) b.src = v === 1 && !d.eigen ? FOTOS[1] + d.id + '.webp' : teller(d); }, true);
      this._raster.innerHTML = `<div class="hinweis">${L('Rezepte werden geladen …')}</div>`; melden(this, 'ready');
    }
    _kopfRender() {
      this._kopf.innerHTML = `${this._cfg.title ? `<div class="titel">${esc(this._cfg.title)}</div>` : ''}
        <div class="ber"><button data-b="g">${L('Gerichte')}<span class="zahl"></span></button><button data-b="d">${L('Desserts')}<span class="zahl"></span></button></div>
        <input class="suche" placeholder="${L('Suchen …')}" value="${esc(this._suche)}"><button class="knopf" data-a="filter"></button><span class="fuerz"></span><div class="anzahl"></div>
        <button class="knopf rundk" data-a="zufall" aria-label="${L('Überrasch mich')}">${WUERFEL}</button>
        <button class="knopf" data-a="plan">${L('Wochenplan')}<span class="zahl" id="wz">${(this._plan || []).length}</span></button>
        <button class="knopf gold" data-a="inv">${L('Mein Vorrat')}<span class="zahl" id="vz">${(this._vorrat || []).length}</span></button>
        <button class="knopf" data-a="einkauf" aria-label="${L('Einkaufsliste')}"><ha-icon icon="mdi:cart-outline" style="--mdc-icon-size:18px;vertical-align:-4px"></ha-icon><span class="zahl" id="ek">${this._einkaufZahl()}</span></button>`;
      const k = (a, f) => { this._kopf.querySelector(`[data-a=${a}]`).onclick = f; };
      k('filter', () => this._filterAuf(this._fpanel.hidden)); k('inv', () => this._inventar()); k('plan', () => this._planer()); k('zufall', () => this._zufall());
      k('einkauf', () => { if (!melden(this, 'cart')) return; history.pushState(null, '', '/todo?entity_id=' + encodeURIComponent(this._cfg.shopping_list)); window.dispatchEvent(new CustomEvent('location-changed', { detail: { replace: false } })); });
      this._kopf.querySelectorAll('[data-b]').forEach((b) => { b.onclick = () => this._bereich(b.dataset.b); });
      const s = this._kopf.querySelector('.suche'); s.oninput = () => { this._suche = s.value; clearTimeout(this._sw); this._sw = setTimeout(() => this._render(), 150); };
    }
    _filterAuf(auf) {
      if (auf) {
        const s = this.shadowRoot.activeElement; if (s) s.blur();
      }
      this._fpanel.hidden = this._fdecke.hidden = !auf; window[auf ? 'addEventListener' : 'removeEventListener']('keydown', this._fesc); this._filterKnopf();
    }
    _filterKnopf() {
      const k = this._kopf.querySelector('[data-a=filter]'); if (!k) return;
      const kat = this._kat !== 'alle' && (this._ber === 'd' ? SUESS : KAT).find((x) => x[0] === this._kat);
      const w = [this._kochen && (this._ber === 'd' ? L('Kann ich backen') : L('Kann ich kochen')), this._favs && L('Favoriten'), this._gekocht && L('Schon gekocht'), kat && L(kat[1])].filter(Boolean);
      k.classList.toggle('an', w.length > 0); k.setAttribute('aria-expanded', String(!this._fpanel.hidden)); this._fpanel.querySelector('[data-f=weg]').hidden = !w.length;
      k.innerHTML = `<ha-icon icon="mdi:tune-variant" style="--mdc-icon-size:18px;vertical-align:-4px;margin-right:6px"></ha-icon><span class="ftext">${w.length === 1 ? w[0] : L('Filter')}</span>${w.length > 1 ? `<span class="zahl">${w.length}</span>` : ''}`;
      if (!this._fpanel.hidden) { const y = this._kopf.offsetTop + this._kopf.offsetHeight + 8; this._fpanel.style.top = y + 'px'; this._fpanel.style.maxHeight = Math.max(180, this._raster.parentNode.clientHeight - y - 10) + 'px'; }
    }
    _bereich(b) { this._ber = b; this._kat = 'alle'; this._render(); this._raster.scrollTop = 0; }
    _passt(d, kat, q, ber) {
      ber = ber || this._ber || 'g'; if ((d.u || d.cat === 'Dessert' ? 'd' : 'g') !== ber) return false;
      if (kat !== 'alle' && (kat.startsWith('t:') ? !(d.tg || '').includes(kat.slice(2)) : (ber === 'd' ? d.u : d.cat) !== kat)) return false;
      return !q || q.split(/\s+/).every((w) => d.q.includes(w));
    }
    _auswahl() {
      const q = norm(this._suche); let l = this._daten.filter((d) => this._passt(d, this._kat, q));
      if (this._favs) l = l.filter((d) => { const w = this._wert(d.id); return w.fav || w.note; }).sort((a, b) => this._wert(b.id).note - this._wert(a.id).note);
      if (this._gekocht) l = l.filter((d) => this._wert(d.id).koch.length).sort((a, b) => (this._wert(b.id).koch[0] > this._wert(a.id).koch[0] ? 1 : -1));
      return l;
    }
    _render() {
      if (!this._daten || !this._kopf.firstChild) return;
      const q = norm(this._suche), zaehl = (k, b) => this._daten.filter((d) => this._passt(d, k, q, b)).length;
      this._kopf.querySelectorAll('[data-b]').forEach((b) => { b.classList.toggle('an', b.dataset.b === (this._ber || 'g')); b.querySelector('.zahl').textContent = zaehl('alle', b.dataset.b); });
      this._filter.innerHTML = `<div class="gtitel">${L('Anzeigen')}</div><div class="freihe"><button class="fchip kochen ${this._kochen ? 'an' : ''}">${this._ber === 'd' ? L('Was kann ich backen?') : L('Was kann ich kochen?')}</button><button class="fchip ${this._favs ? 'an' : ''}" data-fav="1">♥ ${L('Favoriten')}</button>${this._gekocht || this._daten.some((d) => this._wert(d.id).koch.length) ? `<button class="fchip ${this._gekocht ? 'an' : ''}" data-gek="1">${L('Schon gekocht')}</button>` : ''}</div><div class="gtitel">${L('Kategorie')}</div><div class="freihe">` + (this._ber === 'd' ? SUESS : KAT).map(([k, t]) => { const n = zaehl(k); return k !== 'alle' && !n && this._kat !== k ? '' : `<button class="fchip ${this._kat === k ? 'an' : ''}" data-k="${k}">${L(t)}<span class="zahl">${n}</span></button>`; }).join('') + '</div>';
      const fz = this._kopf.querySelector('.fuerz'); fz.innerHTML = `${this._fuer ? `<button class="fchip an" data-fuer="1">${L('Für {0}', esc(this._fuer.lang))} ✕</button>` : ''}`; this._filterKnopf();
      const um = (s, f) => { const b = this._filter.querySelector(s); if (b) b.onclick = () => { this[f] = !this[f]; this._render(); this._raster.scrollTop = 0; }; }; um('.kochen', '_kochen'); um('[data-fav]', '_favs'); um('[data-gek]', '_gekocht'); const fu = fz.querySelector('button'); if (fu) fu.onclick = () => { this._fuer = null; this._render(); };
      this._filter.querySelectorAll('[data-k]').forEach((b) => { b.onclick = () => { this._kat = this._kat === b.dataset.k ? 'alle' : b.dataset.k; this._render(); this._raster.scrollTop = 0; }; });
      let l = this._auswahl(); const fehl = {}, ra = this._raster, voll = (h) => { ra.innerHTML = `<div class="hinweis">${h}</div>`; };
      if (this._kochen) l = l.filter((d) => { const f = fehl[d.id] = this._fehlend(d); return !f.length || d.ing.some(([n]) => kanon(n).k !== '*' && this._hab(n)); }).sort((x, y) => fehl[x.id].length - fehl[y.id].length || x.n.localeCompare(y.n));
      this._kopf.querySelector('.anzahl').textContent = L('{0} Rezepte', l.length); this._fpanel.querySelector('[data-f=zu]').textContent = l.length === 1 ? L('1 Rezept anzeigen') : L('{0} Rezepte anzeigen', l.length);
      if (this._fehler) { voll(esc(this._fehler)); return; }
      if (this._kochen && !(this._vorrat || []).length) { voll(`${L('Dein Vorrat ist noch leer.<br>Füge hinzu, was du zu Hause hast.')}<br><br><button class="knopf gold" id="vjetzt">${L('Vorrat eintragen')}</button>`); ra.querySelector('#vjetzt').onclick = () => this._inventar(); return; }
      if (this._favs && !l.length) { voll(L('Noch keine Favoriten.<br>Öffne ein Rezept und tippe auf das Herz oder die Sterne.')); return; }
      if (!l.length) { const an = this._ber === 'd' ? 'g' : 'd', m = this._kochen ? 0 : zaehl('alle', an); voll(L('Keine Rezepte gefunden.') + (m ? `<br><br><button class="knopf gold" id="anders">${an === 'd' ? L('{0} Treffer bei Desserts zeigen', m) : L('{0} Treffer bei Gerichten zeigen', m)}</button>` : '')); const x = ra.querySelector('#anders'); if (x) x.onclick = () => this._bereich(an); return; }
      const kt = (d) => { const f = fehl[d.id]; return `<div class="karte" data-id="${esc(d.id)}"><img loading="lazy" src="${esc(this._bild(d))}" alt="" data-bild="${esc(d.id)}"><div class="verlauf"></div><div class="name">${esc(d.n)}</div>${MARKE(this._wert(d.id))}${f && !f.length ? `<div class="marke">✓ ${L('Alles da')}</div>` : ''}<div class="info ${f ? (f.length ? 'fehlt' : 'ok') : ''}">${f ? (f.length ? L('Fehlt: {0}', esc(f.join(', '))) : L('Alles da')) : esc([katVon(d), d.min ? minText(d.min) : ''].filter(Boolean).join(' · '))}</div></div>`; };
      let n = Math.max(120, ra.scrollTop ? this._n || 0 : 0); ra.innerHTML = this._heuteHtml() + l.slice(0, n).map(kt).join(''); this._n = n;
      ra.onscroll = () => { if (n < l.length && ra.scrollTop + ra.clientHeight * 3 > ra.scrollHeight) { ra.insertAdjacentHTML('beforeend', l.slice(n, n + 120).map(kt).join('')); this._n = n += 120; } };
    }
    _schliessen() { this._ovArt = null; this._invQ = ''; this._wahl = null; this._nz = null; this._ov.innerHTML = ''; melden(this, 'close'); }
    _inventar() {
      const fokus = this.shadowRoot.activeElement && this.shadowRoot.activeElement.id === 'neu', inv = this._vorrat || [], vorher = this._ov.querySelector('.inv'), oben = vorher ? vorher.scrollTop : 0;
      const o = this._rahmen('inv', L('Mein Vorrat'), `<div class="inv"><div class="eingabe"><input class="suche" id="neu" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" placeholder="${L('Zutat suchen (z. B. Eier, Reis) …')}"><button class="knopf gold" id="neuok">${L('Hinzufügen')}</button></div>
        <h3 id="vsh"></h3><div class="chips" id="vs"></div>
        <div id="schnell">${SCHNELL.map(([g, l], i) => `<div class="schnell"><h3>${g}${l.some((n) => !this._da(n)) ? `<button data-gr="${i}">${L('alle markieren')}</button>` : ''}</h3><div class="chips">${l.map((n) => `<button class="chip ${this._da(n) ? 'hab' : ''}" data-s="${esc(n)}">${this._da(n) ? '✓ ' : ''}${esc(n)}</button>`).join('')}</div></div>`).join('')}</div>
        <h3>${L('Zu Hause ({0})', inv.length)}</h3><div class="chips">${inv.length ? inv.map((v, i) => (v.n === this._wahl ? `<span class="paar"><button class="chip nach" data-nach="${i}">${esc(v.n)}: ${L('leer, nachkaufen')}</button><button class="chip" data-weg="${i}">${L('nur entfernen')}</button></span>` : `<button class="chip hab" data-wahl="${esc(v.n)}">${esc(v.n)}<span class="x">✕</span></button>`)).join('') : `<span class="leer">${L('Noch nichts eingetragen.')}</span>`}</div>
        <div class="meta">${L('Wasser, Salz, Pfeffer, Zucker und Öl gelten immer als vorhanden. Was du auf der Einkaufsliste abhakst, kommt von selbst hierher. Ist etwas leer, tippe es unter „Zu Hause“ an.')}</div></div>`);
      this._ov.querySelector('.overlay').style.alignItems = 'flex-start'; const neu = o.querySelector('#neu'), box = o.querySelector('#vs'); neu.value = this._invQ || '';
      const treffer = () => {
        const q = norm(neu.value), frei = (this._zutaten || []).filter((z) => !this._da(z.t)), rang = (z) => { const n = norm(z.t), a = SUCH[kanon(z.t).k] || ''; return n.startsWith(q) ? 0 : n.split(/[\s\-(]+/).some((w) => w.startsWith(q)) || (' ' + a).includes(' ' + q) ? 1 : n.includes(q) || a.includes(q) ? 2 : 9; };
        return q ? frei.map((z) => [rang(z), z]).filter((x) => x[0] < 9).sort((a, b) => a[0] - b[0] || b[1].c - a[1].c).slice(0, 40).map((x) => x[1]) : [];
      };
      const nimm = (n) => { this._invQ = ''; neu.value = ''; this._hinzu(n); };
      const malen = () => {
        const q = neu.value.trim(), l = treffer(), h = o.querySelector('#vsh'); h.textContent = L('Treffer ({0})', l.length); h.style.display = q ? '' : 'none'; o.querySelector('#schnell').style.display = q ? 'none' : '';
        box.innerHTML = !q ? '' : l.map((z) => `<button class="chip" data-neu="${esc(z.t)}">${esc(z.t)}<small>${z.c || ''}</small></button>`).join('') + (!l.some((z) => norm(z.t) === norm(q)) ? `<button class="chip hab" data-neu="${esc(q)}">＋ ${esc(q)}</button>` : '');
        box.querySelectorAll('[data-neu]').forEach((b) => { b.onclick = () => nimm(b.dataset.neu); });
      };
      const ok = () => { const v = neu.value.trim(); if (!v) return; const l = treffer().filter((z) => norm(z.t).startsWith(norm(v)) || (SUCH[kanon(z.t).k] || '').includes(norm(v))); nimm(l.length === 1 ? l[0].t : v); };
      neu.oninput = () => { this._invQ = neu.value; malen(); }; neu.onkeydown = (e) => { if (e.key === 'Enter') ok(); }; o.querySelector('#neuok').onclick = ok;
      o.querySelectorAll('[data-weg]').forEach((b) => { b.onclick = () => this._raus([inv[Number(b.dataset.weg)]]); }); o.querySelectorAll('[data-nach]').forEach((b) => { b.onclick = () => this._leer([inv[Number(b.dataset.nach)].n]); });
      o.querySelectorAll('[data-wahl]').forEach((b) => { b.onclick = () => { this._wahl = b.dataset.wahl; this._inventar(); }; });
      o.querySelectorAll('[data-s]').forEach((b) => { b.onclick = () => { const n = b.dataset.s, k = kanon(n).k; if (!this._da(n)) this._hinzu(n); else this._raus((this._vorrat || []).filter((v) => kanon(v.n).k === k)); }; });
      o.querySelectorAll('[data-gr]').forEach((b) => { b.onclick = () => this._mehrere(SCHNELL[Number(b.dataset.gr)][1].filter((n) => !this._da(n))); });
      malen(); if (fokus) neu.focus(); if (oben) o.querySelector('.inv').scrollTop = oben;
    }
    _detail(id, ueb) {
      const d = this._find(id); if (!d) return; if (this._ovId !== id) { this._tagW = false; this._nz = null; }
      this._ueb = ueb === undefined ? (this._ovId === id && this._ueb) : ueb;
      const pp = this._pers(d), fk = this._fakt(d), w = this._wert(id), text = d.text || (TEXTE && TEXTE[id]) || '', alt = this._ovArt === 'detail' && this._ovId === id && this._ov.querySelector('.dinhalt'), oben = alt ? alt.scrollTop : 0;
      if (!text && !TEXTE) this._texteLaden().then(() => { if (this._ovArt === 'detail' && this._ovId === id && TEXTE) this._detail(id); }); this._ovId = id;
      const mitV = !!(this._vorrat || []).length, fehlt = this._fehlend(d), offen = [...new Map(d.ing.filter(([n]) => !this._hab(n)).map(([n]) => [kanon(n).k, n])).values()], schon = new Set();
      const zeilen = d.ing.map(([n, m]) => { const k = kanon(n).k, hab = this._hab(n), erst = !schon.has(k); schon.add(k); return `<div class="zutat">${mitV ? `<span class="sym ${hab ? 'ok' : 'fehlt'}">${hab ? '✓' : '✗'}</span>` : ''}<span class="zn">${esc(n)}</span><span class="mass">${esc(menge(m, fk))}</span>${k === '*' || !erst ? '' : hab ? `<button class="knopf klein still" data-leer="${esc(n)}">${L('Leer')}</button>` : `${mitV ? `<button class="knopf klein" data-hab="${esc(ohneMenge(kanon(n).t))}">${L('Hab ich')}</button>` : ''}<button class="knopf klein gold" data-kauf="${esc(n)}">＋ ${L('Einkaufsliste')}</button>`}</div>`; }).join('');
      const alleT = mitV ? L('Alle {0} fehlenden auf die Einkaufsliste', offen.length) : L('Alle Zutaten auf die Einkaufsliste');
      const quelle = d.eigen ? (d.src ? `<br><a href="${esc(d.src)}" target="_blank" rel="noopener">${L('Zur Seite')}</a>` : '') : `<br><a href="${esc(WIKI + d.s)}" target="_blank" rel="noopener">${L('Rezept')}: Koch-Wiki</a>${d.f ? `<br><a href="${esc(WIKI + 'Datei:' + d.f)}" target="_blank" rel="noopener">${L('Foto')}: ${esc(d.a)}</a>` : ''}<br><a href="https://creativecommons.org/licenses/by-sa/3.0/" target="_blank" rel="noopener">CC BY-SA 3.0</a>, ${L('bearbeitet')}`;
      const o = this._rahmen('detail', esc(d.n), `<div class="dinhalt"><div class="dbild"><img src="${esc(this._bild(d))}" alt="" data-bild="${esc(d.id)}">
            <div class="haupt"><button class="knopf start" data-koch="1"><ha-icon icon="mdi:chef-hat"></ha-icon>${L('Kochen')}</button>${this._fuer ? `<button class="knopf gold" data-fuer="1">${L('Für {0} einplanen', esc(this._fuer.lang))}</button>` : `<button class="knopf" data-tage="1"><ha-icon icon="mdi:calendar-plus"></ha-icon>${L('Einplanen')}</button>`}
              ${this._tagW && !this._fuer ? `<div class="tagwahl">${woche().map((t) => `<button data-t="${t.iso}" data-l="${esc(t.lang)}" class="${(this._plan || []).some((e) => e.id === id && e.tag === t.iso) ? 'an' : ''}">${t.kurz}<br>${t.d.getDate()}</button>`).join('')}</div>` : ''}</div>
            <div class="portion"><div class="stp"><button data-p="-1" aria-label="${L('Weniger')}">−</button><div><b>${pp}</b><span>${pp === 1 ? L('Portion') : L('Portionen')}${pp === (d.p || 4) && !d.g && !d.eigen ? ' ' + L('(geschätzt)') : ''}</span></div><button data-p="1" aria-label="${L('Mehr')}">+</button></div></div>
            ${STERNE(w.note)}<div class="gek">${w.koch.length ? `<div>${L('Zuletzt gekocht: {0}', datum(w.koch[0]))}${w.koch.length > 1 ? ' (' + w.koch.length + '×)' : ''}</div>` : ''}${w.koch[0] === iso(new Date()) ? '' : `<button class="knopf klein" data-gekocht="1">${L('Heute gekocht')}</button>`}${w.txt || this._nz ? '' : `<button class="knopf klein" data-notiz="1">${L('Notiz schreiben')}</button>`}</div>
            <div class="meta">${esc([katVon(d), d.min ? minText(d.min) : '', d.lv ? L(STUFE[d.lv]) : ''].filter(Boolean).join(' · '))}${quelle}</div></div>
          <div class="drechts">${this._nz ? `<textarea id="nt" placeholder="${L('z. B. weniger Salz, 5 Minuten länger')}">${esc(this._nz.t)}</textarea><div class="aktionen" style="margin:10px 0 18px"><button class="knopf gold klein" data-nok="1">${L('Speichern')}</button><button class="knopf klein" data-nab="1">${L('Abbrechen')}</button></div>` : w.txt ? `<div class="notiz" data-notiz="1"><small>${L('Deine Notiz')}</small>${esc(w.txt)}</div>` : ''}<h3>${L('Zutaten ({0})', d.ing.length)}</h3>${zeilen}
            <div class="aktionen">${!fehlt.length ? `<span class="ok">✓ ${L('Du hast alles zu Hause')}</span>` : `<button class="knopf gold" data-alle="1" data-text="${esc(alleT)}">${esc(alleT)}</button>`}</div>
            <h3>${L('Zubereitung')}</h3>${text ? '' : `<div class="leer">${L('Wird geladen …')}</div>`}<ol class="schritte">${schritteVon(text).map((s) => `<li>${mitZeiten(esc(s))}</li>`).join('')}</ol></div></div>`,
      `${this._ueb ? `<button class="knopf" data-nochmal="1">${WUERFEL}<span>${L('Nochmal')}</span></button>` : ''}<button class="herz" aria-label="${L('Favorit')}">${HERZ(w.fav)}</button>`);
      const k = (s, f) => o.querySelectorAll(s).forEach((b) => { b.onclick = () => f(b); });
      const kauf = (l) => this._aufListe(l.map((n) => [ohneMenge(kanon(n).t), this._bedarf(d, kanon(n).k)]), d.id);
      k('[data-kauf]', (b) => (b._i ? this._vonListe(b, d) : kauf([b.dataset.kauf]))); k('[data-alle]', () => kauf([...o.querySelectorAll('[data-kauf]')].filter((b) => !b._i).map((b) => b.dataset.kauf)));
      k('[data-hab]', (b) => this._hinzu(b.dataset.hab)); k('[data-leer]', (b) => this._leer([b.dataset.leer])); k('.herz', () => this._merken(d, { fav: !w.fav }));
      k('[data-st]', (b) => this._merken(d, { note: Number(b.dataset.st) === w.note ? 0 : Number(b.dataset.st) })); k('[data-p]', (b) => { this._pm = this._pm || {}; this._pm[id] = Math.min(30, Math.max(1, pp + Number(b.dataset.p))); this._detail(id); });
      k('[data-koch]', () => this._kochen1(d)); k('[data-gekocht]', () => this._merken(d, { koch: this._heuteGekocht(d) })); k('[data-notiz]', () => { this._nz = { t: w.txt, neu: 1 }; this._detail(id); }); k('[data-nochmal]', () => this._zufall()); k('[data-tage]', () => { this._tagW = !this._tagW; this._detail(id); });
      k('.haupt [data-fuer]', () => { const t = this._fuer; this._fuer = null; this._render(); this._einplanen(d, t.iso, t.lang); }); k('.tagwahl [data-t]', (b) => this._einplanen(d, b.dataset.t, b.dataset.l)); this._uhren(o, d);
      if (oben) o.querySelector('.dinhalt').scrollTop = oben;
      const nt = o.querySelector('#nt'); if (nt) { nt.oninput = () => { this._nz.t = nt.value; }; if (this._nz.neu) { this._nz.neu = 0; o.querySelector('.dinhalt').scrollTop = 0; } nt.focus(); nt.setSelectionRange(nt.value.length, nt.value.length); k('[data-nab]', () => { this._nz = null; this._detail(id); }); k('[data-nok]', () => { const txt = this._nz.t.trim().slice(0, 500); this._nz = null; this._merken(d, { txt }); }); }
      this._markieren();
    }
    _toast(t, zurueck) {
      const el = this.shadowRoot.getElementById('toast'); el.innerHTML = `<div class="toast">${esc(t)}${zurueck ? `<button>${L('Rückgängig')}</button>` : ''}</div>`;
      if (zurueck) el.querySelector('button').onclick = () => { el.innerHTML = ''; zurueck(); };
      clearTimeout(this._tt); this._tt = setTimeout(() => { el.innerHTML = ''; }, zurueck ? 6000 : 2600);
    }
  }
  if (!customElements.get('cookbook-card')) {
    customElements.define('cookbook-card', CookbookCard); window.customCards = window.customCards || [];
    window.customCards.push({ type: 'cookbook-card', name: 'Cookbook', description: L('Rezepte, Vorrat, Wochenplan und Einkaufsliste'), preview: false, documentationURL: 'https://github.com/caterashi/cookbook-card' });
    console.info(`%c COOKBOOK-CARD %c ${VERSION} `, 'background:#30d158;color:#04210d', 'background:#1a1f2e;color:#fff');
  }
