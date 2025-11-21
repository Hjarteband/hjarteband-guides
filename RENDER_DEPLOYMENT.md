# 🚀 Deploya till Render - Steg för Steg

Render är MYCKET enklare för Express-appar än Vercel!

## ✅ FÖRE DU BÖRJAR:

Allt är redan förberett! Jag har skapat `render.yaml` och fixat port-inställningarna.

---

## 📋 STEG-FÖR-STEG:

### STEG 1: Skapa konto på Render

1. **Gå till:** https://render.com
2. **Klicka:** "Get Started for Free" (eller "Sign In" om du redan har konto)
3. **Skapa konto:**
   - Du kan logga in med GitHub
   - ELLER skapa konto med email

---

### STEG 2: Skapa nytt Web Service

1. **Efter inloggning:**
   - Klicka på **"New +"** (uppe till höger)
   - Välj **"Web Service"**

2. **Om du INTE har GitHub-repo:**
   - Välj **"Deploy manually"** eller **"Upload files"**
   - ELLER se nedan för alternativ

3. **Om du HAR GitHub:**
   - Välj **"Connect GitHub"**
   - Välj ditt repo (om du pushat dit)
   - Fortsätt med inställningar nedan

---

### STEG 3: Konfigurera Web Service

**Om du deployar utan GitHub (direkt från datorn):**

**Namn:**
- **Name:** `hjarteband-guides`

**Environment:**
- **Environment:** `Node`

**Build:**
- **Build Command:** `npm install`
- **Start Command:** `npm start`

**Region:**
- Välj närmaste region (t.ex. Frankfurt eller Oregon)

**Branch:**
- Om du har GitHub: `main` eller `master`
- Om du deployar manuellt: hoppa över

**Root Directory:**
- Lämna tom (eller `./`)

---

### STEG 4: Lägg till miljövariabler

**I Render Dashboard, under "Environment Variables":**

Lägg till:
- **Key:** `OPENAI_API_KEY`
- **Value:** *(Din API-nyckel från .env)*
- Klicka **"Add"**

**Om du har email-konfiguration:**
- Lägg också till `RESEND_API_KEY` och `EMAIL_FROM` (eller Gmail-variabler)

---

### STEG 5: Deploya

1. **Scrolla ned** till botten av sidan
2. **Klicka:** "Create Web Service"
3. **Vänta:** Deploymenten startar automatiskt (tar 2-5 minuter)
4. **När den är klar:** Du får en URL som `hjarteband-guides.onrender.com`

---

### STEG 6: Testa URL:en

Öppna URL:en i webbläsaren:
- Sajten ska ladda!
- Allt ska fungera direkt

---

## 🔧 ALTERNATIV: Deploya med Render CLI (Om du vill)

Om du vill deploya direkt från terminalen:

```bash
# Installera Render CLI
npm install -g render-cli

# Logga in
render login

# Deploya
render deploy
```

Men det ENKLASTE är via Dashboard (steg 1-6 ovan)!

---

## 🌐 Koppla domänen hjarteband.se (När sajten fungerar)

1. **I Render Dashboard:**
   - Klicka på ditt web service
   - Gå till **"Settings"**
   - Scrolla ned till **"Custom Domains"**
   - Klicka **"Add Custom Domain"**
   - Lägg till: `www.hjarteband.se`
   - Render ger dig DNS-instruktioner

2. **Konfigurera DNS:**
   - Gå till din domänregistrator
   - Lägg till CNAME:
     - **Name:** `www`
     - **Value:** *(Värdet från Render)*
   - Vänta 5-60 minuter

---

## ✅ EFTER DEPLOYMENT:

- ✅ Sajten fungerar på Render
- ✅ Automatisk deployment vid varje push (om GitHub)
- ✅ Mycket enklare än Vercel för Express!
- ✅ Inget serverless-krångel

---

## 🆘 OM NÅGOT GÅR FEL:

**Deployment misslyckas:**
- Kolla "Logs" i Render Dashboard
- Kontrollera att `npm start` fungerar lokalt
- Kontrollera att miljövariabler är satta

**Sajten laddas inte:**
- Vänta lite längre (kan ta några minuter första gången)
- Kolla att PORT är satt korrekt (Render använder env.PORT automatiskt)

**Email fungerar inte:**
- Kontrollera att miljövariabler för email är satta i Render Dashboard
- Testa lokalt först

