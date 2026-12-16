# Identità digitale: usala con la testa e nel modo adeguato

Gruppo: Ivan e Pirola

## Scelte comunicative

- **Target:** ragazzi tra 15 e 18 anni.

- **Messaggio chiave:** l’identità digitale è utile, ma bisogna conoscerne opportunità e rischi.

- **Tono e formato:** linguaggio semplice e diretto, stile Matrix, confronto pro/contro di identità digitale ed accesso ai social attraverso SPID e CIE e quiz.

## Sito

HTML + W3.CSS (menu, griglia, pulsanti) + `css/style.css`. Il minigioco in `js/script.js` ha 8 domande, spiega ogni risposta, conta i punti e non raccoglie dati.

## Pipeline

Prima di pubblicare il sito, il workflow esegue quattro controlli in fila. Se uno fallisce, il processo si ferma subito, i passaggi dopo non partono e il sito non viene aggiornato.

Segnaposto: grep controlla i file HTML per vedere se ci sono ancora scritte come TODO o Lorem ipsum. Per provarlo, basta scrivere TODO dentro un paragrafo.

Validazione HTML (html-validate): controlla che il codice HTML sia scritto bene e senza errori. Per provarlo, puoi cancellare un tag di chiusura come </ul>.

Controllo link (Lychee): verifica che i link presenti nelle pagine HTML funzionino davvero. Per provarlo, puoi modificare un link mettendo un indirizzo inesistente.

Peso immagini: find cerca immagini .jpg o .png più pesanti di 500 KB. Per provarlo, basta aggiungere un’immagine da 1 MB.

## Uso dell’IA

# Strumento:
 Claude(Anthropic).
  
# Prompt principale:
 «Fammi un sito web basandoti sul prompt che è contenuto nel primo file allegato, facendo attenzione al file md. Ti ricordo di chiederci per qualunque tuo dubbio su cosa fare».

# Prompt 2:
 «Proponimi altri controlli per la pipeline che pensi sarebbero molto efficenti sul lavoro che stiamo facendo.

# Prompt 3:
 «Ben fatto, al file html però il contenuto che hai aggiunto non è concorde alla lunghezza che avevamo proposto nel file iniziale, riscrivi il contenuto allungandolo in modo da rispecchiare la nostra idea

# Prompt 4:
 «Ok, il gioco però non ci piace molto, è troppo complesso ed inserito nel contesto dell'argomento ha uno stile che va poco d'accordo con il resto del sito e con l'argomento in se che stiamo trattando, rendilo più semplice ed inspira lo stile dal resto della pagina, magari aggiungendo anche la spiegazione della ripsposta in caso sia errata grazie.

# Prompt 5:
 «Perfetto, in conclusione ti chiediamo di proporci una spiegazione completa della pipeline che abbiamo realizzato, nei minimi dettagli, riga per riga, comando per comando, nel modo più chiaro possibile.
