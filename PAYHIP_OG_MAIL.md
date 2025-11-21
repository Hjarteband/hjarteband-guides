# 📧 Mailutskick & 💳 Payhip Integration

## 🔍 NU: Vad behöver fixas först?

### 1. ✅ Sajten ska fungera (DEPLOYMENT)
- Deployment till Vercel är nästan klar
- **NÄSTA:** Testa URL:en och fixa om den inte fungerar
- **INGET MER:** Bara se till att sajten laddas

### 2. 📧 Mailutskick (EFTER sajten fungerar)
**Vad behövs:**
- Email-service är redan kodad (`email-service.mjs`)
- **Behöver bara:** Email-konfiguration i `.env` eller Vercel Dashboard

**Steg:**
1. **Välj email-provider:**
   - **Resend** (enklast - rekommenderat)
   - ELLER Gmail SMTP

2. **För Resend:**
   - Gå till: https://resend.com
   - Skapa konto (gratis)
   - Skapa API-nyckel
   - Lägg i Vercel Dashboard → Environment Variables:
     - `RESEND_API_KEY` = din nyckel
     - `EMAIL_FROM` = noreply@hjarteband.se (eller din domän)

3. **För Gmail:**
   - Skapa App Password i Google Account
   - Lägg i Vercel Dashboard:
     - `EMAIL_USER` = din gmail
     - `EMAIL_PASSWORD` = app password
     - `EMAIL_FROM` = din gmail

**När det fungerar:**
- ✅ Statiska guider kan skickas via email
- ✅ AI-genererade guider skickas automatiskt

---

## 💳 Payhip - När du börjar ta betalt

### ⏸️ INGET ATT GÖRA NU
- Payhip sätts upp när du vill börja ta betalt
- Fungerar helt oberoende av din deployment
- Bara lägg till länk på din sajt

### 📋 När det är dags för Payhip:

**Steg 1: Skapa Payhip-konto**
- Gå till: https://payhip.com
- Skapa konto
- Välj produkttyp (Digital Products)

**Steg 2: Lägg upp produkter i Payhip**
- Skapa en produkt för varje guide (om du vill sälja individuellt)
- ELLER: Skapa en produkt för "Hela guider-paketet"
- Payhip ger dig en köp-länk för varje produkt

**Steg 3: Koppla till din sajt**
- På din sajt, istället för "Ladda ner gratis":
- Lägg till: "Köp här" → länk till Payhip

**Exempel:**
```html
<!-- Före (gratis) -->
<a href="/download/guide-slug">Ladda ner gratis</a>

<!-- Efter (Payhip) -->
<a href="https://payhip.com/b/YOUR_PRODUCT_LINK">Köp guide - 79 SEK</a>
```

**Steg 4: Automatisk leverans (valfritt)**
- Payhip kan automatiskt skicka PDF:er efter köp
- ELLER: Du kan manuellt skicka via email
- ELLER: Kombinera - Payhip skickar + du skickar via din email-service

### ⚠️ VIKTIGT INNAN PAYHIP:

1. **Testa mailutskick först:**
   - Se till att email-service fungerar
   - Testa att skicka en guide via email
   - Kontrollera att den kommer fram

2. **Bestäm prissättning:**
   - Statiska guider: 79 SEK (exempel)
   - Anpassade guider: 159 SEK (exempel)
   - Paket: ? SEK

3. **Uppdatera sajten:**
   - Ta bort "Gratis" från texter
   - Lägg till priser
   - Koppla Payhip-länkar

---

## 📋 CHECKLISTA - I RÄTT ORDNING:

### NU (För att få sajten att fungera):
- [ ] Deployment fungerar (URL:en laddas)
- [ ] Sajten visar guider korrekt
- [ ] Formulär fungerar

### EFTER (För mailutskick):
- [ ] Välj email-provider (Resend eller Gmail)
- [ ] Skapa konto och hämta API-nyckel
- [ ] Lägg miljövariabler i Vercel Dashboard
- [ ] Testa att skicka email
- [ ] Kontrollera att email kommer fram

### NÄR DU BÖRJAR TA BETALT (Payhip):
- [ ] Skapa Payhip-konto
- [ ] Lägg upp produkter
- [ ] Koppla Payhip-länkar till sajten
- [ ] Testa köpprocess
- [ ] Testa att skicka PDF:er efter köp

---

## 💡 REKOMMENDATION:

1. **Fokusera NU på:** Att få sajten att fungera (deployment)
2. **Efter det:** Sätt upp mailutskick (tar 10 min)
3. **Längre fram:** Payhip (när du vill ta betalt)

**Payhip är helt oberoende** - du kan sättas upp det när som helst, även om allt annat redan fungerar.

