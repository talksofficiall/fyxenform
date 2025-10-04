// Import Firebase (module-based)
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-app.js";
import { getFirestore, collection, addDoc, serverTimestamp } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-firestore.js";

// TODO: Replace with your Firebase config (will set in next step)
const firebaseConfig = {
  apiKey: "AIzaSyDe8o1WrXdeRQd9i5bOIZ4rXYvEcPEOB20",
  authDomain: "fyxenform.firebaseapp.com",
  projectId: "fyxenform",
  storageBucket: "fyxenform.firebasestorage.app",
  messagingSenderId: "773387920209",
  appId: "1:773387920209:web:54429b7587bbfd7a1de970"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// Form
const contactForm = document.getElementById("contactForm");
const statusMsg = document.getElementById("statusMsg");

contactForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  if (!name || !email) {
    statusMsg.textContent = "Please fill in the required fields.";
    return;
  }

  try {
    // Save to Firestore
    await addDoc(collection(db, "fyxen_contacts"), {
      name,
      email,
      message,
      timestamp: serverTimestamp()
    });

    // EmailJS send
    emailjs.send("service_e7cfbih", "template_xbwjuyt", {
      to_name: name,
      to_email: email
    });

    statusMsg.textContent = "Thank you for contacting Fyxen! ✨";
    contactForm.reset();

  } catch (error) {
    console.error("Error:", error);
    statusMsg.textContent = "Something went wrong. Please try again.";
  }
});

// Load EmailJS SDK
(function(){
  emailjs.init("Xve_OER5Nbl8k4e1h"); // Replace in next step
})();
