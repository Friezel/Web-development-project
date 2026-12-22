# Firebase en credentials
## Firebase url
> https://console.firebase.google.com/project/web-development-project-197c1/overview
## Administrator credentials
- Email: ``test2@gmail.com``
- Wachtwoord: ``test1234``
---
# Testing AI documentatie
## Huidige dekking

De bestaande `admin-page.spec.ts` bevat vooral één positieve test:

- Component kan worden aangemaakt.
- Alle 30 numerieke inputs worden ingevuld.
- Zes database-updates worden aangeroepen.
- De juiste waarden worden doorgestuurd.
- `saved` wordt `true`.
- Navigatie naar `/` wordt uitgevoerd.

Ontbrekende gebieden zijn onder andere foutafhandeling, ongeldig/onvolledig formulier, logout, routeparameter, guardgedrag, lazy-loading navigatie en templategedrag.

## Testopzet

Gebruik Angular `TestBed` met `AdminPage` als standalone component.

Mocks:

- `AuthService.logout`
- `ActivatedRoute.snapshot.params.name`
- `Router.navigate`
- `DatabaseService.updateTarieven`

Voor iedere test:

- Alle mocks resetten met `vi.clearAllMocks()` of `mockReset()`.
- `updateTarieven` standaard op `mockResolvedValue(undefined)` zetten.
- `navigate` standaard op `mockResolvedValue(true)` zetten.
- `confirm` spies maken voor guardtests.
- `console.error` spies maken voor fouttests.
- `fixture.detectChanges()` uitvoeren.
- Voor async submitten `fixture.whenStable()` gebruiken.

## Positive tests

### 1. Componentinitialisatie

- `AdminPage` wordt succesvol aangemaakt.
- `saved` begint als `false`.
- `ngOnInit()` zet `user()` op de `name` uit `ActivatedRoute`.
- Voorbeeld: routeparameter `admin` resulteert in `user() === 'admin'`.

### 2. Template wordt correct weergegeven

Controleer:

- De logout-knop bestaat.
- Het formulier bestaat.
- Er zijn exact 30 `<input type="number">`.
- De submitknop heeft tekst `Update prijzen`.
- De lazy-loading-knop heeft tekst `Lazy loading demo button`.
- De banner toont `Admin Pagina van admin`.
- Alle 30 inputnamen komen exact overeen met de componentlogica.

### 3. Alle 30 velden worden correct gemapt

Vul alle velden in en stuur het formulier af. Controleer exact zes calls naar `updateTarieven`.

|Formulierprefix|Database-id|
|---|---|
|`aanvang...`|`Aanvangsbilan`|
|`eval...`|`Evaluatiezitting`|
|`behdertig...`|`Behandeling_in_de_praktijk_30`|
|`behzestig...`|`Behandeling_in_de_praktijk_60`|
|`indiv...`|`Individuele_ouderbegeleiding`|
|`collect...`|`Collectieve_ouderbegeleiding`|

Voor iedere groep moeten deze vijf objectvelden exact worden doorgestuurd:

- `Honorarium`
- `Tussenkomst`
- `Tussenkomst_verhoogt`
- `Remgeld_patient`
- `Remgeld_patient_verhoogt`

Controleer daarnaast:

- De volgorde van de zes calls.
- De eerste call gebruikt `Aanvangsbilan`.
- De laatste call gebruikt `Collectieve_ouderbegeleiding`.
- `saved` wordt `true`.
- `navigate(['/'])` wordt exact één keer aangeroepen.

### 4. Databasecalls worden sequentieel uitgevoerd

Maak `updateTarieven` een deferred promise.

- Na het starten van `onSubmit()` moet alleen de eerste update zijn aangeroepen.
- Pas nadat die promise wordt opgelost, mag de tweede update worden aangeroepen.
- Dit herhalen tot alle zes calls zijn uitgevoerd.

Dit controleert dat de `await` in de lus daadwerkelijk wordt gerespecteerd.

### 5. Logout

Klik op de logout-knop.

- `AuthService.logout()` wordt exact één keer aangeroepen.
- Er wordt geen directe router-navigatie vanuit `AdminPage` uitgevoerd.

### 6. Lazy-loading knop

Klik op `Lazy loading demo button`.

- `Router.navigate()` wordt aangeroepen met `['/admin/lazyloading']`.
- Er worden geen database-updates uitgevoerd.

## Negative tests

### 7. Ongeldig formulier wordt geweigerd

Maak een `NgForm`-mock waarbij `invalid` `true` is.

- `onSubmit()` stopt onmiddellijk.
- `updateTarieven()` wordt niet aangeroepen.
- `saved` blijft `false`.
- `navigate()` wordt niet aangeroepen.

### 8. Onvolledig formulier

Aanname: alle 30 velden zijn verplicht.

Test een formulier waarbij één of meerdere velden ontbreken.

Verwacht:

- Het formulier wordt als ongeldig behandeld.
- Er worden geen databasecalls uitgevoerd.
- Er wordt niet genavigeerd.
- `saved` blijft `false`.

Opmerking: `admin-page.html` heeft momenteel geen `required` validators. Deze test zal dus waarschijnlijk een bestaand defect blootleggen.

### 9. Backendfout bij eerste update

Laat `updateTarieven` de eerste call afwijzen.

Verwacht:

- De fout wordt geregistreerd met `console.error`.
- Er worden geen volgende databasecalls uitgevoerd.
- `saved` blijft `false`.
- `navigate()` wordt niet aangeroepen.

### 10. Backendfout bij een latere update

Laat bijvoorbeeld de vierde call afwijzen.

Verwacht:

- De eerste drie updates zijn wel uitgevoerd.
- De vierde update is aangeroepen en afgewezen.
- Calls vijf en zes worden niet uitgevoerd.
- `saved` blijft `false`.
- Er wordt niet genavigeerd.
- De fout wordt gelogd.

### 11. Synchronous database-exceptie

Laat `updateTarieven` een synchronische fout gooien in plaats van een rejected promise.

Verwacht dezelfde foutafhandeling als bij een rejected promise.

### 12. Router-navigatie faalt

Laat `navigate()` een rejected promise retourneren na succesvolle databasecalls.

Huidige implementatie:

- `saved` wordt `true`.
- De fout wordt gelogd via `console.error`.
- De methode wordt niet verder uitgevoerd.

Dit gedrag kan worden vastgelegd, maar de foutmelding zegt momenteel `Fout bij opslaan van tarieven`, hoewel de fout eigenlijk afkomstig kan zijn van navigatie.

## Guardtests

### 13. `canDeactivate()` na succesvol opslaan

Zet `saved` op `true`.

- `canDeactivate()` retourneert `true`.
- `confirm()` wordt niet aangeroepen.

### 14. `canDeactivate()` vóór opslaan — gebruiker bevestigt

Zet `saved` op `false`.

- `confirm()` wordt aangeroepen met:  
    `Wil je de pagina verlaten zonder op te slaan?`
- Wanneer `confirm()` `true` retourneert, moet `canDeactivate()` `true` retourneren.

### 15. `canDeactivate()` vóór opslaan — gebruiker annuleert

Zet `saved` op `false`.

- Wanneer `confirm()` `false` retourneert, moet `canDeactivate()` `false` retourneren.

## Randgevallen

### 16. Ontbrekende routeparameter

Test `ActivatedRoute.snapshot.params` zonder `name`.

Huidige code zet `user()` op `undefined`, hoewel de signal oorspronkelijk een string verwacht.

Aanbevolen verwacht gedrag: een lege string of een expliciete fallback. Dit testgeval zal het huidige gedrag blootleggen.

### 17. Numerieke grenswaarden

Als tarieven niet-negatief mogen zijn, moeten de velden `min="0"` krijgen.

Test:

- Waarde `0` wordt geaccepteerd.
- Negatieve waarden worden geweigerd.
- Decimalen worden alleen geaccepteerd als dit in het domein toegestaan is.

Huidige HTML heeft geen `min` of `step="any"`, dus deze gevallen zijn momenteel niet afgedekt.

## Aanbevolen testvolgorde

1. Initialisatie en template.
2. Routeparameter.
3. Logout en lazy-loading.
4. Formuliermapping en volgorde.
5. Ongeldig/onvolledig formulier.
6. Backendfouten.
7. Navigatiefouten.
8. `canDeactivate()`-combinaties.
9. Numerieke grenswaarden.

De belangrijkste actuele testgaten zijn: foutafhandeling, ongeldige formulieren, guardgedrag, logout, lazy-loading navigatie en de ontbrekende validatie van verplichte/niet-negatieve velden. De componentimplementatie staat in `admin-page.ts`, de template in `admin-page.html`.