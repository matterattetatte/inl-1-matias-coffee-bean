Inl 1

Information

    Betygsskala: IG/G/VG
    Deadline: 23 augusti 2026
    Mål från kursplanen som examineras:
        (1) Använda API-utveckling med Node.js
        (2) Använda proof-of-work-baserade system
        (5) Producera Backend Node.js-servrar, med ett Express-API och TDD
    Inlämning:
        Commit:a och pusha koden till ditt repo på GitHub. Verifiera att det du har på datorn även syns på GitHub.
        Se till att repot är publikt och/eller bjud in användaren postmodernistx som en "collaborator" till repot.
        Klistra in länken till repot på itslearning i inlämningsboxen, samt zippa & ladda upp koden (du får hemskt gärna exkludera node_modules-mappen)

Uppgiftsbeskrivning

Ett globalt kooperativ av oberoende kaffeodlare, kafferosterier och kaféer litar inte på att en enskild distributör ska hantera deras certifieringsdata för "Fair Trade"-kaffe. Opportunister försöker ständigt smyga in billiga, icke-certifierade kaffebönor i systemet och förfalska loggarna.

För att lösa problemet har kooperativet anlitat dig för att bygga en decentraliserad "logistikliggare" (blockchain ledger). Varje gång ett parti kaffebönor flyttas från en gård till ett rosteri, eller från ett rosteri till ett kafé, så ska en transaktion loggas. För att säkerställa att ingen enkelt kan skriva om historien och manipulera tidigare sändningar skyddas liggaren av en Proof-of-Work-hashningsmekanism.

Ditt jobb är att bygga ett backend/API som driver dessa kaffespårningsnoder.
Att göra

Du ska bygga en Node.js-applikation med Express och Vitest som exponerar ett REST-API. Den grundläggande datastrukturen ska vara en klassisk blockkedjeliggare.
TDD-krav

⚠️ Du ska inte bygga applikationen först och sedan slänga på tester i efterhand!

Din commit-historik ska tydligt visa en "röd-till-grön"-progression i testerna.

    Enhetstester: du måste skriva enhetstester för hash- och miningfunktionerna innan du kodar själva logiken.
        VIKTIGT I din README-fil ska du länka till minst 3 commits i din historik där det framgår att du skrivit testet först, och sedan implementerat produktionskoden.
    Integrationstester: du måste använda ett bibliotek som t.ex. supertest för att testa dina endpoints i Express.
    VG-krav: För VG krävs det att du hanterar det faktum att en tung mining-loop i testmiljön kan leda till en test-timeout. Du förväntas konfigurera din miljö så att när process.env.NODE_ENV === 'test' är blockkedjans svårighetsgrad satt till 1 (omedelbar hashing), men är satt till 2 eller 3 i produktionsmiljön.

Grundläggande logik

    Transaktionen ska vara ett enkelt JavaScript-objekt som innehåller: sender, recipient, batchId och weightKg.
    Blocket ska vara ett objekt som innehåller: index, timestamp, transactions, previousHash, nonce, hash.
    Blockkedja ska vara en klass som hanterar en array av färdiga block och en separat array av väntande transaktioner (pendingTransactions).

Proof-of-Work

    Använd den inbyggda crypto-modulen i Node.js för att generera SHA-256-hashar.
    PoW-algoritmen: För att "mine:a" och godkänna ett block måste du skriva en while-loop inuti en klassmetod. Denna loop hashar upprepade gånger blockets innehåll i kombination med ett ökande nummer som kallas ett nonce (t.ex. hash = SHA256(index + previousHash + transactions + nonce)).
    Målet: Loopen stannar först när den genererar en hash som börjar med ett specifikt antal nollor (svårighetsgraden/difficulty).

API:et

Backend-servern ska exponera tre primära endpoints:

    GET /blockchain: Returnerar hela kedjan och gör det möjligt för vem som hlest att granska kaffets resa.
    POST /transactions: Validerar och lägger till en ny kaffeförflyttning i arrayen pendingTransactions.
    POST /mine: Tar alla väntande transaktioner, kör Proof-of-Work-algoritment för att hitta ett giltigt block, lägger till blocket i kedjan, tömmer poolen med väntande transaktioner och returnerar det nyskapade blocket.

📚 Resurser

    supertest
    Express.js

Bedömningsexempel
För IG

    API:et kraschar
    Proof-of-Work-algoritmen lyckas inte validera block baserat på svårighetsgrad
    Tester saknas helt eller har skrivits i efterhand
    Det saknas en README

För G

    API:et fungerar korrekt enligt specifikationen
    Proof-of-Work-mekanismen hittar giltiga hashar med hjälp av Nodes crypto-modul
    Grundläggande integrationstester finns
    Du har länkat minst 3 st red-green-commits i din README-fil

För VG

    Utöver kraven för G ska du…
    Code coverage är 80% eller mer
    Middleware för indatavalidering används på POST-endpointsen (t.ex. avvisas transaktioner som saknar batchId)
    Miljövariabler (environment variables) används för att skruva ner PoW-svårighetsgraden så att testerna går igenom snabbt
    Repot har en välskriven README

❓ Våga fråga & tips

Här kan du ställa frågor, eller tipsa om saker! Sharing is caring :)
