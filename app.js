/* Concorso 317 - Codice F. Tutto resta nel browser (localStorage). */
(function () {
  "use strict";
  var vista = document.getElementById("vista");
  var CHIAVE = "c317";
  var SCADENZA = new Date("2027-01-28T23:59:00+01:00");
  var MATERIE = window.MATERIE;
  var ORDINE = ["cost", "amm", "imm", "pen", "min", "ing", "inf", "log", "sit"];
  var SOGGETTO = ["cost", "amm", "imm", "pen", "min", "ing", "inf"];
  // Ripartizione stimata dei 25 quesiti sulle materie (il bando non la indica).
  var RIPARTO = { amm: 7, imm: 7, cost: 4, pen: 3, min: 2, ing: 1, inf: 1, log: 7, sit: 8 };
  // Posti del codice F per regione (bando).
  var REGIONI = { "Calabria": 9, "Campania": 13, "Emilia-Romagna": 15, "Friuli-Venezia Giulia": 20, "Lazio": 18, "Liguria": 5, "Lombardia": 41, "Marche": 11, "Piemonte": 15, "Puglia": 16, "Sardegna": 6, "Sicilia": 25, "Toscana": 19, "Umbria": 2, "Veneto": 25 };
  // Settimana: [date, cosa fare, norme della settimana (id di norme.js)]
  var PIANO = [
    ["4-10 gen", "Costituzione: principi, diritti, Parlamento. Presenta la domanda su inPA.", "cost lc1-22 lc1-23"],
    ["11-17 gen", "Costituzione: organi e autonomie. L. 241: principi, termini, responsabile.", "cost l87 l352 l400 l234 l86 lc2-22 l241"],
    ["18-24 gen", "L. 241: partecipazione, semplificazione, invalidità. Accesso (scadenza domanda il 28).", "l241 dpr184 dlgs33 dm2022 cpa dpr1199 l182 l1-26 dlgs36"],
    ["25-31 gen", "D.P.R. 445, privacy, pubblico impiego. Fonti dell'immigrazione.", "dpr445 gdpr dlgs196 dlgs101 dlgs51 dm2023 dlgs165 dpr62 dpr81 l190 dlgs39 dpr487 tui dpr394 ginevra cedu carta tfue l91 dl36"],
    ["1-7 feb", "Patto: procedura comune, screening, frontiera.", "r1348 r1356 r1349 r1352 r1358 r463 r464 r2280"],
    ["8-14 feb", "Patto: competenza, qualifiche, accoglienza. Norme italiane del 2026.", "r1351 r1347 dir1346 r1359 r1350 dir55 dl100 l145 dl168 l218 dlgs251 dlgs25 dpr21 dlgs142 dl13 l47 dl113 dl130 dl20 dl133 l14 dl145 dl37 cgue"],
    ["15-21 feb", "Reati contro la PA. Prima simulazione completa.", "cp l114 dl92 l69 l3-19 dlgs75 dir1021"],
    ["22-28 feb", "Ministero dell'interno. Inglese e informatica.", "dlgs300 dpcm78 dpcm130 l121 tulps dpr180 dlgs139-00 tuel dlgs159 dlgs139-06 dlgs1-18 ccnl ccni cad eidas r1183 l90 nis2 aiact l132"],
    ["1-7 mar", "Ripasso degli errori, due simulazioni, situazionali."],
    ["8-14 mar", "Simulazioni a giorni alterni, novità normative, ripasso delle schede."]
  ];
  var NORMA = {}; // id -> riga di norme.js
  window.NORME.forEach(function (n) { NORMA[n[5]] = n; });
  // Quesiti di ogni norma: i primi 600 sono elencati in norme-quiz.js, gli altri hanno l'id in sesta posizione.
  var PER_NORMA = {};
  window.NORME.forEach(function (n) {
    var id = n[5], lista = [], presi = {};
    function metti(m, i) { if (window.QUIZ[m][i] && !presi[m + i]) { presi[m + i] = 1; lista.push({ m: m, i: i }); } }
    (window.QUIZ_NORME[id] || "").split(";").forEach(function (parte) {
      var pezzi = parte.trim().split(/\s+/), m = pezzi.shift();
      pezzi.forEach(function (p) { var e = p.split("-"); for (var i = +e[0]; i <= +e[e.length - 1]; i++) metti(m, i); });
    });
    ORDINE.forEach(function (m) { window.QUIZ[m].forEach(function (q, i) { if (q[5] === id) metti(m, i); }); });
    PER_NORMA[id] = lista;
  });
  var daPagina = "norme", ultimaNorma = null; // per tornare dove si era dopo il test di una norma

  var stato = carica();
  function carica() {
    var base = { viste: {}, errori: {}, prove: [], schede: {}, norme: {}, piano: {}, regione: "" };
    try {
      var s = JSON.parse(localStorage.getItem(CHIAVE) || "{}");
      for (var k in base) if (s[k]) base[k] = s[k];
    } catch (e) { /* dati illeggibili: si riparte */ }
    return base;
  }
  function salva() { try { localStorage.setItem(CHIAVE, JSON.stringify(stato)); } catch (e) { /* memoria piena o bloccata */ } }

  function esc(t) { return String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function mescola(a) {
    a = a.slice();
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }
  function chiave(m, i) { return m + "|" + window.QUIZ[m][i][0]; }
  function tutti(m) { return window.QUIZ[m].map(function (_, i) { return { m: m, i: i }; }); }
  function it(n) { return (Math.round(n * 1000) / 1000).toString().replace(".", ","); }

  // Quesito pronto da mostrare, con opzioni mescolate. punti[k] = punteggio dell'opzione k.
  function prepara(rif) {
    var q = window.QUIZ[rif.m][rif.i];
    var punti = rif.m === "sit" ? [0.75, 0.375, 0] : [0.75, -0.25, -0.25];
    var opz = mescola([0, 1, 2].map(function (k) { return { t: q[k + 1], p: punti[k] }; }));
    return { m: rif.m, i: rif.i, d: q[0], opz: opz, perche: q[4], scelta: null };
  }
  // Prima le domande mai viste, poi quelle sbagliate, poi le altre.
  function ordina(lista) {
    lista = mescola(lista);
    lista.sort(function (a, b) { return peso(a) - peso(b); });
    return lista;
  }
  function pesca(m, n) { return ordina(tutti(m)).slice(0, n); }
  // Nella simulazione non entrano i quesiti aggiunti per le norme di priorità 3.
  function daProva(r) { var n = NORMA[window.QUIZ[r.m][r.i][5]]; return !n || n[4] < 3; }
  function peso(r) {
    var k = chiave(r.m, r.i);
    if (!stato.viste[k]) return 0;
    return stato.errori[k] ? 1 : 2;
  }
  function registra(q) {
    if (q.scelta === null) return;
    var k = chiave(q.m, q.i);
    stato.viste[k] = 1;
    if (q.opz[q.scelta].p === 0.75) {
      if (stato.errori[k]) { stato.errori[k]--; if (!stato.errori[k]) delete stato.errori[k]; }
    } else {
      stato.errori[k] = 2; // esce dal ripasso dopo due risposte esatte
    }
    salva();
  }
  function listaErrori() {
    var out = [];
    ORDINE.forEach(function (m) { tutti(m).forEach(function (r) { if (stato.errori[chiave(r.m, r.i)]) out.push(r); }); });
    return out;
  }

  /* ---------- testo delle schede ---------- */
  function inline(t) { return esc(t).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>"); }
  function markdown(testo) {
    var righe = testo.split("\n"), html = "", i = 0;
    while (i < righe.length) {
      var r = righe[i].trim();
      if (!r) { i++; continue; }
      if (r.indexOf("## ") === 0) { html += "<h3>" + inline(r.slice(3)) + "</h3>"; i++; }
      else if (r.indexOf("!! ") === 0) { html += '<p class="avviso">' + inline(r.slice(3)) + "</p>"; i++; }
      else if (r.indexOf("- ") === 0) {
        html += "<ul>";
        while (i < righe.length && righe[i].trim().indexOf("- ") === 0) { html += "<li>" + inline(righe[i].trim().slice(2)) + "</li>"; i++; }
        html += "</ul>";
      } else if (r.charAt(0) === "|") {
        html += '<div class="tab"><table>';
        var prima = true;
        while (i < righe.length && righe[i].trim().charAt(0) === "|") {
          var celle = righe[i].trim().replace(/^\|/, "").replace(/\|$/, "").split("|");
          var tag = prima ? "th" : "td";
          html += "<tr>" + celle.map(function (c) { return "<" + tag + ">" + inline(c.trim()) + "</" + tag + ">"; }).join("") + "</tr>";
          prima = false; i++;
        }
        html += "</table></div>";
      } else { html += "<p>" + inline(r) + "</p>"; i++; }
    }
    return html;
  }

  /* ---------- pagine ---------- */
  function oggi() {
    var resta = SCADENZA - new Date(), giorni = Math.floor(resta / 864e5);
    var viste = Object.keys(stato.viste).length;
    var totale = ORDINE.reduce(function (s, m) { return s + window.QUIZ[m].length; }, 0);
    var ultime = stato.prove.slice(-5);
    var errori = listaErrori().length;
    var h = "<h1>317 posti Ministero dell'interno, funzionari amministrativi</h1>";
    h += '<div class="griglia">';
    h += '<div class="carta"><div class="numero">' + (resta > 0 ? giorni : "0") + "</div>" + (resta > 0 ? "giorni per presentare la domanda (scade il 28 gennaio 2027, ore 23:59)" : "La domanda è scaduta il 28 gennaio 2027") + "</div>";
    h += '<div class="carta"><div class="numero">' + viste + "/" + totale + "</div>quesiti già affrontati</div>";
    h += '<a class="carta" href="#/ripasso"><div class="numero">' + errori + "</div>errori da ripassare</a>";
    h += '<div class="carta"><div class="numero">' + (ultime.length ? it(ultime[ultime.length - 1].punti) : "–") + "</div>ultima simulazione (su 30, si passa con 21)</div>";
    h += "</div>";
    h += '<div class="azioni"><a class="btn" href="#/simulazione">Fai una simulazione</a><a class="btn chiaro" href="#/quiz">Allenati per materia</a><a class="btn chiaro" href="norme-concorso-317.pdf" target="_blank" rel="noopener">Scarica il PDF delle norme</a></div>';
    h += "<h2>La prova</h2><div class=\"carta\"><div class=\"tab\"><table><tr><th>Parte</th><th>Quesiti</th><th>Esatta</th><th>Errata</th><th>Non data</th></tr><tr><td>Materie del profilo</td><td>25</td><td>+0,75</td><td>−0,25</td><td>0</td></tr><tr><td>Logico-deduttivi</td><td>7</td><td>+0,75</td><td>−0,25</td><td>0</td></tr><tr><td>Situazionali</td><td>8</td><td>0,75 / 0,375 / 0</td><td>nessuna</td><td>0</td></tr></table></div><p>60 minuti, massimo 30 punti, idoneità con almeno <strong>21</strong>.</p><p>Graduatoria separata per regione. La tua: <select id=\"regione\"><option value=\"\">scegli</option>" + Object.keys(REGIONI).map(function (r) { return "<option" + (stato.regione === r ? " selected" : "") + ">" + r + "</option>"; }).join("") + "</select> " + (REGIONI[stato.regione] ? "<strong>" + REGIONI[stato.regione] + " posti</strong> per il codice F." : "") + "</p></div>";
    if (ultime.length) {
      h += "<h2>Ultime simulazioni</h2><div class=\"carta tab\"><table><tr><th>Data</th><th>Punti</th><th>Esatte</th><th>Errate</th><th>Vuote</th></tr>";
      ultime.slice().reverse().forEach(function (p) { h += "<tr><td>" + esc(p.data) + "</td><td><strong>" + it(p.punti) + "</strong></td><td>" + p.ok + "</td><td>" + p.no + "</td><td>" + p.vuote + "</td></tr>"; });
      h += "</table></div>";
    }
    h += '<p class="muto">I tuoi progressi restano solo in questo browser. <button class="chiaro" id="azzera">Azzera i progressi</button></p>';
    vista.innerHTML = h;
    document.getElementById("regione").onchange = function () { stato.regione = this.value; salva(); oggi(); };
    document.getElementById("azzera").onclick = function () {
      if (confirm("Cancellare errori, simulazioni e spunte salvati in questo browser?")) { localStorage.removeItem(CHIAVE); stato = carica(); oggi(); }
    };
  }

  function schede(n) {
    if (n !== undefined && window.SCHEDE[n]) {
      var s = window.SCHEDE[n];
      var h = '<p><a href="#/schede">← Tutte le schede</a></p><p class="muto">' + esc(MATERIE[s.m]) + "</p><h1>" + esc(s.t) + '</h1><div class="carta">' + markdown(s.x) + "</div>";
      h += '<div class="azioni"><button id="fatta">' + (stato.schede[s.t] ? "Studiata ✓" : "Segna come studiata") + "</button>";
      h += '<a class="btn chiaro" href="#/quiz/' + s.m + '">Quiz di questa materia</a>';
      if (+n + 1 < window.SCHEDE.length) h += '<a class="btn chiaro" href="#/schede/' + (+n + 1) + '">Scheda successiva →</a>';
      h += "</div>";
      vista.innerHTML = h;
      document.getElementById("fatta").onclick = function () {
        if (stato.schede[s.t]) delete stato.schede[s.t]; else stato.schede[s.t] = 1;
        salva(); schede(n);
      };
      return;
    }
    var out = "<h1>Schede di studio</h1>";
    ORDINE.forEach(function (m) {
      var voci = window.SCHEDE.map(function (s, i) { return { s: s, i: i }; }).filter(function (v) { return v.s.m === m; });
      if (!voci.length) return;
      out += "<h2>" + esc(MATERIE[m]) + '</h2><div class="griglia">';
      voci.forEach(function (v) { out += '<a class="carta" href="#/schede/' + v.i + '">' + (stato.schede[v.s.t] ? "✓ " : "") + esc(v.s.t) + "</a>"; });
      out += "</div>";
    });
    vista.innerHTML = out;
  }

  function quiz(m) {
    if (m && window.QUIZ[m]) { allena(pesca(m, 20), MATERIE[m], function () { quiz(m); }); return; }
    var h = '<h1>Quiz per materia</h1><p class="muto">Giri da 20 quesiti, con la spiegazione subito dopo la risposta. Prima escono quelli mai visti.</p><div class="griglia">';
    ORDINE.forEach(function (k) {
      var tot = window.QUIZ[k].length;
      var fatti = tutti(k).filter(function (r) { return stato.viste[chiave(r.m, r.i)]; }).length;
      h += '<a class="carta" href="#/quiz/' + k + '"><strong>' + esc(MATERIE[k]) + '</strong><div class="barra"><i style="width:' + Math.round(fatti / tot * 100) + '%"></i></div><span class="muto">' + fatti + " di " + tot + "</span></a>";
    });
    h += '</div><div class="azioni"><a class="btn chiaro" href="#/ripasso">Ripassa gli errori</a></div>';
    vista.innerHTML = h;
  }

  function ripasso() {
    var lista = listaErrori();
    if (!lista.length) { vista.innerHTML = '<h1>Ripasso errori</h1><p>Nessun errore da ripassare.</p><p><a class="btn" href="#/quiz">Vai ai quiz</a></p>'; return; }
    allena(mescola(lista).slice(0, 20), "Ripasso errori", ripasso);
  }

  // Test di una singola norma, a giri da 20.
  function norma(id) {
    if (!NORMA[id] || !PER_NORMA[id].length) { norme(); return; }
    ultimaNorma = id;
    var torna = daPagina === "piano" ? { href: "#/piano", testo: "Piano" } : { href: "#/norme", testo: "Norme" };
    allena(ordina(PER_NORMA[id]).slice(0, 20), NORMA[id][1], function () { norma(id); }, torna);
  }

  // Allenamento con correzione immediata.
  function allena(rifs, titolo, ancora, torna) {
    torna = torna || { href: "#/quiz", testo: "Materie" };
    var serie = rifs.map(prepara), n = 0, punti = 0, ok = 0;
    function mostra() {
      if (n >= serie.length) {
        vista.innerHTML = "<h1>" + esc(titolo) + '</h1><div class="carta"><div class="numero">' + ok + "/" + serie.length + "</div>risposte migliori<p>Punteggio con le regole del bando: <strong>" + it(punti) + "</strong> su " + it(serie.length * 0.75) + '</p></div><div class="azioni"><button id="ancora">Altro giro</button><a class="btn chiaro" href="' + torna.href + '">' + torna.testo + "</a></div>";
        document.getElementById("ancora").onclick = ancora;
        return;
      }
      var q = serie[n];
      var h = '<div class="testata"><span class="muto">' + esc(titolo) + " · " + (n + 1) + " di " + serie.length + '</span><a href="' + torna.href + '">Esci</a></div><div class="carta"><p><strong>' + esc(q.d) + "</strong></p>";
      q.opz.forEach(function (o, k) { h += '<button class="opzione" data-k="' + k + '">' + esc(o.t) + "</button>"; });
      h += '<div id="esito"></div></div>';
      vista.innerHTML = h;
      var bottoni = vista.querySelectorAll(".opzione");
      bottoni.forEach(function (b) {
        b.onclick = function () {
          q.scelta = +b.dataset.k;
          var p = q.opz[q.scelta].p;
          punti += p; if (p === 0.75) ok++;
          bottoni.forEach(function (x, k) {
            x.disabled = true;
            if (q.opz[k].p === 0.75) x.classList.add("giusta");
            else if (k === q.scelta) x.classList.add("sbagliata");
          });
          registra(q);
          document.getElementById("esito").innerHTML = '<p class="spiega">' + (p === 0.75 ? "Giusto. " : p > 0 ? "Risposta neutra (+0,375). " : q.m === "sit" ? "Risposta meno efficace. " : "Sbagliato. ") + esc(q.perche) + '</p><button id="avanti">Avanti</button>';
          var av = document.getElementById("avanti");
          av.onclick = function () { n++; mostra(); window.scrollTo(0, 0); };
          av.focus();
        };
      });
    }
    mostra();
  }

  /* ---------- simulazione ---------- */
  var prova = null, timer = null;
  function simulazione() {
    if (prova) { disegnaProva(); return; }
    vista.innerHTML = '<h1>Simulazione completa</h1><div class="carta"><p>40 quesiti in 60 minuti: 25 sulle materie, 7 di logica, 8 situazionali. Punteggio come da bando. Come nella prova vera puoi cambiare risposta fino alla consegna.</p><p class="muto">La ripartizione dei 25 quesiti tra le materie è una stima: amministrativo 7, immigrazione 7, costituzionale 4, penale 3, Ministero 2, inglese 1, informatica 1.</p><button id="via">Inizia</button></div>';
    document.getElementById("via").onclick = function () {
      var qs = [];
      SOGGETTO.concat(["log", "sit"]).forEach(function (m) { qs = qs.concat(ordina(tutti(m).filter(daProva)).slice(0, RIPARTO[m]).map(prepara)); });
      prova = { qs: qs, n: 0, fine: Date.now() + 36e5 };
      timer = setInterval(ticchetta, 500);
      disegnaProva();
    };
  }
  function tempo() {
    var s = Math.max(0, Math.round((prova.fine - Date.now()) / 1000));
    return ("0" + Math.floor(s / 60)).slice(-2) + ":" + ("0" + (s % 60)).slice(-2);
  }
  function ticchetta() {
    if (!prova) return;
    var o = document.getElementById("orologio");
    if (o) { o.textContent = tempo(); o.classList.toggle("poco", prova.fine - Date.now() < 3e5); }
    if (Date.now() >= prova.fine) consegna();
  }
  function disegnaProva() {
    var q = prova.qs[prova.n];
    var parte = q.m === "sit" ? "Situazionale" : q.m === "log" ? "Logica" : MATERIE[q.m];
    var h = '<div class="testata"><span class="muto">' + esc(parte) + " · " + (prova.n + 1) + ' di 40</span><span class="orologio" id="orologio">' + tempo() + "</span></div>";
    h += '<div class="carta"><p><strong>' + esc(q.d) + "</strong></p>";
    if (q.m === "sit") h += '<p class="muto">Scegli il comportamento più efficace.</p>';
    q.opz.forEach(function (o, k) { h += '<button class="opzione' + (q.scelta === k ? " scelta" : "") + '" data-k="' + k + '">' + esc(o.t) + "</button>"; });
    h += '<div class="azioni"><button class="chiaro" id="prima"' + (prova.n === 0 ? " disabled" : "") + '>← Indietro</button><button class="chiaro" id="dopo"' + (prova.n === 39 ? " disabled" : "") + '>Avanti →</button><button class="chiaro" id="vuota">Lascia in bianco</button></div></div>';
    h += '<div class="palline">' + prova.qs.map(function (x, i) { return '<button data-n="' + i + '" class="' + (x.scelta !== null ? "data " : "") + (i === prova.n ? "qui" : "") + '">' + (i + 1) + "</button>"; }).join("") + "</div>";
    h += '<div class="azioni"><button id="consegna">Consegna</button><button class="chiaro" id="annulla">Annulla la prova</button></div>';
    vista.innerHTML = h;
    vista.querySelectorAll(".opzione").forEach(function (b) { b.onclick = function () { q.scelta = +b.dataset.k; disegnaProva(); }; });
    vista.querySelectorAll(".palline button").forEach(function (b) { b.onclick = function () { prova.n = +b.dataset.n; disegnaProva(); }; });
    document.getElementById("prima").onclick = function () { prova.n--; disegnaProva(); };
    document.getElementById("dopo").onclick = function () { prova.n++; disegnaProva(); };
    document.getElementById("vuota").onclick = function () { q.scelta = null; if (prova.n < 39) prova.n++; disegnaProva(); };
    document.getElementById("consegna").onclick = function () {
      var vuote = prova.qs.filter(function (x) { return x.scelta === null; }).length;
      if (confirm(vuote ? "Ci sono " + vuote + " quesiti senza risposta. Consegnare?" : "Consegnare la prova?")) consegna();
    };
    document.getElementById("annulla").onclick = function () { if (confirm("Annullare la prova? Non verrà salvata.")) { chiudi(); simulazione(); } };
  }
  function chiudi() { clearInterval(timer); prova = null; }
  function consegna() {
    var qs = prova.qs, punti = 0, ok = 0, no = 0, vuote = 0, per = {};
    qs.forEach(function (q) {
      var m = per[q.m] || (per[q.m] = { punti: 0, n: 0 });
      m.n++;
      if (q.scelta === null) { vuote++; return; }
      var p = q.opz[q.scelta].p;
      punti += p; m.punti += p;
      if (p === 0.75) ok++; else no++;
      registra(q);
    });
    stato.prove.push({ data: new Date().toLocaleDateString("it-IT"), punti: punti, ok: ok, no: no, vuote: vuote });
    stato.prove = stato.prove.slice(-30);
    salva(); chiudi();
    var h = '<h1>Risultato</h1><div class="carta"><div class="numero">' + it(punti) + " / 30</div><p>" + (punti >= 21 ? "Idoneo: soglia di 21 raggiunta." : "Sotto la soglia di 21.") + " Esatte " + ok + ", non esatte " + no + ", vuote " + vuote + '.</p><p class="muto">Per entrare tra i vincitori punta ad almeno 25 (obiettivo di studio, non una soglia ufficiale).</p></div>';
    h += '<div class="carta tab"><table><tr><th>Parte</th><th>Punti</th><th>Su</th></tr>';
    ORDINE.forEach(function (m) { if (per[m]) h += "<tr><td>" + esc(MATERIE[m]) + "</td><td>" + it(per[m].punti) + "</td><td>" + it(per[m].n * 0.75) + "</td></tr>"; });
    h += "</table></div><h2>Correzione</h2>";
    qs.forEach(function (q, i) {
      var p = q.scelta === null ? null : q.opz[q.scelta].p;
      h += '<div class="carta"><p><strong>' + (i + 1) + ". " + esc(q.d) + "</strong></p>";
      q.opz.forEach(function (o, k) { h += '<button class="opzione ' + (o.p === 0.75 ? "giusta" : k === q.scelta ? "sbagliata" : "") + '" disabled>' + (k === q.scelta ? "La tua risposta: " : "") + esc(o.t) + "</button>"; });
      h += '<p class="spiega">' + (p === null ? "Non risposta. " : "Punti: " + it(p) + ". ") + esc(q.perche) + "</p></div>";
    });
    h += '<div class="azioni"><a class="btn" href="#/ripasso">Ripassa gli errori</a><a class="btn chiaro" href="#/">Torna all\'inizio</a></div>';
    vista.innerHTML = h;
    window.scrollTo(0, 0);
  }

  /* ---------- norme ---------- */
  // "3 fatti, 1 da ripassare" per i quesiti di una norma.
  function progresso(id) {
    var fatti = 0, errati = 0;
    PER_NORMA[id].forEach(function (r) { var k = chiave(r.m, r.i); if (stato.viste[k]) fatti++; if (stato.errori[k]) errati++; });
    return fatti ? fatti + " fatti" + (errati ? ", " + errati + " da ripassare" : "") : "";
  }
  function bottoneTest(id) {
    if (!PER_NORMA[id].length) return '<span class="muto">Senza test: testo ufficiale non trovato online</span>';
    return '<a class="btn chiaro mini" href="#/norma/' + id + '">Test · ' + PER_NORMA[id].length + ' quesiti</a> <span class="muto">' + progresso(id) + "</span>";
  }
  var filtro = { testo: "", materia: "" };
  function norme() {
    var h = '<h1>Norme e leggi</h1><p class="muto">Testi ufficiali: Normattiva (vigente), EUR-Lex, ministeri. Spunta quelle studiate. Priorità 1 = da sapere bene. Sotto ogni norma c\'è il suo test.</p>';
    h += '<div class="azioni"><a class="btn" href="norme-concorso-317.pdf" target="_blank" rel="noopener">PDF con tutte le norme</a></div>';
    h += '<p><input type="search" id="cerca" placeholder="Cerca (es. 241, asilo, accesso)" value="' + esc(filtro.testo) + '"> <select id="materia"><option value="">Tutte le materie</option>';
    SOGGETTO.forEach(function (m) { if (window.NORME.some(function (n) { return n[0] === m; })) h += '<option value="' + m + '"' + (filtro.materia === m ? " selected" : "") + ">" + esc(MATERIE[m]) + "</option>"; });
    h += '</select></p><div id="elenco"></div>';
    vista.innerHTML = h;
    var box = document.getElementById("elenco");
    function elenco() {
      var t = filtro.testo.toLowerCase(), out = "", ultima = "";
      var scelte = window.NORME.filter(function (n) { return (!filtro.materia || n[0] === filtro.materia) && (!t || (n[1] + " " + n[3] + " " + window.gruppoNorma(n)).toLowerCase().indexOf(t) >= 0); });
      scelte.forEach(function (n) {
        var gruppo = window.gruppoNorma(n);
        if (gruppo !== ultima) { out += (ultima ? "</div>" : "") + "<h2>" + esc(gruppo) + '</h2><div class="carta">'; ultima = gruppo; }
        var url = window.linkNorma(n[2]);
        out += '<div class="norma" id="n-' + n[5] + '"><input type="checkbox" aria-label="Studiata" data-k="' + esc(n[1]) + '"' + (stato.norme[n[1]] ? " checked" : "") + "><div>" + (url ? '<a href="' + esc(url) + '" target="_blank" rel="noopener">' + esc(n[1]) + "</a>" : "<strong>" + esc(n[1]) + "</strong>") + ' <span class="etichetta p' + n[4] + '">priorità ' + n[4] + '</span><br><span class="muto">' + esc(n[3]) + "</span><br>" + bottoneTest(n[5]) + "</div></div>";
      });
      box.innerHTML = out ? out + "</div>" : "<p>Nessuna norma trovata.</p>";
      box.querySelectorAll("input[type=checkbox]").forEach(function (c) {
        c.onchange = function () { if (c.checked) stato.norme[c.dataset.k] = 1; else delete stato.norme[c.dataset.k]; salva(); };
      });
    }
    elenco();
    document.getElementById("cerca").oninput = function () { filtro.testo = this.value; elenco(); };
    document.getElementById("materia").onchange = function () { filtro.materia = this.value; elenco(); };
  }

  // Un giorno del piano: norme con gli articoli da studiare, test e cosa ricordare.
  var puntoPiano = null;
  function giorno(g, chiaveGiorno) {
    var h = '<section class="giorno"><h3>' + esc(g[0]) + " · " + esc(g[1]) + "</h3>";
    g[2].forEach(function (v, j) {
      var id = v[0];
      h += '<div class="voce" data-p="' + chiaveGiorno + "-" + j + '"><strong>' + esc(NORMA[id][1]) + "</strong><ul>";
      v[1].split("|").forEach(function (riga) {
        h += (riga.charAt(0) === "★" ? '<li class="chiave">' : "<li>") + esc(riga) + "</li>";
      });
      h += "</ul>" + bottoneTest(id) + (progresso(id) ? ' <span class="muto">' + progresso(id) + "</span>" : "") + "</div>";
    });
    return h + '<p class="ricorda"><strong>Da ricordare:</strong> ' + esc(g[3]) + "</p></section>";
  }
  function piano() {
    var h = '<h1>Piano di 10 settimane</h1><p class="muto">4 gennaio - 14 marzo 2027. Ogni giorno: 90 minuti di studio, 30 di quiz, 30 di ripasso, più 15 di logica o situazionali e 10 di inglese. Prima di iniziare fai una simulazione a freddo, per vedere da dove parti. La data della prova sarà pubblicata su inPA almeno 15 giorni prima.</p>';
    h += '<p class="muto">In ogni settimana apri «Giorno per giorno». In grassetto con ★ gli articoli chiave, da sapere bene: la priorità è una stima di studio, non è indicata nel bando.</p><div class="carta">';
    var aperta = puntoPiano ? +puntoPiano.split("-")[0] : -1;
    PIANO.forEach(function (p, i) {
      h += '<label class="norma"><input type="checkbox" data-k="' + i + '"' + (stato.piano[i] ? " checked" : "") + "><span><strong>Settimana " + (i + 1) + " · " + esc(p[0]) + "</strong><br>" + esc(p[1]) + "</span></label>";
      var giorni = window.DETTAGLIO[i];
      h += '<details class="settimana"' + (i === aperta ? " open" : "") + "><summary>Giorno per giorno" + (p[2] ? ", con gli articoli" : "") + "</summary>";
      giorni.forEach(function (g, d) { h += giorno(g, i + "-" + d); });
      h += '<p class="muto">Sabato: ripasso degli errori della settimana' + (i === 7 ? " e una simulazione" : "") + ". Domenica: riposo.</p></details>";
    });
    h += "</div>";
    vista.innerHTML = h;
    vista.querySelectorAll("input").forEach(function (c) {
      c.onchange = function () { if (c.checked) stato.piano[c.dataset.k] = 1; else delete stato.piano[c.dataset.k]; salva(); };
    });
    vista.querySelectorAll('.voce a[href^="#/norma/"]').forEach(function (a) {
      a.onclick = function () { puntoPiano = a.closest(".voce").dataset.p; };
    });
  }

  /* ---------- instradamento ---------- */
  function vai() {
    var p = location.hash.replace(/^#\/?/, "").split("/");
    var pagine = { "": oggi, schede: schede, quiz: quiz, ripasso: ripasso, simulazione: simulazione, norme: norme, piano: piano, norma: norma };
    if (p[0] !== "norma" && p[0] !== "norme" && p[0] !== "piano") ultimaNorma = puntoPiano = null;
    (pagine[p[0]] || oggi)(p[1]);
    var voce = p[0] === "norma" ? daPagina : p[0];
    document.querySelectorAll("#menu a").forEach(function (a) { a.classList.toggle("qui", a.getAttribute("href") === "#/" + voce); });
    window.scrollTo(0, 0);
    if (p[0] === "norme" || p[0] === "piano") {
      daPagina = p[0];
      var riga = p[0] === "piano"
        ? puntoPiano && vista.querySelector('[data-p="' + puntoPiano + '"]')
        : ultimaNorma && document.getElementById("n-" + ultimaNorma);
      if (riga) riga.scrollIntoView({ block: "center" });
      ultimaNorma = puntoPiano = null;
    }
  }
  window.addEventListener("hashchange", vai);
  window.addEventListener("beforeunload", function (e) { if (prova) { e.preventDefault(); e.returnValue = ""; } });
  vai();

  if ("serviceWorker" in navigator && location.protocol === "https:") navigator.serviceWorker.register("sw.js");
})();
