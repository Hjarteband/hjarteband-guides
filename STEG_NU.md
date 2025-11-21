# 🚀 NÄSTA STEG - Steg för Steg

## ✅ DU HAR: GitHub-konto (hello@thefacilitationguide.com)

---

## 📋 STEG 1: Installera GitHub Desktop

1. **Gå till:** https://desktop.github.com
2. **Ladda ner:** "Download for macOS"
3. **Installera:** Dubbelklicka på filen och följ instruktioner

---

## 📋 STEG 2: Logga in i GitHub Desktop

1. **Öppna GitHub Desktop**
2. **Klicka:** "Sign in to GitHub.com"
3. **Logga in med:**
   - **Email:** hello@thefacilitationguide.com
   - **Lösenord:** (ditt GitHub-lösenord)
4. **Bekräfta:** Följ instruktionerna för att verifiera

---

## 📋 STEG 3: Skapa repo och pusha koden

### I GitHub Desktop:

1. **Klicka:** "File" → "New Repository"

2. **Fyll i:**
   - **Name:** `hjarteband-guides`
   - **Description:** *(lämna tom eller skriv något)*
   - **Local path:** Välj `/Users/jenniepersson/Desktop/hjarteband-guides`
   - **VIKTIGT:** Bocka i "Initialize this repository with a README" (om det finns)

3. **Klicka:** "Create Repository"

4. **Publicera till GitHub:**
   - Klicka på **"Publish repository"** (höger uppe)
   - Bocka i **"Keep this code private"** om du vill (valfritt)
   - Klicka **"Publish Repository"**

**KLART!** Din kod är nu på GitHub!

---

## 📋 STEG 4: Deploya till Render

1. **Gå till Render Dashboard:**
   - https://dashboard.render.com/web/new

2. **Koppla GitHub:**
   - Klicka **"Connect GitHub"** eller **"Link your GitHub account"**
   - Tillåt Render att läsa dina repos
   - Välj kontot: hello@thefacilitationguide.com

3. **Välj repo:**
   - Klicka på **`hjarteband-guides`** repo
   - Render hittar det automatiskt!

4. **Konfigurera Web Service:**
   
   **Basic Settings:**
   - **Name:** `hjarteband-guides`
   - **Region:** Välj närmaste (t.ex. Frankfurt eller Oregon)
   - **Branch:** `main` (eller `master` om det står det)

   **Build & Deploy:**
   - **Environment:** `Node`
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`

5. **Miljövariabler:**
   - Scrolla ned till **"Environment Variables"**
   - Klicka **"Add Environment Variable"**
   - Lägg till:
     - **Key:** `OPENAI_API_KEY`
     - **Value:** *(Kopiera från din .env-fil - värdet efter OPENAI_API_KEY=)*
   - Klicka **"Add"**

6. **Plan:**
   - Välj **Free** (gratis)

7. **Deploya:**
   - Scrolla till botten
   - Klicka **"Create Web Service"**
   - **Vänta 2-5 minuter** medan Render deployar

---

## ✅ KLART!

När deploymenten är klar:
- Du får en URL: `hjarteband-guides.onrender.com`
- Sajten fungerar direkt!
- Varje gång du ändrar kod → pusha i GitHub Desktop → Render deployar automatiskt!

---

## 🆘 OM NÅGOT GÅR FEL:

**GitHub Desktop hittar inte projektmappen:**
- Välj mappen manuellt: Browse → `/Users/jenniepersson/Desktop/hjarteband-guides`

**Render hittar inte repo:**
- Vänta 30 sekunder efter att du pushat i GitHub Desktop
- Refresh Render Dashboard
- Kontrollera att du loggat in med rätt GitHub-konto

**Deployment misslyckas:**
- Kolla "Logs" i Render Dashboard
- Kontrollera att miljövariabler är satta korrekt

**OPENAI_API_KEY saknas:**
- Öppna `.env` i projektmappen
- Kopiera värdet efter `OPENAI_API_KEY=`
- Klistra in i Render Dashboard → Environment Variables

---

## 💡 TIPS:

- GitHub Desktop visar alla ändringar du gör i projektmappen
- Efter varje ändring: skriv en kort beskrivning (t.ex. "Fixade bugg") och klicka "Commit" → "Push origin"
- Render deployar automatiskt när du pushar!
