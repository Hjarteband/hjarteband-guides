# 🚀 Enkel Deployment: GitHub → Render (3 minuter)

## 💡 VARFÖR GITHUB?

Render behöver kunna läsa din kod någonstans. GitHub är bara ett sätt att lagra koden online.
- Du behöver INTE förstå Git
- Du behöver INTE använda GitHub senare
- Det är bara för att Render ska kunna hitta koden

---

## 📋 STEG 1: Skapa GitHub-repo (2 min)

### 1. Gå till GitHub:
- https://github.com/new
- ELLER https://github.com → "New repository"

### 2. Skapa repo:
- **Repository name:** `hjarteband-guides`
- **Description:** *(lämna tom eller skriv något)*
- **Public** eller **Private** (valfritt)
- **VIKTIGT:** Inga checkboxar bockade (ingen README, .gitignore, license)
- Klicka **"Create repository"**

### 3. GitHub visar instruktioner:
- **VIKTIGT:** Spara URL:en till ditt repo!
- Ser ut som: `https://github.com/ditt-användarnamn/hjarteband-guides.git`

---

## 📋 STEG 2: Pusha koden från datorn (1 minut)

### I terminalen i projektmappen:

Kör dessa kommandon (jag guider dig):

```bash
# Initiera Git (om inte redan gjort)
git init

# Lägg till alla filer
git add .

# Spara (commit)
git commit -m "Första deployment"

# Koppla till GitHub
git remote add origin https://github.com/DITT-ANVÄNDARNAMN/hjarteband-guides.git

# Pusha koden
git push -u origin main
```

**När du kör `git push`:**
- GitHub frågar om användarnamn och lösenord
- Använd GitHub-användarnamn och ett **Personal Access Token** (inte lösenord)

### För att få Personal Access Token:
1. GitHub → Settings → Developer settings → Personal access tokens → Tokens (classic)
2. "Generate new token"
3. Välj "repo" (alla repo-rättigheter)
4. Kopiera token (du ser den bara en gång!)
5. Använd token som lösenord när `git push` frågar

---

## 📋 STEG 3: Deploya till Render (2 min)

### 1. Gå tillbaka till Render Dashboard:
- https://dashboard.render.com/web/new

### 2. Koppla GitHub:
- **Connect GitHub account** (om inte redan gjort)
- Tillåt Render att läsa dina repos

### 3. Välj repo:
- Klicka på `hjarteband-guides` repo
- Render hittar det automatiskt!

### 4. Konfigurera:
- **Name:** `hjarteband-guides`
- **Environment:** `Node`
- **Build Command:** `npm install`
- **Start Command:** `npm start`
- **Plan:** Free (gratis)

### 5. Miljövariabler:
- Scrolla ned till "Environment Variables"
- Lägg till:
  - **Key:** `OPENAI_API_KEY`
  - **Value:** *(Din API-nyckel)*
- Klicka "Add"

### 6. Deploya:
- Klicka **"Create Web Service"**
- Vänta 2-5 minuter
- Din sajt är live!

---

## ✅ KLART!

När deploymenten är klar:
- Du får URL: `hjarteband-guides.onrender.com`
- Sajten fungerar direkt!
- Varje gång du pushar ny kod → Render deployar automatiskt

---

## 🆘 OM NÅGOT GÅR FEL:

**Git push fungerar inte:**
- Se till att du använder Personal Access Token (inte lösenord)
- Kontrollera att repo-namnet stämmer

**Render hittar inte repo:**
- Kontrollera att du kopplat GitHub-kontot i Render
- Vänta 30 sekunder och refresh

**Deployment misslyckas:**
- Kolla "Logs" i Render Dashboard
- Kontrollera att miljövariabler är satta

