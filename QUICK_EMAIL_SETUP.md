# 🚀 Snabbguide: Sätt upp e-post på 2 minuter

## Problem: E-post fungerar inte
Detta beror på att e-postinställningar saknas i `.env`-filen.

## Lösning: Välj ett alternativ nedan

---

## ⚡ ALTERNATIV 1: Gmail (Snabbast för testning)

### Steg:

1. **Aktivera 2-faktorautentisering** på ditt Gmail-konto
   - Gå till: https://myaccount.google.com/security
   - Aktivera "2-Step Verification" om det inte redan är aktiverat

2. **Skapa App Password:**
   - Gå till: https://myaccount.google.com/apppasswords
   - Välj "Mail" och "Other (Custom name)"
   - Skriv "Hjärteband"
   - Klicka "Generate"
   - **Kopiera 16-teckens lösenordet** (sparas bara en gång!)

3. **Lägg till i `.env`-filen:**
   ```
   EMAIL_USER=ditt-gmail@gmail.com
   EMAIL_PASSWORD=xxxx xxxx xxxx xxxx
   EMAIL_FROM=ditt-gmail@gmail.com
   ```
   OBS: Ta bort mellanslagen i lösenordet (det är ett 16-teckens ord)

4. **Starta om servern:**
   ```bash
   npm run dev
   ```

✅ **Klart!** Testa nu att skicka en guide via e-post.

---

## ⚡ ALTERNATIV 2: Resend (Bättre för production)

### Steg:

1. **Gå till:** https://resend.com
2. **Skapa konto** (gratis)
3. **Gå till API Keys** och klicka "Create API Key"
4. **Kopiera API-nyckeln** (börjar med `re_`)
5. **Lägg till i `.env`:**
   ```
   RESEND_API_KEY=re_din-api-nyckel-här
   EMAIL_FROM=onboarding@resend.dev
   ```
   OBS: För production behöver du verifiera din egen domän, men för test kan du använda `onboarding@resend.dev`

6. **Starta om servern:**
   ```bash
   npm run dev
   ```

✅ **Klart!** Testa nu att skicka en guide via e-post.

---

## 🔍 Felsökning

### Fel: "E-postinställningar saknas"
→ Lägg till inställningar i `.env` enligt ovan

### Fel: "Invalid login" (Gmail)
→ Kontrollera att:
- Du använder App Password (inte ditt vanliga lösenord)
- 2-faktorautentisering är aktiverat
- Lösenordet har inga mellanslag

### Fel: "Domain not verified" (Resend)
→ Använd `onboarding@resend.dev` för testning, eller verifiera din domän för production

### E-post kommer inte fram
→ Kontrollera spam-mappen
→ Kontrollera serverns loggar för felmeddelanden

---

## 📝 Testa e-postfunktionalitet

1. **Öppna:** http://localhost:3000
2. **Testa färdiga guider:**
   - Ange din e-post i fältet
   - Klicka "Skicka till e-post"
3. **Testa anpassad guide:**
   - Fyll i formuläret med din e-post
   - Skapa guide (skickas automatiskt när den är klar)

---

## ⚠️ Viktigt

- **ALDRIG commit:a `.env` till git!** (finns redan i .gitignore)
- **Testa alltid först** med din egen e-postadress
- **Kontrollera spam-mappen** om e-post inte kommer fram

