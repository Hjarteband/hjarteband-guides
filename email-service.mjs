import nodemailer from "nodemailer";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";
import fs from "fs/promises";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Skapa transporter (för Gmail SMTP)
function createTransporter() {
  // Om RESEND_API_KEY finns, använd Resend (bättre för production)
  if (process.env.RESEND_API_KEY) {
    console.log("📧 Använder Resend för e-post");
    return nodemailer.createTransport({
      host: "smtp.resend.com",
      port: 465,
      secure: true,
      auth: {
        user: "resend",
        pass: process.env.RESEND_API_KEY,
      },
    });
  }

  // Om Gmail-inställningar finns
  if (process.env.EMAIL_USER && process.env.EMAIL_PASSWORD) {
    console.log("📧 Använder Gmail SMTP för e-post");
    return nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASSWORD, // Gmail App Password
      },
    });
  }

  // Inga e-postinställningar hittades
  throw new Error(
    "E-postinställningar saknas i .env-filen.\n\n" +
    "Lägg till ANTINGEN:\n" +
    "RESEND_API_KEY=din-resend-nyckel (och EMAIL_FROM=noreply@din-domän.se)\n\n" +
    "ELLER:\n" +
    "EMAIL_USER=ditt-gmail@gmail.com\n" +
    "EMAIL_PASSWORD=ditt-16-tecken-gmail-app-password\n" +
    "EMAIL_FROM=ditt-gmail@gmail.com\n\n" +
    "Se EMAIL_SETUP.md för instruktioner."
  );
}

// Skicka guide via e-post
export async function sendGuideByEmail(email, slug, guideTitle) {
  try {
    const pdfPath = path.join(__dirname, "output", `${slug}.pdf`);

    // Kontrollera att PDF finns
    try {
      await fs.access(pdfPath);
    } catch {
      throw new Error(`PDF hittades inte: ${slug}.pdf`);
    }

    const transporter = createTransporter();

    const mailOptions = {
      from: process.env.EMAIL_FROM || process.env.EMAIL_USER || "hjarteband@example.com",
      to: email,
      subject: `Din Hjärteband-guide: ${guideTitle}`,
      html: `
        <div style="font-family: system-ui, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
          <h2 style="color: #e67a9e;">💗 Hjärteband</h2>
          <p>Hej!</p>
          <p>Tack för att du laddade ner vår guide: <strong>${guideTitle}</strong></p>
          <p>Din guide är bifogad i detta e-post. Vi hoppas att den hjälper dig att bygga trygga band med ditt barn.</p>
          <p>Med vänliga hälsningar,<br>Hjärteband-teamet</p>
        </div>
      `,
      attachments: [
        {
          filename: `${slug}.pdf`,
          path: pdfPath,
        },
      ],
    };

    const info = await transporter.sendMail(mailOptions);
    console.log(`✅ E-post skickad till ${email}:`, info.messageId);
    return { success: true, messageId: info.messageId };
  } catch (error) {
    console.error("Fel vid skickande av e-post:", error);
    throw error;
  }
}

// Skicka anpassad guide via e-post
export async function sendCustomGuideByEmail(email, guideId, guideTitle) {
  try {
    const pdfPath = path.join(__dirname, "output", `${guideId}.pdf`);

    // Vänta lite om PDF:en ännu inte finns (kan vara under generering)
    let attempts = 0;
    while (attempts < 10) {
      try {
        await fs.access(pdfPath);
        break;
      } catch {
        await new Promise((resolve) => setTimeout(resolve, 2000)); // Vänta 2 sekunder
        attempts++;
      }
    }

    try {
      await fs.access(pdfPath);
    } catch {
      throw new Error(`PDF hittades inte: ${guideId}.pdf - guide kan fortfarande genereras`);
    }

    const transporter = createTransporter();

    const mailOptions = {
      from: process.env.EMAIL_FROM || process.env.EMAIL_USER || "hjarteband@example.com",
      to: email,
      subject: `Din anpassade Hjärteband-guide`,
      html: `
        <div style="font-family: system-ui, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
          <h2 style="color: #e67a9e;">💗 Hjärteband</h2>
          <p>Hej!</p>
          <p>Din anpassade guide är nu klar! Vi har skapat en unik guide baserad på den information du gav oss.</p>
          <p>Din guide är bifogad i detta e-post. Vi hoppas att den hjälper dig att bygga trygga band med ditt barn.</p>
          <p>Med vänliga hälsningar,<br>Hjärteband-teamet</p>
        </div>
      `,
      attachments: [
        {
          filename: `${guideId}.pdf`,
          path: pdfPath,
        },
      ],
    };

    const info = await transporter.sendMail(mailOptions);
    console.log(`✅ Anpassad guide skickad till ${email}:`, info.messageId);
    return { success: true, messageId: info.messageId };
  } catch (error) {
    console.error("Fel vid skickande av anpassad guide:", error);
    throw error;
  }
}

