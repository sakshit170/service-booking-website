import { auth, db } from "./firebase.js";

import {
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    signOut,
    onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/12.0.0/firebase-auth.js";

import {
    collection,
    addDoc,
    getDocs,
    query,
    where,
    serverTimestamp
} from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";

console.log("Firebase Connected!");

const signupBtn = document.getElementById("signup-btn");
const loginBtn = document.getElementById("login-btn");
const logoutBtn = document.getElementById("logout-btn");
const message = document.getElementById("auth-message");

const bookingForm = document.getElementById("bookingForm");
const myBookingsList = document.getElementById("my-bookings-list");
const serviceId = document.getElementById("serviceId");
const duration = document.getElementById("duration");
const price = document.getElementById("price");
const availableSlot = document.getElementById("availableSlot");

// SIGN UP
signupBtn.addEventListener("click", async () => {
    const email = document.getElementById("signup-email").value;
    const password = document.getElementById("signup-password").value;

    try {
        await createUserWithEmailAndPassword(auth, email, password);
        message.textContent = "Account created successfully!";
    } catch (error) {
        message.textContent = error.message;
    }
});

// LOGIN
loginBtn.addEventListener("click", async () => {
    const email = document.getElementById("login-email").value;
    const password = document.getElementById("login-password").value;

    try {
        await signInWithEmailAndPassword(auth, email, password);
        message.textContent = "Login successful!";
    } catch (error) {
        message.textContent = error.message;
    }
});

// LOGOUT
logoutBtn.addEventListener("click", async () => {
    try {
        await signOut(auth);
        message.textContent = "Logged out successfully!";
    } catch (error) {
        message.textContent = error.message;
    }
});

// BOOKING FORM
bookingForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const user = auth.currentUser;

    if (!user) {
        alert("Please login before booking!");
        return;
    }

    const name = document.getElementById("customerName").value;
    const email = document.getElementById("customerEmail").value;
    const phone = document.getElementById("customerPhone").value;
    const address = document.getElementById("customerAddress").value;
    if (!name.trim() || !email.trim() ||
    !phone.trim() || !address.trim()) {
    alert("Please fill all required fields!");
    return;
}
    if (!/^\d{10}$/.test(phone.trim())) {
    alert("Please enter a valid 10-digit phone number.");
    return;
}
    if (!Number.isInteger(Number(duration.value)) ||
    Number(duration.value) <= 0) {
    alert("Enter a valid duration in minutes.");
    return;
}

if (!Number.isFinite(Number(price.value)) ||
    Number(price.value) <= 0) {
    alert("Enter a price greater than zero.");
    return;
}

if (!serviceId.value.trim() || !availableSlot.value.trim()) {
    alert("Enter Service ID and Available Slot.");
    return;
}
    try {
        await addDoc(collection(db, "bookings"), 
        {
            userId: user.uid,
            serviceId: serviceId.value.trim(),
            duration: Number(duration.value),
            price: Number(price.value),
            availableSlot: availableSlot.value.trim(),
            name: name,
            email: email,
            phone: phone,
            address: address,
            status: "Pending",
            createdAt: serverTimestamp()
        });

        alert("Your booking has been saved successfully!");
        bookingForm.reset();
        loadMyBookings(user);

    } catch (error) {
        console.error("Booking Error:", error);
        alert("Booking failed: " + error.message);
    }
});

// MY BOOKINGS
onAuthStateChanged(auth, (user) => {
    if (user) {
        loadMyBookings(user);
    } else {
        myBookingsList.textContent = "Please login to view your bookings.";
    }
});

async function loadMyBookings(user) {
    try {
        const bookingsQuery = query(
            collection(db, "bookings"),
            where("userId", "==", user.uid) 
        );

        const snapshot = await getDocs(bookingsQuery);

        myBookingsList.innerHTML = "";

        if (snapshot.empty) {
            myBookingsList.textContent = "No bookings found.";
            return;
        }

        snapshot.forEach((bookingDoc) => {
            const booking = bookingDoc.data();

            const div = document.createElement("div");

            div.innerHTML = `
                <h3>${booking.name}</h3>
                <p>Service Email: ${booking.email}</p>
                <p>Phone: ${booking.phone}</p>
                <p>Address: ${booking.address}</p>
                <p>Status: ${booking.status || "Pending"}</p>
                <hr>
            `;

            myBookingsList.appendChild(div);
        });

    } catch (error) {
        console.error("My Bookings Error:", error);
        myBookingsList.textContent = "Error: " + error.message;
    }
}