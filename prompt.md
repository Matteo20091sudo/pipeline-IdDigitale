APPUNTI CREAZIONE DEL PROMPT PER IL SITO PIPELINE SULL'IDENTITA DIGITALE 

Prompt – Progetto identità digitale 

Gruppo: Ivan e Pirola 

Siamo Ivan e Pirola, studenti che devono realizzare un progetto di Educazione civica e TPSIT. Basandoti sulla consegna allegata, aiutaci a creare e pubblicare su GitHub Pages un sito che presenti in modo equilibrato i vantaggi e gli svantaggi dell’identità digitale, considerando anche l’ipotesi di usare SPID o CIE per accedere ai social network. 

1. Idea e obiettivo 

Il target scelto è quello dei ragazzi tra i 15 e i 18 anni. Il sito dovrà avere un linguaggio semplice, diretto e moderno. Il messaggio principale è: l’identità digitale è utile, ma bisogna conoscerne opportunità e rischi per utilizzarla consapevolmente. 

Il sito dovrà comprendere: 

1. Che cos'è l'identità digitale? 

L'identità digitale è l'insieme degli strumenti che permettono a una persona di dimostrare la propria identità online e accedere a diversi servizi digitali. 

In Italia esistono principalmente due strumenti: 

SPID (Sistema Pubblico di Identità Digitale): permette di accedere ai servizi online attraverso credenziali personali rilasciate da gestori autorizzati. 

CIE (Carta d'Identità Elettronica): è il documento d'identità dotato di microchip che permette anche di identificarsi e accedere ai servizi online. 

Entrambi permettono di utilizzare numerosi servizi della Pubblica Amministrazione senza doversi recare fisicamente negli uffici. 

2. Vantaggi e svantaggi 

L'identità digitale offre numerose opportunità, ma presenta anche alcuni rischi. 

Vantaggi: 

Comodità: permette di accedere ai servizi da casa. 

Velocità: riduce i tempi delle procedure. 

Sicurezza: utilizza sistemi di autenticazione per proteggere gli accessi. 

Semplificazione: consente di utilizzare un'unica identità per diversi servizi. 

Svantaggi: 

Privacy: aumenta l'importanza della protezione dei dati personali. 

Sicurezza: furti di credenziali e truffe possono compromettere gli account. 

Esclusione digitale: non tutti hanno le competenze o gli strumenti necessari. 

Dipendenza dalla tecnologia: problemi tecnici possono impedire l'accesso ai servizi. 

3. Identità digitale per accedere ai social: perché siamo contrari 

Una possibile applicazione dell'identità digitale sarebbe renderla obbligatoria per accedere ai social network. L'obiettivo sarebbe ridurre account falsi, truffe e cyberbullismo. 

Tuttavia, siamo contrari a questa proposta per diversi motivi. 

Perdita della privacy: collegare l'identità reale ai profili social potrebbe esporre maggiormente le informazioni personali degli utenti. 

Limitazione della libertà: Internet dovrebbe permettere anche di utilizzare pseudonimi e condividere opinioni senza dover necessariamente rivelare la propria identità. 

Il cyberbullismo non scomparirebbe: identificare gli utenti non significa impedire loro di insultare, minacciare o molestare altre persone. Per risolvere questi problemi servono soprattutto educazione digitale, controlli e moderazione efficace. 

Rischio di esclusione: chi non possiede SPID o CIE, oppure ha difficoltà a utilizzarli, potrebbe incontrare ostacoli nell'accesso ai social. 

La nostra posizione: non siamo contrari all'identità digitale, ma al suo utilizzo obbligatorio per accedere ai social. Crediamo che sia possibile rendere Internet più sicuro senza sacrificare la privacy e la libertà degli utenti. Esistono alternative, come sistemi di segnalazione più efficaci, moderazione e maggiore educazione digitale. 

4. Conclusione 

L'identità digitale rappresenta un'importante innovazione che semplifica molte attività quotidiane, ma deve essere utilizzata con responsabilità. 

La sicurezza online è fondamentale, ma non deve diventare una giustificazione per limitare la libertà individuale e la privacy. 

La tecnologia deve essere al servizio delle persone, non diventare uno strumento che limita i loro diritti. 

Per questo sosteniamo l'utilizzo di SPID e CIE per i servizi che ne hanno bisogno, ma siamo contrari a renderli obbligatori per accedere ai social network. 

5. Fonti attendibili 

AgID – SPID. 

Ministero dell'Interno – CIE. 

Garante per la protezione dei dati personali. 

Regolamento europeo GDPR. 

Nota: l'obbligo di utilizzare SPID o CIE per accedere ai social è qui considerato come uno scenario ipotetico, non come una regola generale già in vigore. 

 

2. Minigioco 

Inserisci nel sito un minigioco semplice e divertente, coerente con il tema dell’identità digitale e con le informazioni presentate nelle varie sezioni. Come idea, realizza una breve sfida a domande o scenari: il visitatore deve scegliere la risposta corretta su sicurezza, privacy, SPID, CIE e uso dell’identità digitale sui social. Dopo ogni scelta mostra un feedback con una breve spiegazione e aggiorna il punteggio. Alla fine mostra il risultato e un messaggio che inviti a consultare le sezioni del sito per approfondire. Il minigioco deve essere utilizzabile anche da smartphone e non deve richiedere registrazioni o raccogliere dati personali. 

3. Grafica e codice 

Crea un sito moderno, ordinato e facile da navigare utilizzando HTML e il framework CSS W3.CSS (https://www.w3schools.com/w3css/). Usa le classi e i componenti di W3.CSS per impostare layout, colori, pulsanti, menu e contenitori, personalizzandoli con un eventuale foglio CSS aggiuntivo. Per il minigioco puoi utilizzare JavaScript, mantenendolo semplice e ben commentato. 

Segui un approccio mobile-first e rendi il sito responsive per smartphone, tablet e computer. 

Utilizza HTML semantico, una navigazione chiara, colori coerenti, testi leggibili e immagini ottimizzate. 

Organizza il codice in file e cartelle con nomi chiari. 

Mantieni HTML, CSS e JavaScript semplici, ordinati e spiegabili da studenti delle superiori. 

Controlla che il sito funzioni correttamente su schermi di dimensioni diverse. 

4. Pipeline e pubblicazione 

Il sito deve essere pubblicato su GitHub Pages tramite GitHub Actions. Prima del deploy aggiungi quattro controlli: tutti devono essere superati affinché la pubblicazione possa continuare. 

Validazione HTML – html-validate: verifica che il codice HTML sia corretto e segnala eventuali errori. 

Controllo dei link – Lychee: controlla che i collegamenti presenti nel sito non siano interrotti. 

Controllo dei segnaposto: blocca la pipeline se nei file HTML trova testi rimasti per errore, come TODO o Lorem ipsum. 

Controllo del peso delle immagini: blocca la pipeline se un’immagine supera i 500 KB. 

Configura il workflow in modo che tutti e quattro i controlli vengano eseguiti prima degli step di pubblicazione. Se anche uno solo fallisce, il deploy deve essere interrotto e il sito non deve essere pubblicato. Spiegaci come funziona ogni controllo e come possiamo provarne il fallimento e poi verificare che, dopo la correzione, la pubblicazione riparta. 

5. Come devi procedere 

Parti dalla consegna scolastica allegata e rispettane tutti i requisiti. 

Presentaci prima una proposta di struttura del sito, grafica e minigioco. 

Se vuoi cambiare l’idea o una scelta importante, chiedici prima il permesso e spiegaci il motivo. 

Procedi per fasi, fornendo i file completi e indicando dove inserirli. 

Spiega il codice, W3.CSS e la pipeline in modo semplice: dobbiamo poterli comprendere e presentare al professore. 

Non inventare informazioni su SPID, CIE o norme: verifica i contenuti e indica le fonti attendibili. 

6. Risultato finale 

Il risultato dovrà essere un sito funzionante, responsive e realizzato con W3.CSS, con contenuti corretti e bilanciati, un minigioco a tema, fonti attendibili, deploy automatico su GitHub Pages e README. Nel README indica il target, il messaggio chiave, le scelte comunicative, l’utilizzo di W3.CSS, il funzionamento del minigioco, i quattro controlli della pipeline e gli strumenti di IA utilizzati con i prompt principali. 

Importante: non realizzare tutto senza coinvolgerci. Aiutaci a sviluppare il progetto e a capire ogni scelta, così da poter spiegare il lavoro svolto. 

 