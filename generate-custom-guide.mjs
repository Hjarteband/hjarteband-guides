import fs from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";
import dotenv from "dotenv";
import { marked } from "marked";
import { OpenAI } from "openai";
import puppeteer from "puppeteer";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Logging
function log(message) {
  const timestamp = new Date().toLocaleTimeString("sv-SE");
  console.log(`[${timestamp}] ${message}`);
}

function logError(message, error) {
  const timestamp = new Date().toLocaleTimeString("sv-SE");
  console.error(`[${timestamp}] ❌ ${message}`);
  if (error) {
    console.error(`   Detaljer: ${error.message}`);
  }
}

export async function createCustomGuide(guideData) {
  try {
    log(`🚀 Startar generering av anpassad guide: ${guideData.id}`);

    // Kontrollera API-nyckel
    if (!process.env.OPENAI_API_KEY) {
      throw new Error("OPENAI_API_KEY saknas i .env-filen");
    }

    // Se till att output-mappen finns
    const outputDir = path.join(__dirname, "output");
    await fs.mkdir(outputDir, { recursive: true });

    // Läs template
    const templatePath = path.join(__dirname, "template.html");
    const template = await fs.readFile(templatePath, "utf-8");

    // Initiera OpenAI
    const openai = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
    });

    // Bygg livssituation-text
    const lifeSituationText = guideData.lifeSituation.join(", ");
    const lifeSituationContext = guideData.lifeSituation.map((situation) => {
      switch (situation) {
        case "syskon":
          return "Barnet har syskon, vilket kan göra det svårare att ha långa stunder egentid, men det finns sätt att bygga trygghet och närhet ändå.";
        case "ensamstående":
          return "Föräldern är ensamstående, vilket kan innebära mer press och behov av effektiva strategier.";
        case "skilsmässa":
          return "Familjen är skild/separerad, vilket kan skapa extra emotionell stress för barnet.";
        case "stress":
          return "Det finns mycket stress hemma, vilket kan påverka barnets trygghet och känslomässiga välmående.";
        case "flyttat":
          return "Familjen har nyligen flyttat, vilket kan skapa osäkerhet och behov av extra trygghet.";
        default:
          return situation;
      }
    }).join(" ");

    // Generera innehåll med OpenAI
    log("   🤖 Anropar OpenAI API för att generera innehåll...");
    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content:
            "Du är en empatisk expert på föräldraskap och barns utveckling, grundad i anknytningsteori och evidensbaserad forskning. Du skriver varma, stödjande och praktiska guider för föräldrar. Dina råd är alltid kopplade till forskning om trygghet, närhet, närvaro, självkärlek och connection. Använd Markdown-formatering med rubriker (h2, h3), punktlistor och paragraftexter.",
        },
        {
          role: "user",
          content: `Skriv en anpassad guide för en förälder. Guiden ska vara skräddarsydd för deras specifika situation:

**Barnets ålder:** ${guideData.childAge}

**Utmaningar och beteenden:**
${guideData.challenges}

**Önskad utveckling/upplevelse:**
${guideData.desiredOutcome}

**Livssituation:**
${lifeSituationContext}

${guideData.additionalInfo ? `**Ytterligare information:**\n${guideData.additionalInfo}` : ""}

**Viktiga krav för guiden:**
- Guiden måste vara direkt eller indirekt kopplad till forskning om trygg anknytning, emotionell utveckling och psykisk hälsa
- Fokusera på att bygga trygghet, närhet, närvaro, självkärlek och connection
- Ta hänsyn till livssituationen (t.ex. om barnet har syskon, ge konkreta tips för hur man bygger trygghet trots mindre egentid)

**Guiden MÅSTE innehålla:**

1. **Kort inledning** (max 2-3 paragrafer) - förståelse och sammanhang
2. **Praktiska övningar** - konkreta övningar föräldern kan göra med sitt barn baserat på deras specifika situation
3. **Frågor att ställa** - exempel på frågor som hjälper föräldern förstå barnet
4. **Sätt att bemöta olika svar** - konkreta exempel på hur man svarar på olika typer av svar från barnet
5. **Steg-för-steg-handlingsplan** - konkreta steg föräldern kan ta, anpassad till deras livssituation
6. **Veckoutmaning** - en konkret utmaning föräldern kan ta på sig under en vecka
7. **Att fira framgångar** - hur man märker och firar små framgångar
8. **Konkreta exempel** - verkliga situationer baserat på deras specifika utmaningar och hur man hanterar dem

VIKTIGT:
- Minska på generell teori - fokusera på PRAKTISKA verktyg anpassade för deras barn och situation
- Var mycket konkret med exempel: "När ditt barn säger X, försök Y..."
- Inkludera 2-3 specifika övningar som förälder kan göra
- Ge exempel på frågor och möjliga svar från barnet + hur man bemöter dem
- Varm och stödjande ton
- Längd: ca 2500-3000 ord (mer detaljerad och anpassad än färdiga guider)
- Inkludera referenser till forskning där det är relevant

Använd Markdown-formatering med rubriker (h2, h3), punktlistor och paragraftexter.`,
        },
      ],
      temperature: 0.7,
    });

    const markdownContent = completion.choices[0].message.content;
    log("   ✅ Innehåll genererat från OpenAI");

    // Konvertera Markdown till HTML
    const htmlContent = marked(markdownContent);
    log("   ✅ Markdown konverterad till HTML");

    // Skapa titel och tagline
    const title = `Anpassad guide för ${guideData.childAge}`;
    const tagline = `Skräddarsydd för din familjes situation · ${guideData.challenges.substring(0, 60)}...`;

    // Fyll i template
    let finalHtml = template
      .replace(/\{\{TITLE\}\}/g, title)
      .replace(/\{\{TAGLINE\}\}/g, tagline)
      .replace(/\{\{CONTENT\}\}/g, htmlContent);

    // Generera PDF
    log("   📄 Genererar PDF...");
    const browser = await puppeteer.launch({
      headless: true,
      args: ["--no-sandbox", "--disable-setuid-sandbox"],
    });
    const page = await browser.newPage();
    await page.setContent(finalHtml, { waitUntil: "networkidle0" });

    const pdfPath = path.join(outputDir, `${guideData.id}.pdf`);
    await page.pdf({
      path: pdfPath,
      format: "A4",
      printBackground: true,
      margin: {
        top: "25mm",
        right: "25mm",
        bottom: "25mm",
        left: "25mm",
      },
    });

    await browser.close();
    log(`   ✅ PDF skapad: ${pdfPath}`);

    // Spara guide-data för framtida referens (valfritt)
    const dataPath = path.join(outputDir, `${guideData.id}.json`);
    await fs.writeFile(dataPath, JSON.stringify(guideData, null, 2), "utf-8");

    return { success: true, pdfPath, guideId: guideData.id };
  } catch (error) {
    logError("Fel vid generering av anpassad guide", error);
    throw error;
  }
}

// Om scriptet körs direkt (för testning)
if (import.meta.url === `file://${process.argv[1]}`) {
  const testData = {
    id: "test-custom-guide",
    childAge: "3-6 år",
    challenges: "Barnet har svårt att hantera känslor vid övergångar",
    desiredOutcome: "Mer trygghet och lugnare övergångar",
    lifeSituation: ["syskon", "stress"],
    additionalInfo: "Testguide",
  };

  createCustomGuide(testData)
    .then((result) => {
      console.log("✅ Testguide skapad:", result);
    })
    .catch((error) => {
      console.error("❌ Fel:", error);
    });
}

