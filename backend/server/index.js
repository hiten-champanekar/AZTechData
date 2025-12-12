// backend/server/index.js
require("dotenv").config();
const express = require("express");
const cors = require("cors");
const nodemailer = require("nodemailer");
const rateLimit = require("express-rate-limit");

// Use the new OpenAI client (CommonJS)
const OpenAI = require("openai");

const app = express();
app.use(express.json());

app.use(
          cors({
                    origin: process.env.CORS_ORIGIN || "http://localhost:5173",
          })
);

const limiter = rateLimit({
          windowMs: 60 * 1000, // 1 minute
          max: 40,
});
app.use(limiter);

// Configure Nodemailer transporter
const transporter = nodemailer.createTransport({
          host: process.env.SMTP_HOST,
          port: parseInt(process.env.SMTP_PORT || "587", 10),
          secure: process.env.SMTP_SECURE === "true",
          auth: {
                    user: process.env.SMTP_USER,
                    pass: process.env.SMTP_PASS,
          },
});

// Initialize OpenAI client (new style)
const openai = new OpenAI({
          apiKey: process.env.OPENAI_API_KEY,
});

// Canonical AZTechData services (keeps responses consistent)
const AZSERVICES = [
          {
                    id: "migration",
                    title: "Data Migration Solutions",
                    desc:
                              "Moving data securely between systems, platforms, and storage — includes mapping, validation, and low-downtime migration strategies.",
          },
          {
                    id: "architecture",
                    title: "Data Architecture Solutions",
                    desc: "Design of scalable, secure data systems and warehouses including data modeling, streaming, and governance.",
          },
          {
                    id: "clouding",
                    title: "Clouding Solutions",
                    desc: "Cloud strategy, setup and management on AWS, Azure and GCP — infra, cost, security and operations.",
          },
          {
                    id: "declouding",
                    title: "De-Clouding Solutions",
                    desc: "Cloud-to-on-prem migrations and hybrid architectures; DR and networking for on-prem deployments.",
          },
          {
                    id: "analytics",
                    title: "Analytics & Reporting",
                    desc: "BI dashboards, KPI definition, and real-time analytics (Power BI, Tableau, Looker).",
          },
          {
                    id: "predictive",
                    title: "Predictive AI Models",
                    desc: "Forecasting, classification, NLP, CV and model deployment with MLOps best practices.",
          },
];

// Endpoint: forward raw messages to your email (leads)
app.post("/api/send-email", async (req, res) => {
          try {
                    const { fromName, fromEmail, phone, message, page, timestamp } = req.body || {};
                    const mailOptions = {
                              from: `"AZTechData Website" <${process.env.FROM_EMAIL || "no-reply@aztechdata.local"}>`,
                              to: process.env.TO_EMAIL || "chapanekarhiten2115@gmail.com",
                              subject: `Website Chat / Lead — ${fromName || "Visitor"}`,
                              text: [
                                        `From: ${fromName || "Visitor"}`,
                                        `Email: ${fromEmail || "Not provided"}`,
                                        `Phone: ${phone || "Not provided"}`,
                                        `Page: ${page || "unknown"}`,
                                        `Time: ${timestamp || new Date().toISOString()}`,
                                        "",
                                        "Message:",
                                        message || "[empty]",
                              ].join("\n"),
                    };

                    await transporter.sendMail(mailOptions);
                    return res.json({ ok: true });
          } catch (err) {
                    console.error("send-email error:", err);
                    return res.status(500).json({ ok: false, error: err.message });
          }
});

// Endpoint: ask the LLM (server enforces constraints)
app.post("/api/ask-llm", async (req, res) => {
          try {
                    const { message, page } = req.body || {};
                    if (!message || typeof message !== "string") {
                              return res.status(400).json({ error: "message required" });
                    }

                    // Strict system prompt — instruct model to only answer about AZTechData
                    const systemPrompt = `
You are the official AZTechData virtual assistant. Only answer questions about AZTechData and its services.
AZTechData provides these services (use these descriptions when asked):
${AZSERVICES.map((s) => `- ${s.title}: ${s.desc}`).join("\n")}

Rules:
1) Answer ONLY about AZTechData and the services above. If the user asks anything else, respond with one short promotional sentence (max 2 sentences) advertising AZTechData and invite the user to ask about the company's services or contact the company: "That question is outside AZTechData's services. AZTechData helps with Data Migration, Data Architecture, Clouding, De-Clouding, Analytics, and Predictive AI — call +91 9284765717 or email champanekarhiten2115@gmail.com."
2) When asked about a service, reply humanely in 2–6 sentences: value, common deliverables, next step (call/email).
3) Do NOT invent case studies/pricing/client names. If asked for case studies, say to contact us for case studies.
4) If user requests contact, instruct to collect name & email and the client will forward the lead.
5) Keep replies concise and professional.
`;

                    // Few-shot examples to shape behavior
                    const messages = [
                              { role: "system", content: systemPrompt },
                              { role: "user", content: "hi" },
                              {
                                        role: "assistant",
                                        content:
                                                  "Hello! 👋 I'm AZTechData's assistant. I can help with Data Migration, Data Architecture, Clouding, De-Clouding, Analytics & Predictive AI. How can I help you today?",
                              },
                              { role: "user", content: "Tell me about data migration" },
                              {
                                        role: "assistant",
                                        content:
                                                  "Data Migration Solutions: We move data securely between systems and platforms with mapping, validation, and strategies for minimal downtime. We handle DB migrations, ETL migrations, and cloud onboarding. For a quote, share source/target details or call +91 9284765717.",
                              },
                              { role: "user", content: "What's the weather tomorrow?" },
                              {
                                        role: "assistant",
                                        content:
                                                  "That question is outside AZTechData's services. AZTechData helps with Data Migration, Data Architecture, Clouding, De-Clouding, Analytics, and Predictive AI — call +91 9284765717 or email champanekarhiten2115@gmail.com.",
                              },
                              { role: "user", content: `Page: ${page || "unknown"}\nUser: ${message}` },
                    ];

                    // Call the OpenAI Chat Completions (new SDK)
                    const model = process.env.OPENAI_MODEL || "gpt-4o-mini";
                    const completion = await openai.chat.completions.create({
                              model,
                              messages,
                              max_tokens: 350,
                              temperature: 0.2,
                    });

                    const reply =
                              completion &&
                                        Array.isArray(completion.choices) &&
                                        completion.choices[0] &&
                                        completion.choices[0].message &&
                                        completion.choices[0].message.content
                                        ? completion.choices[0].message.content
                                        : "Sorry, I'm having trouble answering right now.";

                    // Basic post-check for disallowed topics -> replace with promo
                    const lower = reply.toLowerCase();
                    const disallowed = ["politics", "sex", "weapon", "illegal", "diagnose", "medical"];
                    if (disallowed.some((w) => lower.includes(w))) {
                              const promo = `That question is outside AZTechData's services. AZTechData helps with Data Migration, Data Architecture, Clouding, De-Clouding, Analytics, and Predictive AI — call +91 9284765717 or email champanekarhiten2115@gmail.com.`;
                              return res.json({ reply: promo });
                    }

                    return res.json({ reply });
          } catch (err) {
                    console.error("ask-llm error:", err?.response?.data || err.message || err);
                    return res.status(500).json({ error: "LLM call failed" });
          }
});

app.get("/api/health", (req, res) => res.json({ ok: true }));

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`Server running on ${PORT}`));
