# 🚀 Deploya till Personligt Konto (Fristående från Team)

Eftersom personliga konton inte alltid syns i Vercel CLI, här är en alternativ metod:

## Metod 1: Via Vercel Dashboard (Rekommenderat)

### Steg:

1. **Gå till:** https://vercel.com/dashboard

2. **Om du ser ett val mellan "Personal" och "Team":**
   - Välj "Personal" eller "Your Account"
   - Skapa nytt projekt där

3. **Om det bara finns teamet:**
   - Vi gör projektet publik i teamet istället (se nedan)

---

## Metod 2: Göra Projektet Publikt i Teamet

Om personligt konto inte är tillgängligt, gör projektet publik i teamet:

### I Vercel Dashboard:

1. **Projekt:** hjarteband-guides
2. **Settings → Deployment Protection**
3. **Scrolla ned** och leta efter:
   - "Password Protection"
   - "Preview Deployment Protection"
   - "Public Access"
4. **Inaktivera** alla skydd

### ELLER i Team Settings:

1. **Klicka på team-namnet** (facilitation-guides-projects)
2. **Team Settings → Deployment Protection**
3. **Inaktivera** "Preview Deployment Protection"
4. Detta gör alla deploymenter publika

---

## Metod 3: CLI med Force Personal Account

Kör detta och välj försiktigt:

```bash
npx vercel
```

**När den frågar om scope:**
- Om du ser BÅDA alternativ (team och personal) → välj personal
- Om du BARA ser teamet → välj teamet men gör projektet publik

---

## Efter Deployment:

### Om projektet är i teamet men publikt:
- ✅ Fungerar fristående
- ✅ Publikt tillgängligt
- ⚠️ Men delar team-inställningar

### Om projektet är på personligt konto:
- ✅ Helt fristående
- ✅ Inga team-inställningar
- ✅ Publikt automatiskt

---

## Testa Deployment:

Efter deployment, testa URL:en:
- Bör vara publik (ingen inloggning krävs)
- Ska visa din sajt direkt

