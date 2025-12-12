// src/components/ChatWidget.jsx
import React, { useEffect, useRef, useState } from "react";

/**
 * AZTechData ChatWidget
 * Path: src/components/ChatWidget.jsx
 * - Calls /api/ask-llm for human-like replies
 * - Forwards raw messages to /api/send-email (lead capture)
 * - Responsive, mobile-friendly, includes contact form flow
 */

const CONTACT_PHONE = "+91 9284765717";
const CONTACT_EMAIL = "chapanekarhiten2115@gmail.com";

const QUICK_REPLIES = [
          "Tell me about Data Migration",
          "How do you do Cloud setups?",
          "Analytics & Reporting",
          "Predictive AI Models",
          "Contact details",
];

function isContactIntent(text = "") {
          return /\b(contact|call|phone|email|reach|whatsapp|contact me)\b/i.test(text);
}

export default function ChatWidget() {
          const [open, setOpen] = useState(false);
          const [messages, setMessages] = useState([
                    {
                              from: "bot",
                              text:
                                        "👋 Hi — I'm AZTechData assistant. Ask anything about our services: Data Migration, Data Architecture, Clouding, De-Clouding, Analytics, or Predictive AI.",
                    },
          ]);
          const [input, setInput] = useState("");
          const [isTyping, setIsTyping] = useState(false);
          const [showContactForm, setShowContactForm] = useState(false);
          const [contactInfo, setContactInfo] = useState({ name: "", email: "", phone: "" });
          const scrollRef = useRef(null);

          useEffect(() => {
                    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
          }, [messages, isTyping, open]);

          async function forwardToEmail(payload) {
                    try {
                              await fetch("/api/send-email", {
                                        method: "POST",
                                        headers: { "Content-Type": "application/json" },
                                        body: JSON.stringify(payload),
                              });
                    } catch (err) {
                              console.warn("forwardToEmail failed:", err);
                    }
          }

          async function askLLM(userMessage) {
                    try {
                              const res = await fetch("/api/ask-llm", {
                                        method: "POST",
                                        headers: { "Content-Type": "application/json" },
                                        body: JSON.stringify({ message: userMessage, page: window.location.pathname }),
                              });
                              if (!res.ok) {
                                        const text = await res.text();
                                        console.error("ask-llm failed:", text);
                                        return `Sorry — assistant unavailable. Please contact ${CONTACT_EMAIL}`;
                              }
                              const json = await res.json();
                              return json.reply || `Sorry — assistant couldn't produce an answer. Contact ${CONTACT_EMAIL}`;
                    } catch (err) {
                              console.error("askLLM error:", err);
                              return `Sorry — assistant unavailable. Please contact ${CONTACT_EMAIL}`;
                    }
          }

          async function handleUserMessage(rawText) {
                    const text = (rawText || "").trim();
                    if (!text) return;

                    setMessages((m) => [...m, { from: "user", text }]);

                    const lead = {
                              fromName: "Website visitor",
                              fromEmail: null,
                              phone: null,
                              message: text,
                              page: window.location.pathname,
                              timestamp: new Date().toISOString(),
                    };
                    forwardToEmail(lead);

                    if (isContactIntent(text)) {
                              setTimeout(() => {
                                        setMessages((m) => [
                                                  ...m,
                                                  { from: "bot", text: `Sure — if you'd like us to contact you, please share your name and email (or use the form).` },
                                        ]);
                              }, 250);
                              setShowContactForm(true);
                              return;
                    }

                    setIsTyping(true);
                    const reply = await askLLM(text);
                    setIsTyping(false);

                    setMessages((m) => [...m, { from: "bot", text: reply }]);

                    if (/please share your (name|email|contact)|would you like us to contact you\?/i.test(reply)) {
                              setShowContactForm(true);
                    } else {
                              setShowContactForm(false);
                    }
          }

          async function onSubmit(e) {
                    e?.preventDefault();
                    if (!input.trim()) return;
                    const txt = input.trim();
                    setInput("");
                    await handleUserMessage(txt);
          }

          async function onQuickReply(q) {
                    setInput("");
                    await handleUserMessage(q);
          }

          async function handleContactSubmit(e) {
                    e?.preventDefault();
                    const payload = {
                              fromName: contactInfo.name || "Interested visitor",
                              fromEmail: contactInfo.email || null,
                              phone: contactInfo.phone || null,
                              message: "Contact form from chat widget",
                              page: window.location.pathname,
                              timestamp: new Date().toISOString(),
                    };
                    await forwardToEmail(payload);

                    setMessages((m) => [
                              ...m,
                              { from: "user", text: `Please contact me: ${contactInfo.name} / ${contactInfo.email} / ${contactInfo.phone}` },
                    ]);
                    setShowContactForm(false);
                    setContactInfo({ name: "", email: "", phone: "" });

                    setIsTyping(true);
                    const reply = await askLLM(`Contact request: name=${payload.fromName} email=${payload.fromEmail} phone=${payload.phone}`);
                    setIsTyping(false);
                    setMessages((m) => [...m, { from: "bot", text: reply }]);
          }

          function clearChat() {
                    setMessages([
                              {
                                        from: "bot",
                                        text:
                                                  "👋 Hi — I'm AZTechData assistant. Ask anything about our services: Data Migration, Data Architecture, Clouding, De-Clouding, Analytics, or Predictive AI.",
                              },
                    ]);
                    setShowContactForm(false);
                    setContactInfo({ name: "", email: "", phone: "" });
          }

          return (
                    <div style={{ zIndex: 9999 }} className="fixed right-4 bottom-4">
                              <div className="flex flex-col items-end gap-3">
                                        {open && (
                                                  <div className="w-[360px] max-w-[94vw] rounded-xl shadow-lg border bg-white overflow-hidden">
                                                            <div className="flex items-center justify-between px-4 py-3 bg-indigo-600 text-white">
                                                                      <div className="font-semibold">AZTechData Assistant</div>
                                                                      <div className="flex items-center gap-2">
                                                                                <button
                                                                                          onClick={() => {
                                                                                                    clearChat();
                                                                                                    setOpen(false);
                                                                                          }}
                                                                                          aria-label="Close chat"
                                                                                          className="rounded-full p-1 hover:bg-indigo-500/80"
                                                                                >
                                                                                          ✕
                                                                                </button>
                                                                      </div>
                                                            </div>

                                                            <div ref={scrollRef} className="max-h-[62vh] min-h-[120px] overflow-auto px-3 py-3 bg-white">
                                                                      {messages.map((m, i) => (
                                                                                <div key={i} className={`mb-3 flex ${m.from === "bot" ? "justify-start" : "justify-end"}`}>
                                                                                          <div
                                                                                                    className={`rounded-lg py-2 px-3 text-sm max-w-[80%] ${m.from === "bot" ? "bg-slate-100 text-slate-900" : "bg-indigo-600 text-white"
                                                                                                              }`}
                                                                                          >
                                                                                                    {m.text}
                                                                                          </div>
                                                                                </div>
                                                                      ))}

                                                                      {isTyping && (
                                                                                <div className="mb-2 flex justify-start">
                                                                                          <div className="rounded-lg py-2 px-3 text-sm bg-slate-100 text-slate-800">AZTechData is typing…</div>
                                                                                </div>
                                                                      )}
                                                            </div>

                                                            <div className="px-3 pb-3">
                                                                      <div className="mb-2 flex flex-wrap gap-2">
                                                                                {QUICK_REPLIES.map((q) => (
                                                                                          <button key={q} onClick={() => onQuickReply(q)} className="rounded-full border px-3 py-1 text-xs">
                                                                                                    {q}
                                                                                          </button>
                                                                                ))}
                                                                      </div>

                                                                      {showContactForm ? (
                                                                                <form onSubmit={handleContactSubmit} className="flex flex-col gap-2">
                                                                                          <input
                                                                                                    value={contactInfo.name}
                                                                                                    onChange={(e) => setContactInfo((p) => ({ ...p, name: e.target.value }))}
                                                                                                    placeholder="Your name"
                                                                                                    className="rounded-md border px-3 py-2 text-sm outline-none"
                                                                                                    required
                                                                                          />
                                                                                          <input
                                                                                                    type="email"
                                                                                                    value={contactInfo.email}
                                                                                                    onChange={(e) => setContactInfo((p) => ({ ...p, email: e.target.value }))}
                                                                                                    placeholder="Your email"
                                                                                                    className="rounded-md border px-3 py-2 text-sm outline-none"
                                                                                                    required
                                                                                          />
                                                                                          <input
                                                                                                    value={contactInfo.phone}
                                                                                                    onChange={(e) => setContactInfo((p) => ({ ...p, phone: e.target.value }))}
                                                                                                    placeholder="Phone (optional)"
                                                                                                    className="rounded-md border px-3 py-2 text-sm outline-none"
                                                                                          />
                                                                                          <div className="flex gap-2">
                                                                                                    <button type="submit" className="flex-1 rounded-md bg-indigo-600 px-3 py-2 text-sm text-white">
                                                                                                              Send
                                                                                                    </button>
                                                                                                    <button
                                                                                                              type="button"
                                                                                                              onClick={() => {
                                                                                                                        setShowContactForm(false);
                                                                                                              }}
                                                                                                              className="rounded-md border px-3 py-2 text-sm"
                                                                                                    >
                                                                                                              Cancel
                                                                                                    </button>
                                                                                          </div>
                                                                                </form>
                                                                      ) : (
                                                                                <form onSubmit={onSubmit} className="flex items-center gap-2">
                                                                                          <input
                                                                                                    value={input}
                                                                                                    onChange={(e) => setInput(e.target.value)}
                                                                                                    placeholder="Ask about our services or say 'hello'..."
                                                                                                    className="flex-1 rounded-md border px-3 py-2 text-sm outline-none"
                                                                                                    aria-label="Chat input"
                                                                                          />
                                                                                          <button type="submit" className="rounded-md bg-indigo-600 px-3 py-2 text-sm text-white">
                                                                                                    Send
                                                                                          </button>
                                                                                </form>
                                                                      )}

                                                                      <div className="mt-2 text-xs text-slate-500">Only answers about AZTechData services. Off-topic questions receive a short promo & contact info.</div>
                                                            </div>
                                                  </div>
                                        )}

                                        <button
                                                  onClick={() => setOpen((v) => !v)}
                                                  title="Chat with AZTechData"
                                                  className="flex items-center gap-2 rounded-full bg-indigo-600 px-4 py-2 text-sm text-white shadow-lg focus:outline-none"
                                        >
                                                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" className="inline-block">
                                                            <path d="M21 15a2 2 0 0 1-2 2H8l-5 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v10z" stroke="white" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                                                  </svg>
                                                  <span>Chat</span>
                                        </button>
                              </div>
                    </div>
          );
}
