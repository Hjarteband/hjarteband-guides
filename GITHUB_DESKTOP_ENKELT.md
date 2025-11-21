# 🚀 Enklaste Vägen: GitHub Desktop → Render

## ✅ Varför GitHub Desktop?

- Mycket enklare än terminal!
- Grafiskt gränssnitt - bara klicka
- Ingen terminal-kunskap krävs
- Samma resultat - Render kopplar automatiskt

---

## 📋 STEG-FÖR-STEG:

### STEG 1: Installera GitHub Desktop (2 min)

1. **Gå till:** https://desktop.github.com
2. **Ladda ner:** "Download for macOS"
3. **Installera:** Dubbelklicka och följ instruktioner
4. **Logga in:** Med ditt GitHub-konto (eller skapa ett)

---

### STEG 2: Skapa GitHub-repo (1 min)

1. **I GitHub Desktop:**
   - Klicka **"File"** → **"New Repository"**
   - **Name:** `hjarteband-guides`
   - **Local Path:** *(välj din projektmapp)*
   - Klicka **"Create Repository"**

2. **Publicera till GitHub:**
   - Klicka **"Publish repository"** (höger uppe)
   - Bocka i **"Keep this code private"** om du vill (valfritt)
   - Klicka **"Publish Repository"**

**KLART!** Din kod är nu på GitHub!

---

### STEG 3: Deploya till Render (2 min)

1. **Gå till Render Dashboard:**
   - https://dashboard.render.com/web/new

2. **Koppla GitHub:**
   - Klicka **"Connect GitHub"**
   - Tillåt Render att läsa dina repos

3. **Välj repo:**
   - Klicka på `hjarteband-guides`
   - Render hittar det automatiskt!

4. **Konfigurera:**
   - **Name:** `hjarteband-guides`
   - **Environment:** `Node`
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`

5. **Miljövariabler:**
   - Scrolla ned till "Environment Variables"
   - Lägg till:
     - **Key:** `OPENAI_API_KEY`
     - **Value:** *(Din API-nyckel från .env)*
   - Klicka "Add"

6. **Deploya:**
   - Klicka **"Create Web Service"**
   - Vänta 2-5 minuter
   - **KLART!**

---

## ✅ EFTER DEPLOYMENT:

- Din sajt är live på: `hjarteband-guides.onrender.com`
- Varje gång du ändrar kod → pusha i GitHub Desktop → Render deployar automatiskt!

---

## 🆘 OM NÅGOT GÅR FEL:

**GitHub Desktop hittar inte projektmappen:**
- Välj mappen manuellt: `/Users/jenniepersson/Desktop/hjarteband-guides`

**Render hittar inte repo:**
- Vänta 30 sekunder efter att du pushat
- Refresh Render Dashboard

**Deployment misslyckas:**
- Kolla "Logs" i Render Dashboard
- Kontrollera att miljövariabler är satta

