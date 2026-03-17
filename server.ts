
import express from 'express';
import Stripe from 'stripe';
import cors from 'cors';
import dotenv from 'dotenv';
import admin from 'firebase-admin';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config();

// Load config to get projectId
const configPath = path.join(__dirname, './firebase-applet-config.json');
const firebaseConfig = JSON.parse(fs.readFileSync(configPath, 'utf8'));

admin.initializeApp({
  projectId: firebaseConfig.projectId,
});

const db = admin.firestore();
const auth = admin.auth();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(cors());
  app.use(express.json());

  // Initialize Stripe with Secret Key from environment variables
  const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || 'sk_test_placeholder');

  // Map internal course IDs to Stripe Price IDs
  const COURSE_PRICES = {
    "canva-mastery": "price_1Pxxxxxx",
    "wordpress-course": "price_1Pyyyyyy",
    "web-master": "price_1Pzzzzzz"
  };

  app.post("/api/create-checkout-session", async (req, res) => {
    try {
      const { courseId } = req.body;
      const priceId = COURSE_PRICES[courseId as keyof typeof COURSE_PRICES] || COURSE_PRICES['canva-mastery']; 

      const session = await stripe.checkout.sessions.create({
        mode: "payment",
        payment_method_types: ["card"],
        line_items: [
          {
            price: priceId,
            quantity: 1,
          },
        ],
        success_url: `${req.headers.origin}/#/payment-success?course=${courseId}`,
        cancel_url: `${req.headers.origin}/#/subscribe`,
      });

      res.json({ url: session.url });
    } catch (err: any) {
      console.error("Stripe Error:", err.message);
      res.status(500).json({ error: err.message });
    }
  });

  app.get("/api/admin/local-students", async (req, res) => {
    try {
      const studentsPath = path.join(__dirname, './students_data.json');
      const students = JSON.parse(fs.readFileSync(studentsPath, 'utf8'));
      res.json(students);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.post("/api/admin/import-initial-students", async (req, res) => {
    try {
      const studentsPath = path.join(__dirname, './students_data.json');
      const students = JSON.parse(fs.readFileSync(studentsPath, 'utf8'));
      const results = [];
      for (const student of students) {
        const existing = await db.collection("users")
          .where("student_code", "==", student.student_code)
          .get();

        if (!existing.empty) {
          results.push({ code: student.student_code, status: "skipped", reason: "already exists" });
          continue;
        }

        let userRecord;
        try {
          userRecord = await auth.getUserByEmail(student.email);
        } catch (authError) {
          userRecord = await auth.createUser({
            email: student.email,
            password: "W@nky2026",
            displayName: student.full_name,
          });
        }

        await db.collection("users").doc(userRecord.uid).set({
          uid: userRecord.uid,
          email: student.email,
          full_name: student.full_name,
          role: "student",
          student_code: student.student_code,
          pin: student.pin,
          course_code: student.course_code || "INF-001",
          avatar_url: "",
          created_at: admin.firestore.FieldValue.serverTimestamp(),
        });

        results.push({ code: student.student_code, status: "created" });
      }
      res.json({ message: "Initial students import completed", results });
    } catch (error: any) {
      console.error("Import Error:", error.message);
      res.status(500).json({ error: error.message });
    }
  });

  app.post("/api/admin/create-remaining-students", async (req, res) => {
    try {
      const results = [];
      for (let i = 14; i <= 100; i++) {
        const suffix = String(i).padStart(4, "0");
        const code = `WA-INF-2025-${suffix}`;
        const pin = suffix;
        const email = `wa-inf-2025-${suffix}@wankyacademy.com`;

        const existing = await db.collection("users")
          .where("student_code", "==", code)
          .get();

        if (!existing.empty) {
          results.push({ code, status: "skipped", reason: "already exists" });
          continue;
        }

        let userRecord;
        try {
          userRecord = await auth.getUserByEmail(email);
        } catch (authError) {
          userRecord = await auth.createUser({
            email: email,
            password: "W@nky2026",
            displayName: `Student ${suffix}`,
          });
        }

        await db.collection("users").doc(userRecord.uid).set({
          uid: userRecord.uid,
          email: email,
          full_name: `Student ${suffix}`,
          role: "student",
          student_code: code,
          pin: pin,
          course_code: "INF-001",
          avatar_url: "",
          created_at: admin.firestore.FieldValue.serverTimestamp(),
        });

        results.push({ code, status: "created" });
      }
      res.json({ message: "Remaining students created successfully", results });
    } catch (error: any) {
      console.error("Migration Error:", error.message);
      res.status(500).json({ error: error.message });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
