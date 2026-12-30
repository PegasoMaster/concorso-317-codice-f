// [materia, titolo, link, cosa studiare, priorità 1-3]
// link: "n:..." = Normattiva (URN) · "e:..." = EUR-Lex (ELI) · "http..." = altro · "" = nessun testo online verificato
window.NORME = [
["cost","Costituzione della Repubblica italiana","n:costituzione:1947-12-27","Tutta. A memoria: artt. 1-12, 13-28, 55-100, 101-113, 117-120, 134-139",1,"cost"],
["cost","L. cost. 11 febbraio 2022, n. 1 (ambiente e animali)","n:legge.costituzionale:2022-02-11;1","Modifiche agli artt. 9 e 41",2,"lc1-22"],
["cost","L. cost. 7 novembre 2022, n. 2 (insularità)","n:legge.costituzionale:2022-11-07;2","Nuovo comma dell'art. 119",3,"lc2-22"],
["cost","L. cost. 26 settembre 2023, n. 1 (sport)","n:legge.costituzionale:2023-09-26;1","Nuovo comma dell'art. 33",3,"lc1-23"],
["cost","L. 11 marzo 1953, n. 87 (Corte costituzionale)","n:legge:1953-03-11;87","Giudizio in via incidentale e principale, effetti delle sentenze",2,"l87"],
["cost","L. 25 maggio 1970, n. 352 (referendum)","n:legge:1970-05-25;352","Richiesta, controlli, quorum",3,"l352"],
["cost","L. 23 agosto 1988, n. 400 (Governo)","n:legge:1988-08-23;400","Artt. 1-5, 14, 15, 17 (decreti e regolamenti)",2,"l400"],
["cost","L. 24 dicembre 2012, n. 234 (partecipazione all'UE)","n:legge:2012-12-24;234","Legge europea e legge di delegazione europea",3,"l234"],
["cost","L. 26 giugno 2024, n. 86 (autonomia differenziata)","n:legge:2024-06-26;86","Art. 116, c. 3 Cost.; sentenza Corte cost. 192/2024",2,"l86"],
["cost","L. 5 febbraio 1992, n. 91 (cittadinanza)","n:legge:1992-02-05;91","Modi di acquisto della cittadinanza",2,"l91"],
["cost","D.L. 28 marzo 2025, n. 36 (cittadinanza)","n:decreto.legge:2025-03-28;36","Limiti alla trasmissione per discendenza ai nati all'estero",3,"dl36"],

["amm","L. 7 agosto 1990, n. 241 (procedimento e accesso)","n:legge:1990-08-07;241","Tutta: è la norma più importante. Accesso: artt. 22-28",1,"l241"],
["amm","D.M. Interno 16 marzo 2022 (documenti sottratti all'accesso) — citato nel bando","https://www.interno.gov.it/sites/default/files/2022-03/dm_atti_sottratti_accesso_16-03-2022.pdf","Le categorie di documenti esclusi e il motivo dell'esclusione",1,"dm2022"],
["amm","D.M. Interno 15 dicembre 2023 (titolare del trattamento dei dati) — citato nel bando","","Chi è titolare del trattamento nel Ministero (testo non trovato online)",3,"dm2023"],
["amm","D.P.R. 9 maggio 1994, n. 487 (concorsi pubblici)","n:decreto.del.presidente.della.repubblica:1994-05-09;487","Art. 5: preferenze e riserve",3,"dpr487"],
["amm","D.P.R. 12 aprile 2006, n. 184 (accesso ai documenti)","n:decreto.del.presidente.della.repubblica:2006-04-12;184","Accesso informale e formale, controinteressati, termini",1,"dpr184"],
["amm","D.lgs. 14 marzo 2013, n. 33 (trasparenza)","n:decreto.legislativo:2013-03-14;33","Artt. 1-5-bis (accesso civico), Amministrazione trasparente",1,"dlgs33"],
["amm","L. 6 novembre 2012, n. 190 (anticorruzione)","n:legge:2012-11-06;190","Art. 1: ANAC, piani, responsabile anticorruzione",2,"l190"],
["amm","D.lgs. 8 aprile 2013, n. 39 (inconferibilità e incompatibilità)","n:decreto.legislativo:2013-04-08;39","Differenza tra inconferibilità e incompatibilità",3,"dlgs39"],
["amm","D.lgs. 30 marzo 2001, n. 165 (pubblico impiego)","n:decreto.legislativo:2001-03-30;165","Artt. 1-7, 35, 36, 52-55-septies",1,"dlgs165"],
["amm","D.P.R. 16 aprile 2013, n. 62 (codice di comportamento)","n:decreto.del.presidente.della.repubblica:2013-04-16;62","Regali, conflitto di interessi, astensione",1,"dpr62"],
["amm","D.P.R. 13 giugno 2023, n. 81 (modifiche al codice)","n:decreto.del.presidente.della.repubblica:2023-06-13;81","Uso delle tecnologie e dei social media",2,"dpr81"],
["amm","D.P.R. 28 dicembre 2000, n. 445 (documentazione amministrativa)","n:decreto.del.presidente.della.repubblica:2000-12-28;445","Artt. 18, 19, 38, 46, 47, 71, 75, 76",1,"dpr445"],
["amm","Reg. (UE) 2016/679 (GDPR)","e:reg/2016/679","Artt. 4-7, 9, 12-22, 24, 28, 32-39",2,"gdpr"],
["amm","D.lgs. 30 giugno 2003, n. 196 (codice privacy)","n:decreto.legislativo:2003-06-30;196","Basi giuridiche per la PA, Garante",3,"dlgs196"],
["amm","D.lgs. 10 agosto 2018, n. 101 (adeguamento al GDPR)","n:decreto.legislativo:2018-08-10;101","Cosa modifica",3,"dlgs101"],
["amm","D.lgs. 18 maggio 2018, n. 51 (dati per finalità di polizia)","n:decreto.legislativo:2018-05-18;51","Ambito di applicazione",3,"dlgs51"],
["amm","D.lgs. 2 luglio 2010, n. 104 (processo amministrativo)","n:decreto.legislativo:2010-07-02;104","Artt. 7, 29-31, 41, 116, 133",2,"cpa"],
["amm","D.P.R. 24 novembre 1971, n. 1199 (ricorsi amministrativi)","n:decreto.del.presidente.della.repubblica:1971-11-24;1199","Gerarchico, opposizione, straordinario al Presidente della Repubblica",2,"dpr1199"],
["amm","L. 2 dicembre 2025, n. 182 (semplificazioni)","n:legge:2025-12-02;182","Annullamento d'ufficio entro 6 mesi",2,"l182"],
["amm","L. 7 gennaio 2026, n. 1 (Corte dei conti)","n:legge:2026-01-07;1","Responsabilità erariale",3,"l1-26"],
["amm","D.lgs. 31 marzo 2023, n. 36 (contratti pubblici)","n:decreto.legislativo:2023-03-31;36","Solo principi (artt. 1-12) e responsabile unico del progetto",3,"dlgs36"],

["imm","Direttiva (UE) 2024/1346 (accoglienza)","e:dir/2024/1346","Trattenimento (art. 10), lavoro (art. 17), condizioni materiali",1,"dir1346"],
["imm","Regolamento (UE) 2024/1347 (qualifiche)","e:reg/2024/1347","Definizioni, persecuzione, danno grave, esclusione, permessi",1,"r1347"],
["imm","Regolamento (UE) 2024/1348 (procedure)","e:reg/2024/1348","Artt. 26-28 (domanda), 35, 38, 42-54 (accelerata e frontiera), 67 (ricorsi)",1,"r1348"],
["imm","Regolamento (UE) 2024/1349 (rimpatrio alla frontiera)","e:reg/2024/1349","Procedura dopo il rigetto in frontiera",2,"r1349"],
["imm","Regolamento (UE) 2024/1350 (reinsediamento)","e:reg/2024/1350","Differenza tra reinsediamento e ricollocazione",3,"r1350"],
["imm","Regolamento (UE) 2024/1351 (gestione di asilo e migrazione)","e:reg/2024/1351","Criteri di competenza, solidarietà (artt. 12, 56), termini",1,"r1351"],
["imm","Regolamento (UE) 2024/1352 (banche dati)","e:reg/2024/1352","Solo l'oggetto",3,"r1352"],
["imm","Regolamento (UE) 2024/1356 (accertamenti/screening)","e:reg/2024/1356","Ambito (artt. 5, 7), durata e contenuto (art. 8)",1,"r1356"],
["imm","Regolamento (UE) 2024/1358 (Eurodac)","e:reg/2024/1358","Chi si registra, dall'età di 6 anni",2,"r1358"],
["imm","Regolamento (UE) 2024/1359 (crisi e forza maggiore)","e:reg/2024/1359","Quando si attiva e quali deroghe consente",2,"r1359"],
["imm","Regolamento (UE) 2026/463 (paese terzo sicuro)","e:reg/2026/463","Che cosa cambia nel concetto",2,"r463"],
["imm","Regolamento (UE) 2026/464 (paesi di origine sicuri)","e:reg/2026/464","Elenco UE",2,"r464"],
["imm","Regolamento (UE) 2026/2280 (rimpatri)","e:reg/2026/2280","Ordine europeo di rimpatrio, trattenimento, applicazione graduale",2,"r2280"],
["imm","D.L. 12 giugno 2026, n. 100 (attuazione del Patto)","n:decreto.legge:2026-06-12;100","Artt. 10-17",1,"dl100"],
["imm","L. 7 agosto 2026, n. 145 (conversione del D.L. 100)","n:legge:2026-08-07;145","Converte il D.L. 100 senza modifiche: studia direttamente il decreto",3,"l145"],
["imm","D.L. 29 settembre 2026, n. 168","n:decreto.legge:2026-09-29;168","Art. 4 (transitorio fino al 30 aprile 2027, documento di 1 anno), 4-bis, 4-ter",1,"dl168"],
["imm","L. 27 novembre 2026, n. 218 (conversione del D.L. 168)","n:legge:2026-11-27;218","Modifiche introdotte in conversione",2,"l218"],
["imm","D.lgs. 25 luglio 1998, n. 286 (testo unico immigrazione)","n:decreto.legislativo:1998-07-25;286","Artt. 2-5, 9, 10, 10-bis, 10-ter, 12-14, 18, 19, 22, 29-33",1,"tui"],
["imm","D.P.R. 31 agosto 1999, n. 394 (regolamento del testo unico)","n:decreto.del.presidente.della.repubblica:1999-08-31;394","Solo consultazione",3,"dpr394"],
["imm","D.lgs. 19 novembre 2007, n. 251 (qualifiche)","n:decreto.legislativo:2007-11-19;251","Rifugiato, protezione sussidiaria, cessazione, esclusione",1,"dlgs251"],
["imm","D.lgs. 28 gennaio 2008, n. 25 (procedure)","n:decreto.legislativo:2008-01-28;25","Artt. 3, 4, 5, 12-14, 26-32, 35-35-ter",1,"dlgs25"],
["imm","D.P.R. 12 gennaio 2015, n. 21 (procedure di protezione internazionale)","n:decreto.del.presidente.della.repubblica:2015-01-12;21","Artt. 2, 6, 13-15: voto in Commissione, decisione, revoca. Le parti su CARA, CIE e Dublino sono superate",2,"dpr21"],
["imm","D.lgs. 18 agosto 2015, n. 142 (accoglienza e trattenimento)","n:decreto.legislativo:2015-08-18;142","Artt. 4-6-quater, 8-11, 17-23 (il 23 è la revoca dell'accoglienza)",1,"dlgs142"],
["imm","D.L. 17 febbraio 2017, n. 13 (sezioni specializzate)","n:decreto.legge:2017-02-17;13","Competenza delle sezioni specializzate",2,"dl13"],
["imm","L. 7 aprile 2017, n. 47 (minori non accompagnati)","n:legge:2017-04-07;47","Divieto di respingimento, tutore, accertamento dell'età",2,"l47"],
["imm","D.L. 4 ottobre 2018, n. 113","n:decreto.legge:2018-10-04;113","Contesto: abolizione della protezione umanitaria",3,"dl113"],
["imm","D.L. 21 ottobre 2020, n. 130","n:decreto.legge:2020-10-21;130","Contesto: protezione speciale",3,"dl130"],
["imm","D.L. 10 marzo 2023, n. 20 (decreto Cutro)","n:decreto.legge:2023-03-10;20","Restrizioni alla protezione speciale",3,"dl20"],
["imm","D.L. 5 ottobre 2023, n. 133","n:decreto.legge:2023-10-05;133","Contesto: minori e accoglienza",3,"dl133"],
["imm","L. 21 febbraio 2024, n. 14 (protocollo Italia-Albania)","n:legge:2024-02-21;14","Ratifica e centri in Albania",2,"l14"],
["imm","D.L. 11 ottobre 2024, n. 145","n:decreto.legge:2024-10-11;145","Contesto: flussi e trattenimento",3,"dl145"],
["imm","D.L. 28 marzo 2025, n. 37 (centri di permanenza)","n:decreto.legge:2025-03-28;37","Uso dei centri in Albania",3,"dl37"],
["imm","Convenzione di Ginevra 1951 (ratificata con L. 722/1954)","n:legge:1954-07-24;722","Art. 1 (definizione di rifugiato) e art. 33 (non respingimento)",1,"ginevra"],
["imm","CEDU (ratificata con L. 848/1955)","n:legge:1955-08-04;848","Artt. 3, 5, 8, 13",2,"cedu"],
["imm","Carta dei diritti fondamentali dell'UE","https://eur-lex.europa.eu/legal-content/IT/TXT/?uri=CELEX:12012P/TXT","Artt. 4, 18, 19, 47",2,"carta"],
["imm","Trattato sul funzionamento dell'UE","https://eur-lex.europa.eu/legal-content/IT/TXT/?uri=CELEX:12012E/TXT","Artt. 77-80 e 267",2,"tfue"],
["imm","Direttiva 2001/55/CE (protezione temporanea)","e:dir/2001/55","Quando si attiva",3,"dir55"],
["imm","Corte di giustizia UE, C-758/24 e C-759/24 (1° agosto 2025)","https://eur-lex.europa.eu/legal-content/IT/TXT/?uri=CELEX:62024CJ0758","Paesi sicuri e controllo del giudice",2,"cgue"],

["pen","Codice penale (R.D. 19 ottobre 1930, n. 1398)","n:regio.decreto:1930-10-19;1398","Artt. 1-2, 40-59, 110; 314-360; 361, 476, 479",1,"cp"],
["pen","L. 9 agosto 2024, n. 114 (abrogazione dell'abuso d'ufficio)","n:legge:2024-08-09;114","Abroga l'art. 323 e riscrive il 346-bis",1,"l114"],
["pen","D.L. 4 luglio 2024, n. 92 (art. 314-bis)","n:decreto.legge:2024-07-04;92","Indebita destinazione di denaro o cose mobili",2,"dl92"],
["pen","L. 27 maggio 2015, n. 69","n:legge:2015-05-27;69","Contesto: inasprimento delle pene",3,"l69"],
["pen","L. 9 gennaio 2019, n. 3","n:legge:2019-01-09;3","Contesto: pene accessorie e non punibilità",3,"l3-19"],
["pen","D.lgs. 14 luglio 2020, n. 75","n:decreto.legislativo:2020-07-14;75","Contesto: interessi finanziari dell'UE",3,"dlgs75"],
["pen","Direttiva (UE) 2026/1021 (lotta alla corruzione)","e:dir/2026/1021","Solo l'esistenza: da recepire",3,"dir1021"],

["min","D.lgs. 30 luglio 1999, n. 300 (organizzazione del Governo)","n:decreto.legislativo:1999-07-30;300","Artt. 11, 14, 15",1,"dlgs300"],
["min","D.P.C.M. 11 giugno 2019, n. 78 (organizzazione del Ministero dell'interno)","n:presidente.consiglio.ministri:decreto:2019-06-11;78","Dipartimenti e Direzioni centrali",1,"dpcm78"],
["min","D.P.C.M. 22 maggio 2026, n. 130 (modifiche)","n:presidente.consiglio.ministri:decreto:2026-05-22;130","Novità 2026",2,"dpcm130"],
["min","L. 1° aprile 1981, n. 121 (pubblica sicurezza)","n:legge:1981-04-01;121","Artt. 1-6, 13-20",2,"l121"],
["min","R.D. 18 giugno 1931, n. 773 (TULPS)","n:regio.decreto:1931-06-18;773","Nozioni essenziali",3,"tulps"],
["min","D.P.R. 3 aprile 2006, n. 180 (Prefetture-UTG)","n:decreto.del.presidente.della.repubblica:2006-04-03;180","Funzioni della Prefettura",2,"dpr180"],
["min","D.lgs. 19 maggio 2000, n. 139 (carriera prefettizia)","n:decreto.legislativo:2000-05-19;139","Solo l'oggetto",3,"dlgs139-00"],
["min","D.lgs. 18 agosto 2000, n. 267 (enti locali)","n:decreto.legislativo:2000-08-18;267","Artt. 54, 141-143",2,"tuel"],
["min","D.lgs. 6 settembre 2011, n. 159 (antimafia)","n:decreto.legislativo:2011-09-06;159","Comunicazione e informazione antimafia",3,"dlgs159"],
["min","D.lgs. 8 marzo 2006, n. 139 (Vigili del fuoco)","n:decreto.legislativo:2006-03-08;139","Solo l'oggetto",3,"dlgs139-06"],
["min","D.lgs. 2 gennaio 2018, n. 1 (protezione civile)","n:decreto.legislativo:2018-01-02;1","Tipi di emergenza",3,"dlgs1-18"],

["min","CCNL Comparto Funzioni centrali 2025-2027 (6 agosto 2026) — citato nel bando","https://www.inps.it/content/dam/inps-site/pdf/file-at/amministrazione-trasparente/documenti/personale/CCNL_CFC_2025-2027.pdf","Aree, doveri, sanzioni disciplinari, lavoro agile",2,"ccnl"],
["min","CCNI Amministrazione civile dell'interno (11 ottobre 2023), Allegato A — citato nel bando","","Famiglie professionali e profili (cercalo su interno.gov.it)",3,"ccni"],

["inf","D.lgs. 7 marzo 2005, n. 82 (Codice dell'amministrazione digitale)","n:decreto.legislativo:2005-03-07;82","Artt. 1, 3, 3-bis, 20-24, 40-47, 64, 65",1,"cad"],
["inf","Reg. (UE) 910/2014 (eIDAS)","e:reg/2014/910","Tipi di firma elettronica",2,"eidas"],
["inf","Reg. (UE) 2024/1183 (identità digitale europea)","e:reg/2024/1183","Portafoglio europeo di identità digitale",3,"r1183"],
["inf","L. 28 giugno 2024, n. 90 (cybersicurezza)","n:legge:2024-06-28;90","Obblighi per le PA",3,"l90"],
["inf","D.lgs. 4 settembre 2024, n. 138 (NIS 2)","n:decreto.legislativo:2024-09-04;138","Solo l'oggetto",3,"nis2"],
["inf","Reg. (UE) 2024/1689 (intelligenza artificiale)","e:reg/2024/1689","Approccio basato sul rischio",2,"aiact"],
["inf","L. 23 settembre 2025, n. 132 (intelligenza artificiale)","n:legge:2025-09-23;132","Uso dell'IA nella PA",3,"l132"]
];
window.linkNorma = function (l) {
  if (!l) return "";
  if (l.indexOf("n:") === 0) return "https://www.normattiva.it/uri-res/N2Ls?urn:nir:" + (l.indexOf("n:presidente") === 0 ? "" : "stato:") + l.slice(2);
  if (l.indexOf("e:") === 0) return "https://eur-lex.europa.eu/eli/" + l.slice(2) + "/oj/ita";
  return l;
};
window.MATERIE = { cost: "Diritto costituzionale", amm: "Diritto amministrativo e accesso", imm: "Immigrazione e asilo", pen: "Diritto penale (reati contro la PA)", min: "Ordinamento del Ministero dell'interno", ing: "Inglese B1", inf: "Informatica", log: "Logica e comprensione", sit: "Quesiti situazionali" };

// Il Patto non è un testo unico: sono questi 10 atti UE, mostrati insieme.
window.ePatto = function (n) { return /^(Direttiva|Regolamento) \(UE\) 2024\/13(46|47|48|49|50|51|52|56|58|59) /.test(n[1]); };
window.gruppoNorma = function (n) {
  if (window.ePatto(n)) return "Patto su migrazione e asilo (10 atti UE)";
  return n[0] === "imm" ? "Immigrazione e asilo: le altre norme" : window.MATERIE[n[0]];
};
// Sezioni in ordine di peso stimato nella prova; dentro ciascuna, prima la priorità 1.
(function () {
  var sezioni = ["amm", "patto", "imm", "cost", "pen", "min", "inf"];
  var posto = function (n) { return sezioni.indexOf(window.ePatto(n) ? "patto" : n[0]); };
  window.NORME.sort(function (a, b) { return posto(a) - posto(b) || a[4] - b[4]; });
})();
