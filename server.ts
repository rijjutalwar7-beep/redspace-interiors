import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // In-memory database for leads
  const leads: any[] = [];

  // API Routes
  app.post("/api/leads", (req, res) => {
    const data = req.body;
    
    // 1. Save lead in database
    const newLead = { ...data, id: Date.now(), createdAt: new Date() };
    leads.push(newLead);
    
    // 2. Send notification email to nasimmk@zohomail.in
    console.log(`\n==========================================`);
    console.log(`📧 NEW EMAIL NOTIFICATION`);
    console.log(`To: nasimmk@zohomail.in`);
    console.log(`Subject: New Lead from Redspace Interiors Website`);
    console.log(`------------------------------------------`);
    console.log(`Name:   ${data.name}`);
    console.log(`Phone:  ${data.phone}`);
    console.log(`Email:  ${data.email || 'N/A'}`);
    console.log(`Prop:   ${data.propertyType || 'N/A'}`);
    console.log(`Loc:    ${data.location}`);
    console.log(`Budget: ${data.budget || 'N/A'}`);
    console.log(`Srvcs:  ${data.services || 'N/A'}`);
    console.log(`Msg:    ${data.message || 'N/A'}`);
    console.log(`==========================================\n`);

    // 3. Return success
    res.json({ 
      success: true, 
      message: "Thank you for contacting Redspace Interiors. Our design expert will contact you within 24 hours." 
    });
  });

  app.get("/api/health", (req, res) => {
    res.json({ status: "ok" });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    // For Express 4
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
