const { initializeApp, cert } = require("firebase-admin/app");
const { getFirestore } = require("firebase-admin/firestore");

// Service Account
const serviceAccount = require("../FirebaseKey.json");

// Initialize Firebase
const app = initializeApp({
  credential: cert(serviceAccount),
  projectId: serviceAccount.project_id,
});

// Firestore
const db = getFirestore(app);

// Test connection
const dbConn = async () => {
  try {
    await db.collection("users").limit(1).get();
    console.log("Firebase connected ✅");
  } catch (error) {
    console.error("Firebase connection failed ❌", error);
  }
};

dbConn();

module.exports = { db };
