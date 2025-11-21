import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import fs from "fs/promises";
import dotenv from "dotenv";
import { createCustomGuide } from "./generate-custom-guide.mjs";
import { sendGuideByEmail, sendCustomGuideByEmail } from "./email-service.mjs";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 10000;

// Middleware
app.use(express.json());

// Statiska filer
app.use(express.static(path.join(__dirname, "public")));

// API: Hämta lista över färdiga guider
app.get("/api/guides", async (req, res) => {
  try {
    const topicsPath = path.join(__dirname, "topics.json");
    const topicsContent = await fs.readFile(topicsPath, "utf-8");
    const topics = JSON.parse(topicsContent);

    // Filtrera bara de som har PDF:er
    // I serverless-miljö kanske output/ inte finns, returnera alla guides då
    try {
      const outputDir = path.join(__dirname, "output");
      const files = await fs.readdir(outputDir);
      const pdfFiles = files.filter((f) => f.endsWith(".pdf")).map((f) => f.replace(".pdf", ""));

      const guides = topics
        .filter((topic) => pdfFiles.includes(topic.slug))
        .map((topic) => ({
          slug: topic.slug,
          title: topic.title,
          childAge: topic.childAge,
          situation: topic.situation,
        }));

      res.json(guides);
    } catch (outputError) {
      // Om output/ inte finns, returnera alla guides
      console.log("Output-mapp hittades inte, returnerar alla guides:", outputError.message);
      const guides = topics.map((topic) => ({
        slug: topic.slug,
        title: topic.title,
        childAge: topic.childAge,
        situation: topic.situation,
      }));
      res.json(guides);
    }
  } catch (error) {
    console.error("Fel vid laddning av guider:", error);
    res.status(500).json({ error: "Kunde inte ladda guider", details: error.message });
  }
});

// API: Ladda ner PDF
app.get("/download/:slug", async (req, res) => {
  try {
    const { slug } = req.params;
    const pdfPath = path.join(__dirname, "output", `${slug}.pdf`);

    // Här skulle du normalt kontrollera betalning
    // För nu låter vi alla ladda ner (kan implementera Stripe senare)

    try {
      await fs.access(pdfPath);
      res.setHeader("Content-Type", "application/pdf");
      res.setHeader("Content-Disposition", `attachment; filename="${slug}.pdf"`);
      res.download(pdfPath, `${slug}.pdf`, (err) => {
        if (err) {
          console.error("Fel vid nedladdning:", err);
          if (!res.headersSent) {
            res.status(500).send("Kunde inte ladda ner PDF");
          }
        }
      });
    } catch {
      res.status(404).send("PDF hittades inte");
    }
  } catch (error) {
    console.error("Fel vid nedladdning:", error);
    res.status(500).send("Kunde inte ladda ner PDF");
  }
});

// API: Skicka färdig guide via e-post
app.post("/api/send-guide-email", async (req, res) => {
  try {
    const { email, slug } = req.body;

    if (!email || !email.includes("@")) {
      return res.status(400).json({ error: "Giltig e-postadress krävs" });
    }

    if (!slug) {
      return res.status(400).json({ error: "Guide-slug krävs" });
    }

    // Hitta guide-title
    const topicsPath = path.join(__dirname, "topics.json");
    const topicsContent = await fs.readFile(topicsPath, "utf-8");
    const topics = JSON.parse(topicsContent);
    const topic = topics.find((t) => t.slug === slug);

    if (!topic) {
      return res.status(404).json({ error: "Guide hittades inte" });
    }

    // Skicka e-post
    try {
      await sendGuideByEmail(email, slug, topic.title);
      res.json({
        success: true,
        message: "Guide skickad till din e-post!",
      });
    } catch (emailError) {
      console.error("❌ E-postfel:", emailError.message);
      res.status(500).json({ 
        error: emailError.message || "Kunde inte skicka e-post",
        details: "Kontrollera att e-postinställningar finns i .env-filen (se EMAIL_SETUP.md)"
      });
    }
  } catch (error) {
    console.error("Fel vid skickande av guide via e-post:", error);
    res.status(500).json({ error: error.message || "Kunde inte skicka e-post" });
  }
});

// API: Skapa anpassad guide
app.post("/api/create-custom-guide", async (req, res) => {
  try {
    const { email, childAge, challenges, desiredOutcome, lifeSituation, additionalInfo } = req.body;

    if (!email || !email.includes("@")) {
      return res.status(400).json({ error: "Giltig e-postadress krävs" });
    }

    if (!childAge || !challenges || !desiredOutcome) {
      return res.status(400).json({ error: "Alla obligatoriska fält måste fyllas i" });
    }

    if (!lifeSituation || lifeSituation.length === 0) {
      return res.status(400).json({ error: "Välj minst en livssituation" });
    }

    // Generera unikt ID
    const guideId = `custom-${Date.now()}-${Math.random().toString(36).substring(7)}`;

    // Skapa guide-data
    const guideData = {
      id: guideId,
      email,
      childAge,
      challenges,
      desiredOutcome,
      lifeSituation,
      additionalInfo,
      createdAt: new Date().toISOString(),
    };

    console.log("Skapar anpassad guide:", guideId, "för", email);

    // Skapa guide (asynkront så användaren får svar direkt)
    createCustomGuide(guideData)
      .then(async (result) => {
        // Skicka e-post när guiden är klar
        try {
          await sendCustomGuideByEmail(email, guideId, `Anpassad guide för ${childAge}`);
          console.log(`✅ Anpassad guide skickad till ${email}`);
        } catch (emailError) {
          console.error("Fel vid skickande av anpassad guide via e-post:", emailError);
        }
      })
      .catch((error) => {
        console.error("Fel vid generering av anpassad guide:", error);
      });

    res.json({
      success: true,
      guideId,
      message: "Din guide skapas nu och skickas till din e-post när den är klar.",
    });
  } catch (error) {
    console.error("Fel vid skapande av anpassad guide:", error);
    res.status(500).json({ error: "Kunde inte skapa guide" });
  }
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error("Server error:", err);
  res.status(500).json({ error: "Ett fel uppstod på servern" });
});

// Export app för Vercel serverless functions
export default app;

// Starta server endast om vi kör lokalt (inte i Vercel serverless)
if (!process.env.VERCEL) {
  app.listen(PORT, () => {
    console.log(`🚀 Hjärteband-server körs på port ${PORT}`);
    console.log(`📁 Statiska filer från: ${path.join(__dirname, "public")}`);
    console.log(`🌐 Öppna: http://localhost:${PORT}`);
  });
}

