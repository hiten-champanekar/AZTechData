// src/components/Footer.jsx
import React from "react";
import ChatWidget from "./ChatWidget";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="mt-auto border-t bg-slate-50">
      <ChatWidget />
      <div className="container mx-auto px-4 py-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between text-sm text-slate-600">
          <div>© {year} AZTechData. All rights reserved.</div>
          <div>Contact: +91 9284765717 • champanekarhiten2115@gmail.com</div>
        </div>
      </div>
    </footer>
  );
}
