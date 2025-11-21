# 🚀 Deploya via Terminal (Enklare än GitHub Desktop!)

GitHub Desktop fungerar inte på din Mac? Inga problem!
Vi gör det via Terminal istället - det är MYCKET enklare!

---

## ✅ FÖRE DU BÖRJAR:

1. **Du har:** GitHub-konto (hello@thefacilitationguide.com) ✅
2. **Du har:** Projektet på datorn ✅
3. **Du behöver:** Installera Git (om inte redan gjort)

---

## 📋 STEG-FÖR-STEG:

### STEG 1: Installera Git (Om det inte finns)

**Kolla om Git är installerat:**
- Öppna Terminal
- Skriv: `git --version`
- Om det visar ett nummer (t.ex. "git version 2.xx") → Git är installerat!
- Om det visar "command not found" → Se nedan

**Om Git saknas:**
- Mac kommer fråga om att installera Command Line Tools
- Klicka **"Install"** (tar 5-10 min)
- ELLER installera Xcode från App Store

---

### STEG 2: Skapa GitHub-repo (via webbläsaren)

1. **Gå till:** https://github.com/new
2. **Logga in** med: hello@thefacilitationguide.com
3. **Repository name:** `hjarteband-guides`
4. **Description:** *(lämna tom)*
5. **VIKTIGT:** Lämna ALLA checkboxar tomma (ingen README, .gitignore, license)
6. **Public** eller **Private** (valfritt)
7. **Klicka:** "Create repository"

8. **Spara URL:en** som GitHub visar!
   - Ser ut som: `https://github.com/ditt-användarnamn/hjarteband-guides.git`

---

### STEG 3: Pusha koden via Terminal

**I Terminal i projektmappen:**

Kör dessa kommandon (jag guider dig genom varje steg):

```bash
# Initiera Git i projektmappen
git init

# Lägg till alla filer
git add .

# Spara (commit)
git commit -m "Första deployment"

# Koppla till GitHub (använd DIN URL från steg 2)
git remote add origin https://github.com/DITT-ANVÄNDARNAMN/hjarteband-guides.git

# Pusha koden till GitHub
git push -u origin main
```

**När du kör `git push`:**
- GitHub frågar om användarnamn och lösenord
- **Användarnamn:** ditt GitHub-användarnamn
- **Lösenord:** använd ett **Personal Access Token** (inte lösenordet)

### För att få Personal Access Token:

1. **Gå till:** https://github.com/settings/tokens
2. **Klicka:** "Generate new token" → "Generate new token (classic)"
3. **Note:** Skriv t.ex. "Render deployment"
4. **Expiration:** Välj hur länge (t.ex. 90 days)
5. **Scopes:** Bocka i **"repo"** (alla repo-rättigheter)
6. **Klicka:** "Generate token" längst ned
7. **VIKTIGT:** Kopiera token (du ser den bara EN gång!)
8. **Använd token som lösenord** när `git push` frågar

---

### STEG 4: Deploya till Render

1. **Gå till:** https://dashboard.render.com/web/new

2. **Koppla GitHub:**
   - Klicka **"Connect GitHub"**
   - Tillåt Render att läsa dina repos
   - Logga in med: hello@thefacilitationguide.com

3. **Välj repo:**
   - Klicka på **`hjarteband-guides`**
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

---

## ✅ KLART!

När deploymenten är klar:
- URL: `hjarteband-guides.onrender.com`
- Sajten fungerar direkt!

---

## 🆘 OM NÅGOT GÅR FEL:

**Git push fungerar inte:**
- Se till att du använder Personal Access Token (inte lösenord)
- Kontrollera att repo-URL:en är korrekt

**Render hittar inte repo:**
- Vänta 30 sekunder efter git push
- Refresh Render Dashboard

**Deployment misslyckas:**
- Kolla "Logs" i Render Dashboard
- Kontrollera att miljövariabler är satta

