# 🚀 Deployment Guide för www.hjarteband.se

Denna guide visar hur du deployar Hjärteband till www.hjarteband.se.

## 📋 Förberedelser

### 1. Miljövariabler för production

Du behöver ha följande miljövariabler satta:
- `OPENAI_API_KEY` - Din OpenAI API-nyckel
- `PORT` - Port (sätts automatiskt av hosting-tjänsten)
- `NODE_ENV=production`

## 🌐 Deployment-alternativ

### Alternativ 1: Vercel (Rekommenderat - Enklast)

Vercel är perfekt för Express-apps och hanterar automatiskt domäner.

#### Steg:

1. **Installera Vercel CLI:**
   ```bash
   npm install -g vercel
   ```

2. **Logga in:**
   ```bash
   vercel login
   ```

3. **Deploya:**
   ```bash
   vercel
   ```
   Följ instruktionerna. För production, kör:
   ```bash
   vercel --prod
   ```

4. **Koppla domän:**
   - Gå till Vercel Dashboard → ditt projekt → Settings → Domains
   - Lägg till `www.hjarteband.se`
   - Lägg till `hjarteband.se` (automatisk omdirigering till www)
   - Följ DNS-instruktionerna

5. **Sätt miljövariabler:**
   - Vercel Dashboard → ditt projekt → Settings → Environment Variables
   - Lägg till `OPENAI_API_KEY` med ditt värde
   - Välj Production, Preview och Development

#### DNS-inställningar (om du hanterar DNS själv):

Om din domän (hjarteband.se) är registrerad någon annanstans:

- **A-record eller CNAME:**
  - Vercel ger dig en URL att peka till efter deployment
  - Följ Vercels DNS-instruktioner för exakt konfiguration

---

### Alternativ 2: Railway

Railway är bra för Node.js-apps med enkel deployment.

#### Steg:

1. **Gå till:** https://railway.app
2. **Logga in med GitHub**
3. **"New Project" → "Deploy from GitHub repo"**
4. **Välj ditt Hjärteband-repo**
5. **Lägg till miljövariabler:**
   - `OPENAI_API_KEY` = din nyckel
   - `NODE_ENV` = `production`
6. **Custom Domain:**
   - Settings → Networking → Custom Domain
   - Lägg till `www.hjarteband.se`
   - Följ DNS-instruktionerna

---

### Alternativ 3: Render

Render är gratis och enkelt att använda.

#### Steg:

1. **Gå till:** https://render.com
2. **Skapa konto och "New Web Service"**
3. **Koppla GitHub-repo**
4. **Inställningar:**
   - Build Command: `npm install`
   - Start Command: `npm start`
   - Environment: `Node`
5. **Lägg till miljövariabler:**
   - `OPENAI_API_KEY`
   - `NODE_ENV=production`
6. **Custom Domain:**
   - Settings → Custom Domains
   - Lägg till `www.hjarteband.se`
   - Lägg till DNS-records enligt instruktioner

---

### Alternativ 4: DigitalOcean App Platform

För mer kontroll och skalbarhet.

#### Steg:

1. **Gå till:** https://cloud.digitalocean.com
2. **Create → App → GitHub**
3. **Välj repo och konfigurera:**
   - Build Command: `npm install`
   - Run Command: `npm start`
4. **Environment Variables:**
   - Lägg till `OPENAI_API_KEY`
5. **Custom Domain:**
   - Settings → Domains
   - Lägg till `www.hjarteband.se`
   - Konfigurera DNS enligt instruktioner

---

## 🔧 DNS-konfiguration

Oavsett vilket hosting-alternativ du väljer, behöver du konfigurera DNS för din domän.

### Om din domän är hos t.ex. Loopia, One.com, eller liknande:

1. **Logga in på din domänregistrator**
2. **Gå till DNS-inställningar**
3. **Lägg till CNAME-record:**
   - Name: `www`
   - Value: (det värde som hosting-tjänsten ger dig)
   - TTL: 3600 (eller auto)

4. **Lägg till A-record för root-domän (valfritt):**
   - Name: `@` eller tom
   - Value: IP-adress (från hosting-tjänsten)
   - OBS: Vissa tjänster (som Vercel) hanterar bara subdomäner via CNAME

### Exempel DNS-records:

```
Type    Name    Value
----    ----    -----
CNAME   www     cname.vercel-dns.com (exempel)
A       @       76.76.21.21 (exempel IP)
```

---

## ✅ Checklista innan deployment

- [ ] Projektet fungerar lokalt (`npm run dev`)
- [ ] `.env` är i `.gitignore` (viktigt!)
- [ ] API-nyckel är redo att sättas i hosting-tjänsten
- [ ] Domän (hjarteband.se) är registrerad och tillgänglig
- [ ] Du har tillgång till DNS-inställningar för domänen

---

## 🔒 Säkerhet

### Viktigt:

1. **ALDRIG commit:a `.env` till git!**
   - Kontrollera att `.env` finns i `.gitignore`
   - Använd alltid miljövariabler i hosting-tjänsten

2. **Rate limiting:**
   - Överväg att lägga till rate limiting för API-endpoints
   - Förhindra missbruk av OpenAI API

3. **HTTPS:**
   - Alla moderna hosting-tjänster ger gratis SSL/HTTPS
   - Se till att HTTPS är aktiverat

---

## 🧪 Testa efter deployment

1. **Öppna:** `https://www.hjarteband.se`
2. **Testa färdiga guider:**
   - Kontrollera att guider listas
   - Testa nedladdning av PDF
3. **Testa anpassad guide:**
   - Fyll i formuläret
   - Kontrollera att guide genereras

---

## 🆘 Support

Om du stöter på problem:

1. **Kontrollera loggar** i hosting-tjänstens dashboard
2. **Verifiera miljövariabler** är satta korrekt
3. **Kontrollera DNS** med t.ex. https://dnschecker.org
4. **Testa lokalt** för att isolera problem

---

## 📝 Nästa steg efter deployment

1. **Sätt upp betalningsintegration** (Stripe) för faktiska betalningar
2. **Lägg till analytics** (Google Analytics, Plausible)
3. **Konfigurera e-post** för att skicka PDF:er till kunder
4. **Säkerhetskopiera** regelbundet

