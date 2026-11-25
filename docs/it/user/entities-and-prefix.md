[en](../../en-gb/user/entities-and-prefix.md) | [de](../../de/user/entities-and-prefix.md) | [nl](../../nl/user/entities-and-prefix.md) | [fr](../../fr/user/entities-and-prefix.md) | [zh](../../zh-hans/user/entities-and-prefix.md) | [es](../../es/user/entities-and-prefix.md) | it | [pl](../../pl/user/entities-and-prefix.md) | [sv](../../sv/user/entities-and-prefix.md)

# Entità e prefisso

La pagina Entità e prefisso spiega che cosa sono le entità di un sistema, come si formano gli ID entità e come aggiungere un prefisso agli ID entità. Gli elenchi completi sono nelle sezioni [Dispositivi ed entità](../../../custom_components/saj_local/docs/features.md#devices-and-entities) ed [ID entità e prefisso](../../../custom_components/saj_local/docs/features.md#entity-ids-and-prefix) dell'elenco delle funzionalità dell'integrazione. Ogni nome di entità, ID, modello e impostazione predefinita è nel [riferimento delle entità](entities/README.md).

## Le entità di un sistema

Ogni lettura, impostazione e comando che SAJ Local conosce per il tuo modello è un'entità del dispositivo del sistema. Ogni entità ha il tipo che gli utenti di Home Assistant si aspettano per la lettura o l'impostazione: un sensore, un sensore binario, un numero, una selezione, un interruttore, un'ora o un pulsante. Un'impostazione appare con il vero tipo di controllo dell'impostazione, quindi un limite è un numero e un'impostazione acceso o spento è un interruttore.

- **Solo un insieme essenziale è abilitato.** Le letture di potenza, tensione, temperatura e stato di carica, i contatori di energia, i principali limiti della batteria e ogni guasto sono abilitati. Tutto il resto viene creato disabilitato.
- **Un'entità disabilitata non viene letta.** Abilitare un'entità aggiunge l'entità alla lettura successiva. Disabilitare un'entità ferma la lettura del registro. Il [polling](polling.md) mostra quanto costa una scelta all'inverter.
- **Un sistema riceve solo le entità adatte.** Un H2 con una sola stringa solare non ha entità della seconda stringa. Le apparecchiature non installate non creano entità, vedi le [apparecchiature opzionali](optional-equipment.md).
- **Impostazioni e diagnostica sono raggruppate.** Le impostazioni sono nella categoria configurazione. Versioni, impostazioni di messa in servizio e impostazioni di rete sono nella categoria diagnostica.
- **Un'opzione sconosciuta appare come sconosciuta.** Il codice dell'opzione è nel [download della diagnostica](troubleshooting.md#download-della-diagnostica), così l'opzione può essere segnalata.

Quando imposti il modello a mano per un inverter non riconosciuto, il sistema riceve ogni entità del modello scelto, con le entità oltre una fase e due stringhe solari disabilitate. Vedi [inizia](getting-started.md#quando-linverter-non-viene-riconosciuto).

### Entità di un HS3 monofase

Un HS3-5K-S2 (tipo di dispositivo `0x1410`) ha una fase e due stringhe solari, quindi il sistema non ha entità L2 né L3. Le altre entità, i nomi e lo storico restano.

Su un sistema esistente, l'aggiornamento rimuove le voci di registro delle entità L2 e L3 quando SAJ Local carica il sistema. La rimozione è una modifica incompatibile.

- Prima dell'aggiornamento, crea un backup di Home Assistant. Il ripristino del backup riporta le voci rimosse.
- Aggiorna le automazioni, gli script e le plance che usano un'entità L2 o L3 del sistema.
- Una rimozione che non riesce viene registrata a livello di debug con l'entità, e il caricamento continua.
- Un sistema con tutte le fasi, come un HS3 con tipo di dispositivo `0x1610`, non perde alcuna entità.

## Segno della potenza

La potenza della batteria e la potenza della rete usano un solo segno su ogni modello, quindi una lettura ha un solo significato su un HS3 e su un H2.

- **La potenza della batteria** è positiva mentre la batteria scarica ed è negativa mentre la batteria carica.
- **La potenza della rete** è positiva mentre il sistema immette ed è negativa mentre il sistema preleva. Il Contatore A segue il segno della rete.
- **Il Contatore B** è positivo mentre produce l'inverter solare che il Contatore B misura.

Sull'HS3, la potenza di rete è il totale del Contatore A, e la potenza per fase di rete, la potenza apparente, la corrente e il fattore di potenza vengono dalla fase corrispondente del Contatore A, perché i registri di rete dell'HS3 contengono valori dell'inverter. Un HS3 senza Contatore A non ha queste entità. La potenza del carico domestico è la somma delle tre potenze di fase di uscita in rete.

Gli obiettivi del [controllo della potenza](power-control.md) seguono i segni delle letture.

## Sensori calcolati

Otto sensori sono calcolati dalle letture del sistema stesso. Esistono su ogni modello.

- **Tempo alla batteria piena** e **tempo alla batteria scarica** sono durate in minuti. Ogni valore divide l'energia residua della batteria per la potenza della batteria mediata sugli ultimi 10 minuti, quindi una breve variazione del carico domestico non fa saltare il valore. Il tempo alla batteria piena ha un valore solo finché la potenza media carica la batteria, e il tempo alla batteria scarica solo finché la potenza media scarica la batteria. Il valore è sconosciuto con potenza media pari a zero e quando il risultato supera 48 ore. La media riparte da capo dopo un ricaricamento o un riavvio.
- **Energia immagazzinata nella batteria** ed **energia disponibile nella batteria** sono in kWh. L'energia immagazzinata è lo stato di carica per l'energia della batteria. L'energia disponibile è l'energia sopra il limite di batteria scarica, e mai inferiore a 0.
- **Piena e scarica.** Piena è il limite di carica. Scarica è la riserva per il backup in modalità backup e il limite di scarica con rete collegata nelle altre modalità di applicazione. Senza rete, scarica è il limite di scarica senza rete su un modello che lo ha.
- **Energia della batteria.** L'H2 indica una capacità utilizzabile, e SAJ Local la moltiplica per la tensione della batteria. L'HS3 non indica una capacità utilizzabile, quindi SAJ Local impara la capacità dalla potenza della batteria e dalla variazione dello stato di carica. Su un HS3 i quattro sensori di energia della batteria restano sconosciuti finché lo stato di carica non è cambiato tra due interrogazioni. La capacità appresa diventa più precisa man mano che la batteria si carica e si scarica. SAJ Local conserva la capacità appresa dopo i riavvii.
- **Autosufficienza di oggi** è la quota dell'energia del carico di oggi che non proveniva dalla rete. **Autoconsumo di oggi** è la quota dell'energia solare di oggi che non è stata esportata. **Efficienza di andata e ritorno della batteria** è l'energia totale di scarica della batteria divisa per l'energia totale di carica della batteria. Ogni valore è una percentuale da 0 a 100 ed è sconosciuto quando il divisore è 0.
- **Potenza in eccesso del solare** è la potenza solare meno il carico domestico, in watt. Il valore è negativo quando il carico è maggiore della potenza solare.
- **Valori predefiniti.** I quattro sensori della batteria qui sopra sono abilitati per impostazione predefinita. Gli altri quattro sono creati disabilitati. I sensori di tempo, energia ed efficienza di andata e ritorno esistono solo quando è installata una batteria.
- **Letture.** Abilitare un sensore calcolato legge ogni lettura di cui il sensore ha bisogno, anche quando le entità di quelle letture sono disabilitate. Il [polling](polling.md) conta queste letture nel carico.

## Il prefisso

Ogni ID entità ha la forma `<type>.saj_<key>`, per esempio `sensor.saj_pv_power`. Rinominare il nome visualizzato di un'entità non cambia l'ID.

Un prefisso aggiunge una parola dopo `saj_` in ogni ID entità di un sistema, per esempio `sensor.saj_house_pv_power`. Usa un prefisso quando hai più di un sistema SAJ, così nessun ID entità richiede l'aggiunta di un numero.

- Usa solo lettere minuscole e cifre, fino a 32 caratteri.
- Due sistemi non possono condividere un prefisso, e un solo sistema può non averne.
- Un prefisso che sarebbe in conflitto con il nome di un'entità, come `battery`, viene rifiutato.
- La configurazione viene rifiutata quando un ID entità che il sistema creerebbe è già in uso.

### Aggiungere, cambiare o rimuovere un prefisso

1. Apri Configura, l'ingranaggio sulla riga del sistema nella pagina dell'integrazione SAJ Local.
2. Cambia il campo Prefisso e scegli Invia.
3. Leggi la conferma, poi scegli di nuovo Invia.

![La finestra Conferma la modifica degli ID entità, con il vecchio e il nuovo schema di ID entità](../../images/it/entities-and-prefix-prefix-change-warning.png)

La conferma mostra il vecchio e il nuovo schema. Automazioni, script, plance, template e impostazioni Energia che usano i vecchi ID entità smettono di funzionare finché non aggiorni i riferimenti.

Dopo la conferma:

- SAJ Local rinomina ogni entità del sistema, abilitata o disabilitata, e Home Assistant sposta la cronologia e le statistiche a lungo termine sui nuovi ID.
- Un'entità che hai rinominato tu viene lasciata com'è.
- Le [schede della plancia](cards/README.md) continuano a funzionare, perché le schede trovano le entità tramite il registro delle entità e non tramite l'ID.

SAJ Local rifiuta la modifica e non rinomina nulla quando un nuovo ID è già in uso, o quando Home Assistant contiene già statistiche a lungo termine con un nuovo ID, per esempio da un sistema che hai eliminato e che aveva il prefisso.

Se una versione successiva aggiunge un'entità e l'ID dell'entità è già in uso, Home Assistant aggiunge un numero all'ID, e un avviso nel log indica il tipo e la chiave dell'entità.

## Non ancora supportato

- La scelta della parte chiave di un ID entità. SAJ Local fissa la chiave, così plance e automazioni funzionano in modo identico su ogni modello.
