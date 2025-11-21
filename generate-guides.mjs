import fs from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";
import dotenv from "dotenv";
import { marked } from "marked";
import { OpenAI } from "openai";
import puppeteer from "puppeteer";

// Ladda .env-filer
dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Logging-funktioner
function log(message) {
  const timestamp = new Date().toLocaleTimeString("sv-SE");
  console.log(`[${timestamp}] ${message}`);
}

function logError(message, error) {
  const timestamp = new Date().toLocaleTimeString("sv-SE");
  console.error(`[${timestamp}] ❌ ${message}`);
  if (error) {
    console.error(`   Detaljer: ${error.message}`);
    if (error.stack) {
      console.error(`   Stack: ${error.stack.split("\n").slice(0, 3).join("\n")}`);
    }
  }
}

// Huvudfunktion
async function main() {
  try {
    log("🚀 Startar Hjärteband-generatorn…");

    // 1. Kontrollera att API-nyckel finns
    if (!process.env.OPENAI_API_KEY || process.env.OPENAI_API_KEY.trim() === "") {
      throw new Error(
        "OPENAI_API_KEY saknas eller är tom i .env-filen.\n" +
        "Lägg till din API-nyckel i .env:\n" +
        "OPENAI_API_KEY=sk-admin-sk_din-hela-nyckel-här\n" +
        "OBS: Inga mellanslag, inga citattecken, hela nyckeln efter ="
      );
    }
    
    log(`✅ API-nyckel hittad (längd: ${process.env.OPENAI_API_KEY.length} tecken)`);

    // 2. Se till att output-mappen finns
    const outputDir = path.join(__dirname, "output");
    await fs.mkdir(outputDir, { recursive: true });
    log("✅ Output-mapp kontrollerad");

    // 3. Läs topics.json
    const topicsPath = path.join(__dirname, "topics.json");
    let topics;
    try {
      const topicsContent = await fs.readFile(topicsPath, "utf-8");
      topics = JSON.parse(topicsContent);
      log(`✅ Läst ${topics.length} ämnen från topics.json`);
    } catch (error) {
      throw new Error(`Kunde inte läsa topics.json: ${error.message}`);
    }

    // 4. Läs template.html
    const templatePath = path.join(__dirname, "template.html");
    let template;
    try {
      template = await fs.readFile(templatePath, "utf-8");
      log("✅ Template.html läst");
    } catch (error) {
      throw new Error(`Kunde inte läsa template.html: ${error.message}`);
    }

    // 5. Initiera OpenAI
    const openai = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
    });
    log("✅ OpenAI-klient initierad");

    // 6. Initiera Puppeteer
    log("📄 Startar Puppeteer...");
    const browser = await puppeteer.launch({
      headless: true,
      args: ["--no-sandbox", "--disable-setuid-sandbox"],
    });
    const page = await browser.newPage();
    page.setDefaultNavigationTimeout(60000); // 60 sekunder timeout
    page.setDefaultTimeout(60000);
    log("✅ Puppeteer startad");

    // 7. Generera guide för varje topic
    for (const topic of topics) {
      try {
        log(`\n📝 Genererar guide för: ${topic.title}`);

        // Generera innehåll med OpenAI
        log("   🤖 Anropar OpenAI API...");
        const completion = await openai.chat.completions.create({
          model: "gpt-4o-mini",
          messages: [
            {
              role: "system",
              content:
                "Du är en empatisk expert på föräldraskap och barns utveckling. Du skriver varma, stödjande och praktiska guider för föräldrar. Använd Markdown-formatering med rubriker, punkter och paragraftexter.",
            },
            {
              role: "user",
              content: `Skriv en praktisk, steg-för-steg guide för föräldrar om: "${topic.title}"

Barnets ålder: ${topic.childAge}
Situation: ${topic.situation}
Målgrupp: ${topic.targetParent}

Guiden MÅSTE innehålla:

1. **Kort inledning** (max 2-3 paragrafer) - förståelse och sammanhang
2. **Praktiska övningar** - konkreta övningar föräldern kan göra med sitt barn
3. **Frågor att ställa** - exempel på frågor som hjälper föräldern förstå barnet
4. **Sätt att bemöta olika svar** - konkreta exempel på hur man svarar på olika typer av svar från barnet
5. **Steg-för-steg-handlingsplan** - konkreta steg föräldern kan ta
6. **Veckoutmaning** - en konkret utmaning föräldern kan ta på sig under en vecka
7. **Att fira framgångar** - hur man märker och firar små framgångar
8. **Konkreta exempel** - verkliga situationer och hur man hanterar dem

VIKTIGT:
- Minska på generell teori - fokusera på PRAKTISKA verktyg
- Var mycket konkret med exempel: "När ditt barn säger X, försök Y..."
- Inkludera 2-3 specifika övningar som förälder kan göra
- Ge exempel på frågor och möjliga svar från barnet + hur man bemöter dem
- Längd: ca 2000-2500 ord
- Varm och stödjande ton, byggd på evidensbaserad forskning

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

        // Skapa tagline
        const tagline = `För ${topic.childAge} · ${topic.situation}`;

        // Fyll i template
        let finalHtml = template
          .replace(/\{\{TITLE\}\}/g, topic.title)
          .replace(/\{\{TAGLINE\}\}/g, tagline)
          .replace(/\{\{CONTENT\}\}/g, htmlContent);

        log("   ✅ Template ifylld");

        // Generera PDF med Puppeteer
        log("   📄 Genererar PDF...");
        await page.setContent(finalHtml, { 
          waitUntil: "domcontentloaded",
          timeout: 60000 
        });

        // Vänta lite extra för att säkerställa att allt är renderat
        await new Promise(resolve => setTimeout(resolve, 500));

        const pdfPath = path.join(outputDir, `${topic.slug}.pdf`);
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
          timeout: 60000,
        });

        log(`   ✅ PDF skapad: ${pdfPath}`);
      } catch (error) {
        logError(`Fel vid generering av guide för ${topic.title}`, error);
        // Fortsätt med nästa topic
      }
    }

    // 8. Stäng browser
    await browser.close();
    log("✅ Puppeteer stängd");

    // 9. Lista genererade PDF-filer
    log("\n📋 Genererade PDF-filer:");
    const files = await fs.readdir(outputDir);
    const pdfFiles = files.filter((f) => f.endsWith(".pdf"));
    if (pdfFiles.length === 0) {
      log("   ⚠️  Inga PDF-filer hittades");
    } else {
      pdfFiles.forEach((file) => {
        log(`   ✅ ${file}`);
      });
    }

    log("\n🎉 Alla guider genererade utan fel!");
    log(`   Totalt: ${pdfFiles.length} PDF-fil(er) i output/`);
  } catch (error) {
    logError("Kritiskt fel i huvudprogrammet", error);
    process.exit(1);
  }
}

// Kör huvudprogrammet
main();

