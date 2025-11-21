# ⚡ SNABBSTART - Deploya till hjarteband.se

## 🎯 3 ENKLA STEG (5 minuter):

### 1️⃣ Installera Vercel CLI (EN gång):
```bash
npm install -g vercel
```

### 2️⃣ Logga in (EN gång):
```bash
vercel login
```

### 3️⃣ Deploya:
```bash
vercel
```
*(Första gången - följ frågorna)*

**ELLER kör snabbskriptet:**
```bash
bash deploy.sh
```

---

## 📋 EFTER DEPLOYMENT:

### 4️⃣ Sätt miljövariabler i Vercel Dashboard:
1. Gå till: https://vercel.com/dashboard
2. Klicka på ditt projekt
3. Settings → Environment Variables
4. Lägg till:
   - **Key:** `OPENAI_API_KEY`
   - **Value:** *(Klistra in din API-nyckel från .env)*
   - **Bocka i:** Production, Preview, Development
5. Klicka: Add
6. Redeploy (tre prickar → Redeploy)

### 5️⃣ Koppla domän:
1. Settings → Domains
2. Lägg till: `www.hjarteband.se`
3. Följ DNS-instruktionerna från Vercel
4. Konfigurera DNS hos din domänregistrator (t.ex. Loopia, One.com)

### 6️⃣ Production deployment:
```bash
vercel --prod
```

---

## ✅ KLAR!

Din sajt är live på `www.hjarteband.se`!

**📖 För detaljerade instruktioner:** Se `DEPLOYMENT_STEG.md`

---

## ❓ FRÅGOR OCH SVAR:

**Q: Måste jag ha GitHub?**  
A: ❌ NEJ! Du deployar direkt från din dator.

**Q: Måste jag ha Vercel?**  
A: ❌ NEJ, men det är det ENKLASTE valet. Du kan också använda Railway, Render, etc.

**Q: Kan jag ha flera projekt i samma Vercel-konto?**  
A: ✅ JA! Inga problem.

**Q: Vad händer med PDF:erna?**  
A: De 9 färdiga PDF:erna behöver uppladdas första gången (eller vi automatisera med cloud storage). AI-genererade PDF:er skapas automatiskt.

---

## 🆘 HÄLP:

- **Projektet syns inte?** → Kör `vercel` igen
- **DNS fungerar inte?** → Vänta 5-60 min, kontrollera DNS-inställningar
- **PDF:er fungerar inte?** → Kontrollera att OPENAI_API_KEY är satt i Vercel

