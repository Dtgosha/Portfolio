import { initializeApp } from "https://www.gstatic.com/firebasejs/10.8.1/firebase-app.js";
import { getFirestore, doc, getDoc, setDoc } from "https://www.gstatic.com/firebasejs/10.8.1/firebase-firestore.js";
import { getAuth, signInWithEmailAndPassword, onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/10.8.1/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyACG0Q3fzXv_nKoc1Nq0aeG_OoF8-f4B0o",
  authDomain: "truthmerch11-3235d.firebaseapp.com",
  projectId: "truthmerch11-3235d",
  storageBucket: "truthmerch11-3235d.firebasestorage.app",
  messagingSenderId: "863668548593",
  appId: "1:863668548593:web:cae3a3e4974c97fe5f0a50"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);
export const signIn = signInWithEmailAndPassword;
export const fbSignOut = signOut;
export const onAuth = onAuthStateChanged;

// Default Data for the Portfolio

const defaultData = {
    settings: {
        pursuing: {
            title: "Object Detection Pipeline",
            isActive: true
        },
        contact: {
            linkedin: "https://linkedin.com/in/denzeltgosha",
            meta: "#"
        }
    },
    projects: [
        {
            id: 1,
            title: "Project Alpha",
            description: "An innovative mechatronics system designed for automated assembly. Exploring the integration of hardware sensors and backend pipelines.",
            link: "#"
        },
        {
            id: 2,
            title: "Neuro Synth",
            description: "Machine learning application leveraging early-stage neural networks to predict hardware failures in real-time.",
            link: "#"
        },
        {
            id: 3,
            title: "PanAfrican Hub",
            description: "A digital community platform built to foster collaboration among intra-African tech startups.",
            link: "#"
        },
        {
            id: 4,
            title: "Eco-Bot 3.0",
            description: "Environmental monitoring drone deployed in urban areas for tracking pollution. Features custom PCB designs.",
            link: "#"
        },
        {
            id: 5,
            title: "Vision Core",
            description: "Computer vision library optimized for low-power edge computing devices. Specifically targeted at Raspberry Pi deployments.",
            link: "#"
        },
        {
            id: 6,
            title: "Astro Tracker",
            description: "An automated star-tracking mount for astrophotography. Built using C++ and Arduino with precise stepper motor control.",
            link: "#"
        }
    ],
    gallery: [
        {
            id: 1,
            type: "image",
            src: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=800",
            caption: "Hardware Prototyping"
        },
        {
            id: 2,
            type: "image",
            src: "https://images.unsplash.com/photo-1555664424-778a1e5e1b48?auto=format&fit=crop&q=80&w=800",
            caption: "Code Workspace"
        },
        {
            id: 3,
            type: "image",
            src: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&q=80&w=800",
            caption: "Chandigarh Campus"
        },
        {
            id: 4,
            type: "image",
            src: "https://images.unsplash.com/photo-1581092335397-9583eb92d232?auto=format&fit=crop&q=80&w=800",
            caption: "At the Lab"
        }
    ],
    blog: [
        {
            id: 1,
            title: "The Intersection of Faith and Technology",
            summary: "Reflecting on how Christian values can guide ethical innovation in the age of rapid AI development. It's about creation with intention.",
            date: "Feb 2026",
            link: "#"
        },
        {
            id: 2,
            title: "Building for Africa First",
            summary: "Why the next wave of technological breakthroughs needs to center around the unique constraints and opportunities of the African continent.",
            date: "Jan 2026",
            link: "#"
        }
    ],
    testimonials: [
        {
            id: 1,
            quote: "Denzel combines deep technical expertise with an undeniable vision. Finding someone who can solder a PCB and design a sleek software architecture is rare.",
            author: "John Doe",
            role: "Co-Founder, TechSpace"
        },
        {
            id: 2,
            quote: "A true visionary leader in our mechatronics cohort. He brings conviction to every project he touches.",
            author: "Jane Smith",
            role: "Classmate, Chandigarh University"
        }
    ],
    skills: {
        col1: {
            title: "Engineering",
            items: ["Mechatronics Design", "Embedded Systems", "PCB Design", "Control Systems"]
        },
        col2: {
            title: "Software",
            items: ["C++ / Python", "JavaScript / TS", "Firebase / DB Architecture", "Machine Learning (CV)"]
        },
        col3: {
            title: "Philosophy",
            items: ["Pan-African Tech Policy", "Ethical AI Design", "Product Innovation", "Christian Leadership"]
        }
    }
};

// Data Management Utility
export const DataManager = {
    init: async function() {
        const docRef = doc(db, "portfolio", "data");
        const docSnap = await getDoc(docRef);
        if (!docSnap.exists()) {
            await setDoc(docRef, defaultData);
        }
    },
    
    getData: async function() {
        const docRef = doc(db, "portfolio", "data");
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
            return docSnap.data();
        } else {
            await this.init();
            const newSnap = await getDoc(docRef);
            return newSnap.data();
        }
    },
    
    saveData: async function(newData) {
        const docRef = doc(db, "portfolio", "data");
        await setDoc(docRef, newData);
    }
};

// Initialize asynchronously on import
DataManager.init().catch(console.error);
