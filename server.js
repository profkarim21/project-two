import express from "express";
import nodemailer from "nodemailer";
import bodyParser from "body-parser";
import cors from "cors";
import dotenv from "dotenv";

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());

// ====== EMAIL CONFIG ======
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "بريدك@gmail.com",   // ✨ غيره لإيميلك
    pass: "app-password",      // ✨ هنا تحط App Password من Gmail
  },
});

// ====== ROUTE ======
app.post("/send", async (req, res) => {
  const { name, email, msg } = req.body;

  try {
    await transporter.sendMail({
      from: email,
      to: "profkvrim@gmail.com", // ✨ الرسالة توصل هنا
      subject: `رسالة جديدة من ${name}`,
      text: `من: ${name}\nالإيميل: ${email}\n\n${msg}`,
    });

    res.json({ success: true, message: "✅ تم إرسال الرسالة بنجاح" });
  } catch (err) {
    console.error("❌ خطأ في الإرسال:", err);
    res.status(500).json({ success: false, message: "❌ فشل الإرسال" });
  }
});

// Start server
app.listen(PORT, () =>
  console.log(`🚀 Server running at http://localhost:${PORT}`)
);
