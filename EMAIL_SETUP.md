# 📧 E-post Setup för Hjärteband

För att skicka guider via e-post behöver du konfigurera ett e-postkonto.

## Alternativ 1: Resend (Rekommenderat - Enklast)

Resend är enkelt att använda och har en generös gratis tier.

### Steg:

1. **Gå till:** https://resend.com
2. **Skapa konto** (gratis)
3. **Gå till API Keys** och skapa en ny API-nyckel
4. **Lägg till i `.env`:**
   ```
   RESEND_API_KEY=re_ditt-api-nyckel-här
   EMAIL_FROM=noreply@hjarteband.se
   ```
   OBS: `EMAIL_FROM` måste vara en verifierad domän i Resend (eller använd deras test-domän först)

## Alternativ 2: Gmail SMTP (Gratis för testning)

Enklare att komma igång men mindre professionellt.

### Steg:

1. **Aktivera 2-faktorautentisering** på ditt Gmail-konto
2. **Skapa App Password:**
   - Gå till: https://myaccount.google.com/apppasswords
   - Välj "Mail" och "Other (Custom name)"
   - Ange "Hjärteband"
   - Kopiera lösenordet (16 tecken)
3. **Lägg till i `.env`:**
   ```
   EMAIL_USER=ditt-gmail@gmail.com
   EMAIL_PASSWORD=ditt-16-tecken-app-password
   EMAIL_FROM=ditt-gmail@gmail.com
   ```

## Alternativ 3: Andra e-posttjänster

Du kan också använda:
- SendGrid
- Mailgun
- AWS SES
- Anpassa `email-service.mjs` för ditt val

## Testa e-postfunktionalitet

Efter att du har lagt till dina inställningar i `.env`:

1. Starta om servern:
   ```bash
   npm run dev
   ```

2. Testa att skicka en färdig guide via e-post från startsidan

3. Testa att skapa en anpassad guide (den skickas automatiskt via e-post när den är klar)

## Felsökning

- **Fel: "Invalid login"** - Kontrollera att dina credentials är korrekta
- **Fel: "Domain not verified"** (Resend) - Du måste verifiera din domän eller använd test-domänen
- **E-post kommer inte fram** - Kontrollera spam-mappen

