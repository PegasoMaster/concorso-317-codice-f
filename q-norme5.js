// Quesiti per singola norma: accesso, penale, Ministero, informatica. q(norma, domanda, esatta, errata, errata, spiegazione)
(function () {
  function su(materia) {
    return function (n, d, a, b, c, e) { window.QUIZ[materia].push([d, a, b, c, e, n]); };
  }
  var q = su("amm");

  q("dm2022", "Il D.M. 16 marzo 2022 individua i documenti sottratti all'accesso in attuazione dell'art.:", "24 della L. 241/1990", "22 della L. 241/1990", "5 del D.lgs. 33/2013", "Art. 24, c. 2, sui casi di esclusione.");
  q("dm2022", "Il D.M. 16 marzo 2022 riguarda i documenti del Ministero formati o nella disponibilità:", "degli uffici centrali e periferici", "dei soli uffici centrali del Viminale", "delle sole Prefetture provinciali", "Art. 1.");
  q("dm2022", "Per il D.M. 16 marzo 2022, le note, gli appunti e le bozze preliminari degli uffici sono:", "sottratti all'accesso", "sempre accessibili", "segreti per 50 anni", "Art. 4: atti di studio e preparazione.");
  q("dm2022", "I pareri legali su controversie sono esclusi dall'accesso (D.M. 2022), salvo che:", "siano presupposto richiamato in un provvedimento", "provengano dall'Avvocatura generale dello Stato", "riguardino una controversia non ancora conclusa", "Art. 4, c. 1, lett. b.");
  q("dm2022", "I documenti sui rapporti tra il Ministero e le istituzioni UE sono esclusi per motivi di:", "sicurezza, difesa e relazioni internazionali", "riservatezza di terzi, persone e imprese", "formazione di atti normativi e generali", "Art. 2 del D.M. 16 marzo 2022.");
  q("dm2022", "I documenti istruttori sul rilascio della documentazione antimafia sono esclusi per motivi di:", "ordine pubblico e prevenzione della criminalità", "relazioni internazionali e difesa nazionale", "riservatezza del personale dell'amministrazione", "Art. 3, c. 1, lett. c, D.M. 2022.");
  q("dm2022", "I documenti delle commissioni di concorso del personale sono esclusi dall'accesso fino:", "al provvedimento conclusivo del procedimento", "alla data della prima prova scritta d'esame", "a dieci anni dalla pubblicazione del bando", "Art. 6, c. 1, lett. d, D.M. 2022.");
  q("dm2022", "Per le relazioni sulle zone di confine e le minoranze linguistiche la segretazione dura:", "10 anni", "50 anni", "70 anni", "Art. 7, c. 1, lett. b.");
  q("dm2022", "Per gli atti d'archivio riservati su situazioni private o processi penali la segretazione dura:", "70 anni", "40 anni", "10 anni", "Art. 7, c. 1, lett. c.");
  q("dm2022", "Per gli atti d'archivio riservati sulla politica estera o interna la segretazione dura:", "50 anni", "25 anni", "80 anni", "Art. 7, c. 1, lett. a.");
  q("dm2022", "La congruità delle categorie escluse dal D.M. 2022 è verificata, dopo i primi due anni, almeno ogni:", "tre anni", "cinque anni", "dieci anni", "Art. 8.");

  q = su("pen");

  q("l114", "La L. 114/2024, oltre ad abrogare l'abuso d'ufficio, ha riscritto il reato di:", "traffico di influenze illecite", "istigazione alla corruzione", "rifiuto di atti d'ufficio", "Nuovo art. 346-bis c.p.");
  q("l114", "Il traffico di influenze illecite (art. 346-bis c.p.) è punito con la reclusione:", "da 1 anno e 6 mesi a 4 anni e 6 mesi", "da 2 anni e 6 mesi a 6 anni e 6 mesi", "da 1 anno e 3 mesi a 5 anni e 9 mesi", "Testo introdotto dalla L. 114/2024.");
  q("l114", "Nel nuovo art. 346-bis, la mediazione illecita mira a far compiere al pubblico agente:", "un atto contrario ai doveri che costituisce reato", "un qualsiasi atto discrezionale del suo ufficio", "un atto dovuto con un ritardo non rilevante", "Serve anche un possibile vantaggio indebito.");

  q("dl92", "L'indebita destinazione (art. 314-bis) richiede la violazione di:", "norme di legge senza margini di discrezionalità", "regolamenti interni dell'amministrazione di appartenenza", "circolari o direttive del superiore gerarchico", "Legge o atti aventi forza di legge.");
  q("dl92", "La pena base per l'indebita destinazione di denaro o cose mobili è la reclusione:", "da sei mesi a tre anni", "da uno a sei anni", "da quattro a dieci anni", "Art. 314-bis c.p.");
  q("dl92", "La pena del 314-bis sale fino a quattro anni se sono lesi interessi UE per oltre:", "100.000 euro", "10.000 euro", "500.000 euro", "Aggravamento previsto dall'art. 9 D.L. 92/2024.");
  q("dl92", "Per il 314-bis il pubblico agente deve avere, per ragione del suo ufficio:", "il possesso o la disponibilità della cosa", "la sola vigilanza sul bene di altri", "un interesse personale nel procedimento", "Come nel peculato.");

  q("l69", "La L. 27 maggio 2015, n. 69, sui delitti contro la PA, ha soprattutto:", "inasprito le pene", "abrogato l'abuso d'ufficio", "depenalizzato il peculato", "Ha anche modificato la concussione.");
  q("l69", "Con la L. 69/2015 la concussione (art. 317 c.p.) può essere commessa anche:", "dall'incaricato di un pubblico servizio", "dal privato che riceve l'utilità", "dall'esercente un servizio di necessità", "Prima riguardava il solo pubblico ufficiale.");
  q("l69", "La L. 69/2015 ha inserito nell'art. 323-bis c.p., per chi collabora:", "un'attenuante speciale", "un'aggravante speciale", "una causa di non punibilità", "Pena diminuita da un terzo a due terzi.");

  q("l3-19", "La L. 9 gennaio 2019, n. 3 è comunemente nota come legge:", "spazzacorrotti", "Severino", "Cartabia", "La legge Severino è la L. 190/2012.");
  q("l3-19", "La L. 3/2019 ha introdotto nel codice penale, all'art. 323-ter:", "una causa di non punibilità per chi si autodenuncia", "una nuova aggravante per la concussione ambientale", "un nuovo delitto di corruzione tra soggetti privati", "Serve la denuncia volontaria.");
  q("l3-19", "Per la non punibilità dell'art. 323-ter la denuncia deve arrivare, al più tardi, entro:", "quattro mesi dalla commissione del fatto", "un anno dall'iscrizione nel registro", "trenta giorni dall'avviso di garanzia", "E prima di sapere delle indagini.");
  q("l3-19", "Per la L. 3/2019, nei casi più gravi di corruzione l'interdizione dai pubblici uffici è:", "perpetua", "di cinque anni", "di tre anni", "Art. 317-bis: se la reclusione supera due anni, salvo attenuanti.");
  q("l3-19", "La L. 3/2019 ha portato la pena della corruzione per l'esercizio della funzione (art. 318) a:", "reclusione da tre a otto anni", "reclusione da uno a sei anni", "reclusione da sei a dieci anni", "Prima era da uno a sei anni.");

  q("dlgs75", "Il D.lgs. 75/2020 attua la direttiva UE contro le frodi che ledono:", "gli interessi finanziari dell'Unione", "la concorrenza nel mercato interno", "i dati personali dei cittadini europei", "È la direttiva (UE) 2017/1371.");
  q("dlgs75", "Il D.lgs. 75/2020 aggrava alcuni reati contro gli interessi UE se danno o profitto superano:", "100.000 euro", "50.000 euro", "1.000.000 di euro", "Vale, per esempio, per l'art. 316-ter.");
  q("dlgs75", "Tra i reati aggravati dal D.lgs. 75/2020 quando ledono gli interessi UE c'è:", "il peculato mediante profitto dell'errore altrui", "il rifiuto e l'omissione di atti d'ufficio", "la violazione di sigilli da parte del custode", "Art. 316 c.p.");
  q("dlgs75", "Il D.lgs. 75/2020 modifica anche la responsabilità amministrativa degli enti, disciplinata dal:", "D.lgs. 231/2001", "D.lgs. 165/2001", "D.lgs. 39/2013", "Estende i reati presupposto.");

  q("dir1021", "La direttiva (UE) 2026/1021 è dedicata alla:", "lotta contro la corruzione", "tutela di chi segnala illeciti", "confisca dei beni di reato", "Direttiva del 29 aprile 2026.");
  q("dir1021", "La direttiva (UE) 2026/1021 va recepita, in via generale, entro il:", "1° giugno 2028", "1° giugno 2027", "31 dicembre 2030", "Alcuni obblighi entro il 1° giugno 2029.");
  q("dir1021", "La direttiva 2026/1021 sostituisce la decisione quadro 2003/568/GAI e:", "la convenzione sulla corruzione dei funzionari UE", "la convenzione di applicazione dell'accordo di Schengen", "la convenzione europea dei diritti dell'uomo", "Modifica anche la direttiva (UE) 2017/1371.");
  q("dir1021", "Per la corruzione pubblica con violazione dei doveri la direttiva 2026/1021 chiede un massimo di almeno:", "cinque anni di reclusione", "tre anni di reclusione", "otto anni di reclusione", "Art. 12.");
  q("dir1021", "Tra i reati che la direttiva (UE) 2026/1021 impone di prevedere c'è:", "l'arricchimento mediante reato di corruzione", "l'omessa presentazione della dichiarazione dei redditi", "il finanziamento illecito dei partiti politici", "Art. 9.");
  q("dir1021", "La direttiva 2026/1021 richiede a ogni Stato membro di adottare e pubblicare:", "una strategia nazionale anticorruzione", "una banca dati pubblica degli indagati", "una procura speciale per i funzionari", "Art. 21.");

  q = su("min");

  q("dlgs300", "Per l'art. 14 del D.lgs. 300/1999, NON spetta al Ministero dell'interno:", "la gestione del sistema penitenziario", "la tutela dell'ordine e sicurezza pubblica", "la tutela della cittadinanza e dell'asilo", "Le carceri dipendono dalla Giustizia.");
  q("dlgs300", "Per l'art. 15 del D.lgs. 300/1999, i dipartimenti del Ministero dell'interno sono al massimo:", "cinque", "quattro", "sette", "Art. 15, c. 1.");
  q("dlgs300", "L'organizzazione periferica del Ministero dell'interno comprende:", "Prefetture-UTG, Questure e strutture dei Vigili del fuoco", "Prefetture-UTG, Tribunali e Comandi dei Carabinieri", "Regioni, Province, Comuni e Città metropolitane", "Art. 15, c. 2, D.lgs. 300/1999.");
  q("dlgs300", "La conferenza provinciale permanente che coadiuva il Prefetto è presieduta:", "dal Prefetto stesso", "dal Presidente della Provincia", "dal Sindaco del capoluogo", "Art. 11 D.lgs. 300/1999.");

  q("dpcm130", "Il D.P.C.M. 22 maggio 2026, n. 130 modifica il regolamento contenuto nel:", "D.P.C.M. 11 giugno 2019, n. 78", "D.P.R. 3 aprile 2006, n. 180", "D.lgs. 30 luglio 1999, n. 300", "Organizzazione degli uffici centrali.");
  q("dpcm130", "Il D.P.C.M. 130/2026 istituisce, tra i Vigili del fuoco, la Direzione centrale per:", "l'innovazione tecnologica e le telecomunicazioni", "l'immigrazione e la polizia delle frontiere", "le risorse finanziarie e i servizi elettorali", "Nuova lettera f-bis.");
  q("dpcm130", "Il D.P.C.M. 130/2026 affida al Dipartimento della pubblica sicurezza coordinamento e presidenza del:", "Comitato di analisi strategica antiterrorismo", "Comitato interministeriale per la cybersicurezza", "Comitato parlamentare per la sicurezza della Repubblica", "È il C.A.S.A.");
  q("dpcm130", "I decreti ministeriali di attuazione del D.P.C.M. 130/2026 vanno adottati entro:", "sei mesi", "trenta giorni", "due anni", "Art. 5.");

  q("tulps", "Il testo unico delle leggi di pubblica sicurezza (TULPS) è approvato con:", "R.D. 18 giugno 1931, n. 773", "R.D. 19 ottobre 1930, n. 1398", "L. 1° aprile 1981, n. 121", "Il R.D. 1398/1930 è il codice penale.");
  q("tulps", "Per l'art. 1 del TULPS, l'autorità di pubblica sicurezza veglia anzitutto:", "al mantenimento dell'ordine pubblico", "alla riscossione dei tributi locali", "alla tenuta dei registri di stato civile", "Anche sicurezza dei cittadini e proprietà.");
  q("tulps", "I promotori di una riunione in luogo pubblico devono avvisare il Questore almeno:", "tre giorni prima", "24 ore prima", "dieci giorni prima", "Art. 18 TULPS.");
  q("tulps", "Per l'art. 4 TULPS, possono essere sottoposte a rilievi segnaletici:", "le persone pericolose, sospette o non identificabili", "le persone che chiedono una licenza di commercio", "tutte le persone presenti a una riunione pubblica", "Art. 4 TULPS.");
  q("tulps", "Le autorizzazioni di polizia vanno negate a chi, senza riabilitazione, ha una condanna per delitto non colposo:", "superiore a tre anni", "superiore a sei mesi", "superiore a dieci anni", "Art. 11 TULPS.");
  q("tulps", "In caso di urgenza o grave necessità pubblica, l'art. 2 TULPS consente al Prefetto di:", "adottare i provvedimenti indispensabili", "sciogliere il consiglio regionale in carica", "sospendere le leggi penali nel territorio", "Potere di ordinanza, nei limiti costituzionali.");

  q("dpr180", "Per il D.P.R. 180/2006, la Prefettura-UTG è organo periferico del:", "Ministero dell'interno", "Ministero della giustizia", "Ministero della difesa", "Con rappresentanza generale del Governo.");
  q("dpr180", "Il coordinamento del Prefetto sugli uffici periferici dello Stato si ispira al principio di:", "leale collaborazione", "gerarchia assoluta", "separazione dei poteri", "Art. 1 D.P.R. 180/2006.");
  q("dpr180", "Le convenzioni Stato-Regione per servizi comuni sono promosse dal Prefetto:", "del capoluogo di regione", "della provincia più popolosa", "con la maggiore anzianità", "Art. 3 D.P.R. 180/2006.");

  q("dlgs139-00", "Il D.lgs. 139/2000 disciplina il rapporto di impiego:", "della carriera prefettizia", "dei Vigili del fuoco", "della carriera diplomatica", "Solo l'oggetto è richiesto.");
  q("dlgs139-00", "Le qualifiche della carriera prefettizia secondo il D.lgs. 139/2000 sono:", "prefetto, viceprefetto, viceprefetto aggiunto", "prefetto, questore, vicequestore aggiunto", "dirigente generale, dirigente, funzionario", "Art. 2.");
  q("dlgs139-00", "Alla carriera prefettizia si accede, secondo il D.lgs. 139/2000:", "con concorso pubblico", "per nomina politica", "per anzianità di servizio", "Art. 4.");
  q("dlgs139-00", "Per il D.lgs. 139/2000, la carriera prefettizia è:", "unitaria", "divisa in due ruoli", "di tipo elettivo", "Art. 1.");

  q("tuel", "Il Sindaco rimosso per atti contrari alla Costituzione (art. 142 TUEL) lo è con decreto:", "del Ministro dell'interno", "del Presidente della Regione", "del Tribunale amministrativo", "Art. 142 D.lgs. 267/2000.");
  q("tuel", "Per lo scioglimento ex art. 143 TUEL, gli elementi sul condizionamento mafioso devono essere:", "concreti, univoci e rilevanti", "accertati con sentenza definitiva", "gravi, ripetuti e notori", "Non serve una condanna.");

  q("dlgs159", "Per il D.lgs. 159/2011, la comunicazione antimafia ha validità di:", "sei mesi", "dodici mesi", "tre mesi", "Art. 86.");
  q("dlgs159", "Per il D.lgs. 159/2011, l'informazione antimafia ha validità di:", "dodici mesi", "sei mesi", "ventiquattro mesi", "Art. 86.");
  q("dlgs159", "Secondo il D.lgs. 159/2011, la documentazione antimafia è costituita da:", "comunicazione e informazione antimafia", "certificato penale e casellario giudiziale", "visura camerale e regolarità contributiva", "Art. 84.");
  q("dlgs159", "L'informazione antimafia è richiesta, tra l'altro, per concessioni di valore superiore a:", "150.000 euro", "40.000 euro", "1.000.000 di euro", "Art. 91.");

  q("dlgs139-06", "Il D.lgs. 139/2006 riguarda funzioni e compiti:", "del Corpo nazionale dei vigili del fuoco", "della Polizia locale dei Comuni italiani", "del Dipartimento della protezione civile", "Solo l'oggetto è richiesto.");
  q("dlgs139-06", "Il Corpo nazionale dei vigili del fuoco è una struttura dello Stato a ordinamento:", "civile", "militare", "regionale", "Art. 1.");
  q("dlgs139-06", "Per il D.lgs. 139/2006, la prevenzione incendi è di competenza esclusiva:", "del Ministero dell'interno", "delle singole Regioni", "dei Comuni capoluogo", "Art. 14.");
  q("dlgs139-06", "Il Corpo nazionale dei vigili del fuoco è inserito:", "nel Ministero dell'interno", "nel Ministero della difesa", "nella Presidenza del Consiglio", "Art. 1.");

  q("dlgs1-18", "Il D.lgs. 1/2018 definisce il Servizio nazionale della protezione civile:", "di pubblica utilità", "di natura privata", "a base solo volontaria", "Art. 1.");
  q("dlgs1-18", "Per l'art. 7 del D.lgs. 1/2018, le emergenze di rilievo nazionale sono quelle di:", "tipo c", "tipo a", "tipo b", "Richiedono mezzi e poteri straordinari.");
  q("dlgs1-18", "Lo stato di emergenza di rilievo nazionale è deliberato:", "dal Consiglio dei ministri", "dal Presidente della Repubblica", "dal Capo della protezione civile", "Art. 24, su proposta del Presidente del Consiglio.");
  q("dlgs1-18", "La durata dello stato di emergenza di rilievo nazionale non può superare:", "12 mesi, prorogabili per non più di altri 12", "6 mesi, prorogabili per non più di due volte", "24 mesi, senza alcuna possibilità di proroga", "Art. 24, c. 3.");
  q("dlgs1-18", "Nel Comune, l'autorità territoriale di protezione civile è:", "il Sindaco", "il Prefetto", "il Questore", "Art. 6.");

  q("ccnl", "Il CCNL Funzioni centrali firmato nel 2026 copre il periodo:", "1° gennaio 2025 - 31 dicembre 2027", "1° gennaio 2026 - 31 dicembre 2028", "1° luglio 2025 - 30 giugno 2028", "Art. 2, parte giuridica ed economica.");
  q("ccnl", "Per il CCNL, con orario su cinque giorni le ferie annue sono di:", "28 giorni lavorativi", "32 giorni lavorativi", "36 giorni lavorativi", "Su sei giorni sono 32.");
  q("ccnl", "Secondo il CCNL Funzioni centrali, le ferie:", "sono irrinunciabili e non monetizzabili", "sono sempre pagate a richiesta del dipendente", "si possono fruire a ore senza autorizzazione", "Art. 21.");
  q("ccnl", "Chi lo chiede ha diritto a due settimane continuative di ferie nel periodo:", "1° giugno - 30 settembre", "1° luglio - 31 agosto", "15 giugno - 15 settembre", "Art. 21, c. 8.");
  q("ccnl", "La pausa di almeno 30 minuti spetta se la prestazione giornaliera supera:", "le sei ore", "le cinque ore", "le otto ore", "Art. 19: non per chi è in turno.");
  q("ccnl", "L'adesione al lavoro agile, secondo il CCNL 2025-2027, è:", "consensuale e volontaria", "obbligatoria per tutti", "riservata agli assunti a tempo indeterminato", "Art. 33: vale anche per il tempo determinato.");
  q("ccnl", "Per il CCNL, sono esclusi dal lavoro agile:", "i lavori in turno e con strumenti non remotizzabili", "i lavoratori assunti con contratto a tempo determinato", "i lavoratori con rapporto di lavoro a tempo parziale", "Art. 33, c. 2.");
  q("ccnl", "Per il CCNL, l'intelligenza artificiale non può produrre sul rapporto di lavoro decisioni:", "solo automatizzate, senza intervento umano", "comunicate al dipendente in formato digitale", "assistite da strumenti statistici di qualsiasi tipo", "Art. 14.");

  q = su("inf");

  q("eidas", "Per il regolamento eIDAS, ha effetti equivalenti alla firma autografa la firma elettronica:", "qualificata", "avanzata", "semplice", "Art. 25, par. 2.");
  q("eidas", "Per eIDAS, a una firma elettronica non qualificata gli effetti giuridici:", "non possono essere negati solo perché elettronica", "sono esclusi in ogni procedimento giudiziale", "sono identici a quelli della firma autografa", "Art. 25, par. 1.");
  q("eidas", "La firma elettronica qualificata è una firma avanzata creata con:", "dispositivo e certificato qualificati", "la posta certificata del firmatario", "l'autentica di un pubblico ufficiale", "Art. 3 del regolamento.");
  q("eidas", "Per eIDAS, il sigillo elettronico qualificato fa presumere:", "integrità dei dati e correttezza dell'origine", "veridicità del contenuto del documento firmato", "consenso del destinatario alla ricezione", "Art. 35.");
  q("eidas", "La validazione temporale elettronica qualificata fa presumere:", "accuratezza di data e ora e integrità dei dati", "identità certa del destinatario del documento", "paternità del documento e del suo contenuto", "Art. 41.");

  q("r1183", "Il Reg. (UE) 2024/1183 modifica eIDAS istituendo il quadro europeo per:", "un'identità digitale", "la cybersicurezza delle reti", "l'intelligenza artificiale", "Portafoglio europeo di identità digitale.");
  q("r1183", "Ogni Stato membro fornisce almeno un portafoglio di identità digitale entro:", "24 mesi dagli atti di esecuzione", "12 mesi dalla pubblicazione del regolamento", "48 mesi dalla notifica alla Commissione", "Art. 5 bis.");
  q("r1183", "Il codice sorgente dell'applicazione del portafoglio europeo di identità digitale è, di regola:", "coperto da licenza open source", "segretato per motivi di sicurezza", "di proprietà di un solo fornitore", "Art. 5 bis, par. 3.");
  q("r1183", "Il portafoglio europeo di identità digitale può essere fornito:", "da uno Stato, su suo incarico o con suo riconoscimento", "soltanto dalla Commissione europea tramite i suoi uffici", "soltanto da banche e operatori telefonici autorizzati", "Art. 5 bis, par. 2.");

  q("l90", "La L. 28 giugno 2024, n. 90 riguarda:", "cybersicurezza e reati informatici", "identità digitale e firma elettronica", "intelligenza artificiale nella PA", "Obblighi anche per le amministrazioni.");
  q("l90", "Per la L. 90/2024, l'incidente informatico va segnalato entro:", "24 ore da quando se ne ha conoscenza", "72 ore dalla chiusura dell'incidente", "30 giorni dal verificarsi dell'evento", "Art. 1, c. 2.");
  q("l90", "La notifica completa dell'incidente, per la L. 90/2024, va effettuata entro:", "72 ore", "24 ore", "7 giorni", "Art. 1, c. 2.");
  q("l90", "Segnalazione e notifica degli incidenti (L. 90/2024) passano dal sito:", "dell'Agenzia per la cybersicurezza nazionale", "del Garante per la protezione dei dati", "della Polizia postale e delle comunicazioni", "Art. 1, c. 2.");
  q("l90", "Tra gli obbligati alla notifica della L. 90/2024 ci sono i Comuni con più di:", "100.000 abitanti", "15.000 abitanti", "500.000 abitanti", "Oltre a tutti i capoluoghi di regione.");
  q("l90", "Il referente per la cybersicurezza previsto dalla L. 90/2024 è anche:", "punto di contatto unico con l'Agenzia", "responsabile della protezione dei dati", "responsabile anticorruzione dell'ente", "Art. 8, c. 2.");

  q("nis2", "Il D.lgs. 4 settembre 2024, n. 138 recepisce:", "la direttiva NIS 2", "il regolamento GDPR", "la direttiva whistleblowing", "Livello elevato di cibersicurezza.");
  q("nis2", "L'Autorità nazionale competente NIS, per il D.lgs. 138/2024, è:", "l'Agenzia per la cybersicurezza nazionale", "l'Agenzia per l'Italia digitale (AgID)", "il Garante per la protezione dei dati", "Art. 10.");
  q("nis2", "Il D.lgs. 138/2024 distingue i soggetti obbligati in:", "essenziali e importanti", "pubblici e privati", "grandi e piccoli", "Art. 6.");
  q("nis2", "La pre-notifica di un incidente significativo va inviata al CSIRT Italia entro:", "24 ore", "72 ore", "un mese", "Art. 25, c. 5.");
  q("nis2", "La relazione finale sull'incidente (D.lgs. 138/2024) si trasmette entro:", "un mese dalla notifica", "24 ore dall'evento", "un anno dalla chiusura", "Art. 25, c. 5, lett. d.");

  q("aiact", "L'AI Act (Reg. UE 2024/1689) vieta, tra le altre pratiche:", "il punteggio sociale delle persone", "i filtri antispam della posta", "la traduzione automatica dei testi", "Art. 5.");
  q("aiact", "Per l'AI Act, dedurre le emozioni nei luoghi di lavoro e di istruzione è:", "vietato, salvo motivi medici o di sicurezza", "sempre libero, con informativa agli interessati", "consentito con il solo assenso del datore", "Art. 5.");
  q("aiact", "La sanzione massima per le pratiche di IA vietate è:", "35 milioni di euro o il 7% del fatturato", "10 milioni di euro o il 2% del fatturato", "20 milioni di euro o il 4% del fatturato", "Art. 99. Il 4% è il tetto del GDPR.");
  q("aiact", "L'art. 50 dell'AI Act richiede che le persone siano informate quando:", "interagiscono con un sistema di IA", "usano un computer dell'ufficio", "inviano una e-mail certificata", "Obbligo di trasparenza.");
  q("aiact", "Il Reg. (UE) 2024/1689 sull'intelligenza artificiale è:", "direttamente applicabile negli Stati", "da recepire con legge nazionale", "una raccomandazione non vincolante", "È un regolamento.");

  q("l132", "La L. 23 settembre 2025, n. 132 reca disposizioni in materia di:", "intelligenza artificiale", "cybersicurezza nazionale", "identità digitale", "Si applica in conformità all'AI Act.");
  q("l132", "Per la L. 132/2025, nella PA l'uso dell'IA ha funzione:", "strumentale e di supporto all'attività provvedimentale", "sostitutiva dell'attività del responsabile del procedimento", "decisoria nei procedimenti di tipo seriale", "Art. 14.");
  q("l132", "Per la L. 132/2025, del provvedimento adottato con l'uso dell'IA resta responsabile:", "la persona che decide", "il fornitore del software", "il gestore dell'algoritmo", "Art. 14, c. 2.");
  q("l132", "La L. 132/2025 designa come Autorità nazionali per l'intelligenza artificiale:", "AgID e ACN", "AGCOM e Garante privacy", "ANAC e Consiglio di Stato", "Art. 20.");
  q("l132", "Per la L. 132/2025, l'accesso all'IA di chi ha meno di 14 anni richiede:", "il consenso dei genitori", "l'autorizzazione del Garante", "la registrazione con SPID", "Art. 4.");
  q("l132", "L'illecita diffusione di contenuti generati o alterati con IA (art. 612-quater c.p.) è punita:", "con la reclusione da uno a cinque anni", "con una sola sanzione amministrativa", "con la reclusione da sei a dodici anni", "Introdotto dalla L. 132/2025.");

  q = su("imm");

  q("dpr21", "Il D.P.R. 12 gennaio 2015, n. 21 disciplina le procedure per:", "riconoscimento e revoca della protezione internazionale", "ingresso e soggiorno per motivi di lavoro stagionale", "acquisto e perdita della cittadinanza italiana", "È il regolamento previsto dall'art. 38, c. 1, del D.lgs. 25/2008.");
  q("dpr21", "Per il D.P.R. 21/2015, la Commissione territoriale è validamente costituita con la presenza:", "della maggioranza dei componenti", "di tutti i componenti nominati", "del presidente e di un componente", "Art. 2, c. 3: delibera con il voto favorevole di almeno tre componenti.");
  q("dpr21", "Nella Commissione territoriale, in caso di parità (D.P.R. 21/2015) prevale il voto:", "del presidente", "del componente dell'UNHCR", "del componente più anziano", "Art. 2, c. 3; stessa regola nell'art. 4 del D.lgs. 25/2008.");
  q("dpr21", "Per il D.P.R. 21/2015, la volontà di chiedere protezione internazionale può essere espressa:", "anche oralmente e nella propria lingua", "solo per iscritto e in lingua italiana", "solo con l'assistenza di un avvocato", "Art. 3, c. 1: con l'ausilio di un mediatore linguistico-culturale.");
  q("dpr21", "Se la domanda del genitore è estesa ai figli minori, per il D.P.R. 21/2015 la decisione è assunta:", "in modo individuale per ciascuno di loro", "con una sola motivazione per il genitore", "dal Tribunale per i minorenni competente", "Art. 6, c. 3.");
  q("dpr21", "Per il D.P.R. 21/2015, la decisione della Commissione territoriale deve indicare anche:", "il Tribunale competente e i termini per impugnare", "il centro in cui il richiedente sarà trasferito", "il nome del componente che ha votato contro", "Art. 6, c. 6: anche motivazione, fonti sui Paesi ed effetto sospensivo del ricorso.");
  q("dpr21", "Se in istruttoria risultano i presupposti dello status di rifugiato, per il D.P.R. 21/2015 la Commissione:", "omette il colloquio e decide subito", "rimette gli atti alla Commissione nazionale", "fissa comunque due distinti colloqui", "Art. 7, c. 1.");
  q("dpr21", "La Commissione nazionale per il diritto di asilo opera presso il:", "Dipartimento per le libertà civili e l'immigrazione", "Dipartimento della pubblica sicurezza", "Dipartimento per gli affari interni e territoriali", "D.P.R. 21/2015, art. 13.");
  q("dpr21", "Tra le funzioni della Commissione nazionale (art. 13 D.P.R. 21/2015) rientra:", "esaminare i casi di cessazione e revoca degli status", "decidere i ricorsi contro le Commissioni territoriali", "rilasciare i permessi di soggiorno ai rifugiati", "Cura anche indirizzo, monitoraggio, formazione e documentazione sui Paesi di origine.");
  q("dpr21", "Nella revoca o cessazione, per il D.P.R. 21/2015 la Commissione nazionale decide entro:", "30 giorni dal colloquio o dalla dichiarazione scritta", "90 giorni dalla comunicazione di avvio del procedimento", "6 mesi dalla segnalazione della questura competente", "Art. 14, c. 3.");
  q("dpr21", "Il permesso per asilo che scade durante il procedimento davanti alla Commissione nazionale:", "è rinnovato fino alla decisione", "decade alla data di scadenza", "è convertito in permesso per lavoro", "D.P.R. 21/2015, art. 14, c. 6.");
  q("dpr21", "L'opuscolo informativo per chi chiede protezione internazionale è curato:", "dalla Commissione nazionale per il diritto di asilo", "dalla questura che riceve la domanda di protezione", "dalla prefettura del luogo in cui è accolto", "D.P.R. 21/2015, art. 15.");

  q("dlgs142", "Per l'art. 23 del D.lgs. 142/2015, la revoca delle misure di accoglienza è disposta:", "dal prefetto con decreto motivato", "dal questore con ordine di servizio", "dalla Commissione territoriale", "È il prefetto della provincia in cui ha sede la struttura.");
  q("dlgs142", "È causa di revoca dell'accoglienza (art. 23 D.lgs. 142/2015):", "la disponibilità di mezzi economici sufficienti", "la proposizione di un ricorso contro il diniego", "la richiesta di farsi assistere da un avvocato", "Art. 23, c. 1, lett. d).");
  q("dlgs142", "Chi abbandona il centro di accoglienza senza una preventiva comunicazione motivata rischia:", "la revoca delle misure di accoglienza", "la sola ammonizione del gestore", "il rigetto automatico della domanda", "Art. 23, c. 1, lett. a).");
  q("dlgs142", "Ai fini dell'art. 23 del D.lgs. 142/2015, è causa di revoca presentare una domanda:", "di protezione reiterata", "di ricongiungimento familiare", "di iscrizione anagrafica", "Art. 23, c. 1, lett. c).");
  q("dlgs142", "Per violazioni gravi o ripetute delle regole della struttura, il prefetto può disporre:", "l'esclusione temporanea da attività o servizi", "il rimpatrio immediato del richiedente", "la chiusura dell'esame della domanda", "Art. 23, c. 2: anche sospensione o revoca dei benefici economici accessori.");
  q("dlgs142", "La sospensione dei benefici economici accessori (art. 23 D.lgs. 142/2015) dura:", "da trenta giorni a sei mesi", "da quindici giorni a tre mesi", "da sei mesi a un anno", "Art. 23, c. 2, lett. c).");
  q("dlgs142", "Nell'esclusione temporanea dai servizi, l'art. 23 del D.lgs. 142/2015 fa sempre salva:", "l'accoglienza materiale", "la partecipazione ai corsi", "l'erogazione dei benefici accessori", "Art. 23, c. 2, lett. b).");
  q("dlgs142", "Le misure dell'art. 23 del D.lgs. 142/2015 sono adottate dal prefetto:", "in modo individuale e proporzionato", "in modo collettivo per tutto il centro", "senza alcun obbligo di motivazione", "Art. 23, c. 2-bis: tenendo conto delle esigenze particolari dell'art. 17.");
  q("dlgs142", "I provvedimenti del prefetto sulle condizioni di accoglienza (art. 23) sono comunicati:", "alla Commissione territoriale competente", "al Tribunale per i minorenni del distretto", "al Procuratore della Repubblica competente", "Art. 23, c. 2-bis.");
  q("dlgs142", "Dopo l'abbandono del centro, l'accoglienza è ripristinata solo se l'assenza è dipesa da:", "forza maggiore, caso fortuito o gravi motivi personali", "una scelta comunicata per iscritto dopo il rientro", "una difficoltà di convivenza con gli altri ospiti", "Art. 23, c. 3.");
  q("dlgs142", "Contro il provvedimento di revoca dell'accoglienza è ammesso ricorso:", "al Tribunale amministrativo regionale", "al Tribunale ordinario in composizione monocratica", "al Ministro dell'interno in via gerarchica", "Art. 23, c. 5.");
  q("dlgs142", "Se l'accoglienza è revocata perché il richiedente ha mezzi sufficienti, egli deve:", "rimborsare i costi delle misure indebitamente fruite", "pagare una sanzione pari al doppio dei costi sostenuti", "lasciare il territorio nazionale entro sette giorni", "Art. 23, c. 6.");
})();
