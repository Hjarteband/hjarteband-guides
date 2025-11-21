# 🚀 Steg-för-steg: Deploya till hjarteband.se

## ✅ SNABB SVAR PÅ DINA FRÅGOR:

1. **Måste jag ha Vercel för hjarteband.se?** 
   - NEJ! Men Vercel är det ENKLASTE valet. Du kan också använda Railway, Render eller andra tjänster.

2. **Måste jag ha GitHub?**
   - NEJ! Du kan deploya direkt från din dator med Vercel CLI (kommando i terminalen).

3. **Vad kan automeras?**
   - Alla filer är redan förberedda! Du behöver bara:
     - Installera Vercel CLI (ett kommando)
     - Logga in (ett kommando)
     - Deploya (ett kommando)
     - Sätt miljövariabler i Vercel Dashboard (kopiera/klistra)
     - Koppla domän i Vercel Dashboard (klicka/klistra)

---

## 📋 FÖRE DU BÖRJAR:

✅ Allt är redan förberett i projektet!
- `vercel.json` ✓
- `.vercelignore` ✓
- Alla filer är klara ✓

---

## 🎯 STEG 1: Installera Vercel CLI (EN gång)

Öppna terminalen i Cursor och kör:

```bash
npm install -g vercel
```

Detta installerar Vercel-kommandot så att du kan deploya från din dator.

---

## 🎯 STEG 2: Logga in på Vercel (EN gång)

```bash
vercel login
```

Detta öppnar en webbläsare där du loggar in med ditt Vercel-konto.

**OBS:** Om du redan har ett Vercel-konto med ett annat projekt, loggar du in med SAMMA konto. Du kan ha flera projekt i samma konto!

---

## 🎯 STEG 3: Deploya projektet (från din dator)

Gå till projektmappen i terminalen och kör:

```bash
cd /Users/jenniepersson/Desktop/hjarteband-guides
vercel
```

**Följ frågorna:**
- "Set up and deploy?" → Tryck ENTER (Yes)
- "Which scope?" → Välj ditt konto (ENTER)
- "Link to existing project?" → Tryck N (för nya projekt)
- "What's your project's name?" → Tryck ENTER (hjarteband-guides) eller skriv ett eget namn
- "In which directory is your code located?" → Tryck ENTER (./)

**Vänta tills det är klart!** (Tar 1-2 minuter)

Du får en URL som: `https://hjarteband-guides-xxx.vercel.app`

---

## 🎯 STEG 4: Sätt miljövariabler i Vercel Dashboard

1. **Gå till:** https://vercel.com/dashboard
2. **Klicka på ditt projekt:** "hjarteband-guides" (eller det namn du valde)
3. **Klicka på:** Settings (inställningar)
4. **Klicka på:** Environment Variables (miljövariabler)

5. **Lägg till OPENAI_API_KEY:**
   - **Key:** `OPENAI_API_KEY`
   - **Value:** Klistra in din API-nyckel (samma som i `.env`)
   - **Bocka i:** Production, Preview, Development (alla tre)
   - **Klicka:** Add

6. **Om du har email-konfiguration:**
   - Om du använder Resend: Lägg till `RESEND_API_KEY` och `EMAIL_FROM`
   - Om du använder Gmail: Lägg till `EMAIL_USER`, `EMAIL_PASSWORD`, `EMAIL_FROM`

7. **Efter att du lagt till variabler:**
   - Gå tillbaka till Deployments
   - Klicka på tre prickar (...) vid senaste deployment
   - Klicka "Redeploy"

---

## 🎯 STEG 5: Koppla domänen hjarteband.se

### I Vercel Dashboard:

1. **Gå till ditt projekt** → Settings → Domains

2. **Lägg till domän:**
   - Skriv: `www.hjarteband.se`
   - Klicka: Add
   - **Vercel ger dig DNS-instruktioner!** (Bevara dessa)

3. **Lägg till root-domän (valfritt):**
   - Skriv: `hjarteband.se` (utan www)
   - Vercel fixar automatiskt omdirigering till www

---

## 🎯 STEG 6: Konfigurera DNS hos din domänregistrator

Vercel ger dig EXAKTA instruktioner, men här är en översikt:

### Exempel om din domän är hos Loopia, One.com, eller liknande:

1. **Logga in** på din domänregistrator (där du köpte hjarteband.se)

2. **Gå till DNS-inställningar** (eller DNS-hantering)

3. **Lägg till CNAME-record:**
   - **Typ:** CNAME
   - **Name/Subdomain:** `www`
   - **Value/Target:** (Klistra in det som Vercel gav dig, t.ex. `cname.vercel-dns.com` eller liknande)
   - **TTL:** 3600 (eller Auto)

4. **Vänta 5-60 minuter** för att DNS ska uppdateras

5. **Testa:** Gå till `www.hjarteband.se` i webbläsaren

---

## 🎯 STEG 7: Production deployment

När allt fungerar, deploya till production:

```bash
vercel --prod
```

Detta gör att `www.hjarteband.se` visar den senaste versionen.

---

## 📝 VIKTIGT OM PDF:ER:

Just nu lagras PDF:erna lokalt i `output/`-mappen. När du deployar:

- **Statiska PDF:er** (de 9 guiderna) behöver **uppladdas** till Vercel eller cloud storage
- **AI-genererade PDF:er** skapas på servern vid behov (fungerar automatiskt)

### LÖSNING: Uppladda PDF:er manuellt första gången

Efter deployment kan du:
1. Generera PDF:erna lokalt: `npm run generate`
2. Uppladda `output/*.pdf` till Vercel via Dashboard → Storage (eller använd cloud storage senare)

**ELLER:** Vi kan automatisera detta med cloud storage (AWS S3, Vercel Blob, etc.) - säg till om du vill det!

---

## ✅ CHECKLISTA:

- [ ] Installerat Vercel CLI (`npm install -g vercel`)
- [ ] Loggat in (`vercel login`)
- [ ] Deployat projektet (`vercel`)
- [ ] Satt `OPENAI_API_KEY` i Vercel Dashboard
- [ ] Lagt till `www.hjarteband.se` i Vercel → Settings → Domains
- [ ] Konfigurerat DNS hos domänregistrator
- [ ] Väntat på DNS-uppdatering (5-60 min)
- [ ] Testat `www.hjarteband.se`
- [ ] Deployat till production (`vercel --prod`)

---

## 🆘 OM NÅGOT GÅR FEL:

**Projektet syns inte i Vercel?**
- Kontrollera att du är inloggad med rätt konto
- Kör `vercel` igen

**DNS fungerar inte?**
- Vänta längre (ibland tar det upp till 24 timmar, men oftast 5-60 min)
- Kontrollera att du klistrat in exakt rätt värde från Vercel
- Kontrollera att TTL är satt

**PDF:er fungerar inte?**
- Kontrollera att `OPENAI_API_KEY` är satt i Vercel
- Kontrollera att `output/`-mappen innehåller PDF:er (eller uppladda dem)

**Andra problem?**
- Kolla Vercel Dashboard → Deployments för felmeddelanden
- Kontrollera att alla miljövariabler är satta

---

## 🎉 KLAR!

När allt fungerar är din sajt live på `www.hjarteband.se`!

**Tips:** Varje gång du gör ändringar, kör:
```bash
vercel --prod
```

Detta uppdaterar din live-sajt!

