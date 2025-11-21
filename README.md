# 💗 Hjärteband – Föräldraguider

Automatisk PDF-generator för evidensbaserade föräldraguider som stärker trygghet, närhet och psykisk hälsa.

## 🚀 Kom igång

### Installation

```bash
npm install
```

### Konfiguration

Skapa en `.env`-fil i root-mappen:

```
OPENAI_API_KEY=din-api-nyckel-här
```

### Generera färdiga guider

```bash
npm start
```

Detta genererar PDF:er för alla topics i `topics.json` och sparar dem i `output/`-mappen.

### Starta webbplatsen

```bash
npm run dev
```

Öppna sedan http://localhost:3000 i din webbläsare.

## 📁 Projektstruktur

```
hjarteband-guides/
├── public/                 # Webbplats (HTML/CSS/JS)
│   ├── index.html         # Startsida
│   ├── anpassad.html      # Formulär för anpassade guider
│   ├── om.html            # Om Hjärteband-sida
│   ├── style.css          # Stilark med turkosa och rosalila färger
│   └── app.js             # Frontend JavaScript
├── output/                # Genererade PDF:er
├── generate-guides.mjs    # Script för att generera färdiga guider
├── generate-custom-guide.mjs  # Script för anpassade guider
├── server.mjs             # Express-server för webbplatsen
├── template.html          # PDF-template (turkosa och rosalila)
└── topics.json            # Färdiga guide-ämnen
```

## 🎨 Design

Projektet använder turkosa och rosalila pastellfärger:

- **Rosalila:** `#e67a9e` (primär), `#fce7f3` (ljus), `#fdf2f8` (ljusare)
- **Turkosa:** `#7dd3fc` (primär), `#e0f2fe` (ljus), `#f0f9ff` (ljusare)

## 📚 Funktioner

### Färdiga guider (79 kr)

Automatiskt genererade PDF:er om vanliga föräldrautmaningar. Färdiga att ladda ner direkt.

### Anpassade guider (159 kr)

AI-genererade guider skräddarsydda för just din familjes situation baserat på:

- Barnets ålder
- Utmaningar och beteenden
- Önskad utveckling/upplevelse
- Livssituation (syskon, skilsmässa, stress, etc.)

## 🔧 Utveckling

### Lägg till fler färdiga guider

Redigera `topics.json` och lägg till nya topics. Kör sedan `npm start` för att generera PDF:er.

### Anpassa design

Redigera `template.html` för PDF-design eller `public/style.css` för webbplatsens design.

## 📝 Noteringar

- PDF:erna genereras med Puppeteer från HTML
- Innehållet genereras med OpenAI API (gpt-4o-mini)
- Markdown konverteras till HTML med `marked`
- Webbplatsen använder Express för API-endpoints

## 🔒 Betalning

Betalningsintegration (t.ex. Stripe) kan läggas till i:
- `server.mjs` (för download-endpoint)
- `public/anpassad.js` (för anpassade guider)

## 📄 Licens

ISC

