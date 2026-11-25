[en](../../en-gb/user/supported-equipment.md) | [de](../../de/user/supported-equipment.md) | [nl](../../nl/user/supported-equipment.md) | [fr](../../fr/user/supported-equipment.md) | [zh](../../zh-hans/user/supported-equipment.md) | [es](../../es/user/supported-equipment.md) | [it](../../it/user/supported-equipment.md) | [pl](../../pl/user/supported-equipment.md) | sv

# Utrustning som stöds

Sidan Utrustning som stöds listar de SAJ-produkter som SAJ Local stöder, den valfria utrustning som varje modell kan ha och vad som inte stöds ännu. Den fullständiga listan över vad installationen gör finns i avsnittet [Installation och identifiering](../../../custom_components/saj_local/docs/features.md#setup-and-detection) i integrationens funktionslista.

## Modeller som stöds

SAJ Local känner igen en modell från den enhetstyp som växelriktaren rapporterar. Alla andra enhetstyper känns inte igen.

| Modell | Känns igen som | Valfri utrustning som SAJ Local identifierar |
| --- | --- | --- |
| HS3, tre faser | Enhetstyp `0x1610`, tre faser | Batteri, Mätare A, Mätare B, Elbilsladdare, Parallellsystem |
| HS3-5K-S2, en fas, två solcellssträngar | Enhetstyp `0x1410`, en fas | Batteri, Mätare A, Mätare B, Elbilsladdare, Parallellsystem |
| H2, en fas, två solcellssträngar | Enhetstyp `0x005a` | Batteri, Mätare A, Mätare B, Parallellsystem |
| H2, en fas, tre solcellssträngar | Enhetstyp `0x005b` | Batteri, Mätare A, Mätare B, Parallellsystem |

Skillnaderna mellan modellerna som du märker i användningen:

- **Faser:** HS3 med enhetstyp `0x1610` har tre faser. HS3-5K-S2 har en fas, så entiteterna för L2 och L3 finns inte på HS3-5K-S2. Se [entiteter och prefixet](entities-and-prefix.md#entiteter-i-en-hs3-med-en-fas).
- **Elbilsladdare:** bara HS3. H2 har inga entiteter för elbilsladdare, inga elbilsladdartidsluckor och ingen avdelning för elbilsladdare på styrkortet.
- **Batteripack:** en H2 har entiteter för upp till fem batteripack. En HS3 har entiteter för ett batteripack. Se [valfri utrustning](optional-equipment.md).
- **EMS:** bara HS3. Se [ändra inställningar](changing-settings.md#ems).
- **Effektstyrning:** HS3 erbjuder Batteri, Nät och Växelriktare. H2 erbjuder bara Batteri. Se [effektstyrning](power-control.md).

[Valfri utrustning](optional-equipment.md) förklarar hur identifieringen fungerar och hur du åsidosätter den. [Entitetsreferensen](entities/README.md) listar vilken modell och vilken utrustning varje entitet kräver.

## Stöds inte ännu

- Automatisk identifiering känner bara igen de fyra enhetstyperna i tabellen. Andra SAJ-produkter, som HS2, H1 och AS1, känns inte igen.
- Andra H2-varianter, som H2 med tre faser, rapporterar andra enhetstyper och känns inte igen automatiskt. Du kan välja modellen för hand, och SAJ Local markerar då modellen som overifierad. Avläsningarna kan vara felaktiga, eftersom SAJ Local inte kan kontrollera dem. Se [kom igång](getting-started.md#när-växelriktaren-inte-känns-igen).
- Att ändra inställningar i ett system vars modell är overifierad. Avläsning fungerar, och varje ändring nekas.

## En växelriktare som inte stöds

En växelriktare stöds inte när du väljer modellen för hand för en enhetstyp som SAJ Local inte känner igen. SAJ Local skriver aldrig till en sådan växelriktare.

- Om du slår på Tillåt styrning visas styrningarna, men varje styrning är låst.
- Korten och attributet `reason` hos sensorn Styrning tillåten säger att växelriktaren inte stöds.
- Ett reparationsärende är öppet så länge Tillåt styrning är på. Se [enhetsfel och reparationer](faults-and-repairs.md#reparationsärenden).
- Du kan inte lägga till ett effektstyrningsschema medan Styrning tillåten är av. Se [effektstyrning](power-control.md#följ-ett-schema).
- För att be om stöd, ange enhetstypen och växelriktarens typskylt i [ärendehanteraren](https://github.com/Counterphase-Labs/ha-saj-local/issues). Se [felsökning](troubleshooting.md#tillåt-styrning-är-på-men-styrningen-är-låst).

## Vad stödet vilar på

HS3-stödet har verifierats för hand på en riktig HS3 med enhetstyp `0x1610`. HS3-5K-S2-stödet vilar på typskylten och avläsningarna från en enhet, som stämmer med SAJ-appen. Ingen inställning skrevs till en HS3-5K-S2 under utvecklingen. H2-stödet vilar på SAJ:s protokolldokumentation och fältrapporter och har inte verifierats för hand på en H2. Att skriva inställningar och effektstyrning på H2 vilar också på dokumentation och fältrapporter.
