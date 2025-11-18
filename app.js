/*
 * =========================================
 * Firebase Setup
 * =========================================
 */

import { initializeApp } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-app.js";
import {
    getFirestore,
    collection,
    addDoc,
    query,
    orderBy,
    onSnapshot,
    serverTimestamp
} from "https://www.gstatic.com/firebasejs/12.6.0/firebase-firestore.js";

const firebaseConfig = {
    apiKey: "AIzaSyBYbQIC1B3I3wZS9sv_4bU8v_2jQYn6Mwc",
    authDomain: "muangte-study-group.firebaseapp.com",
    projectId: "muangte-study-group",
    storageBucket: "muangte-study-group.firebasestorage.app",
    messagingSenderId: "262853519507",
    appId: "1:262853519507:web:a1a48d875b8fc4d6884566"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

console.log("Firebase initialized!");

/*
 * =========================================
 * DOM Element Selectors
 * =========================================
 */

// Setup Elements
const setupScreen = document.getElementById('setup-screen');
const setupForm = document.getElementById('setup-form');
const usernameInput = document.getElementById('username');
const subjectInput = document.querySelectorAll('input[name="subject"]');

// Chat Elements
const chatScreen = document.getElementById('chat-screen');
const groupTitleHeader = document.getElementById('group-title-header');
const userInfo = document.getElementById('user-info');
const messagesArea = document.getElementById('messages-area');
const messageForm = document.getElementById('message-form');
const messageInput = document.getElementById('message-input');
const backBtn = document.getElementById('back-btn');

// State
let currentUsername = "";
let currentSubject = "";
let unsubscribeMessages = null;

/*
 * =========================================
 * Screen Navigation
 * =========================================
 */

function showScreen(screenId) {
    setupScreen.classList.remove('active');
    chatScreen.classList.remove('active');

    if (screenId === 'setup') setupScreen.classList.add('active');
    else if (screenId === 'chat') chatScreen.classList.add('active');
}

/*
 * =========================================
 * Group Selection & Chat
 * =========================================
 */

// Join Group
setupForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const username = usernameInput.value.trim();
    const subject = Array.from(subjectInput).find(input => input.checked)?.value;

    if (!username || !subject) {
        alert('Please enter your name and select a group!');
        return;
    }

    currentUsername = username;
    currentSubject = subject;
    groupTitleHeader.textContent = `${subject} Group`;
    userInfo.textContent = `as ${username}`;

    // Load existing messages
    await loadMessages();
    showScreen('chat');
    messageInput.focus();
});

// Back to Setup
backBtn.addEventListener('click', () => {
    if (unsubscribeMessages) {
        unsubscribeMessages();
    }
    showScreen('setup');
    setupForm.reset();
});

/*
 * =========================================
 * Firestore Message Functions
 * =========================================
 */

async function sendMessage(text) {
    if (!currentUsername || !currentSubject || !text.trim()) return;

    try {
        await addDoc(
            collection(db, 'studyGroups', currentSubject, 'messages'),
            {
                text: text.trim(),
                userName: currentUsername,
                timestamp: serverTimestamp()
            }
        );
        messageInput.value = '';
    } catch (error) {
        console.error("Error sending message:", error);
        alert("Failed to send message!");
    }
}

async function loadMessages() {
    if (!currentSubject) return;

    // Clear existing messages
    messagesArea.innerHTML = '';

    // Add system message
    const systemMsg = document.createElement('div');
    systemMsg.classList.add('message', 'message-system');
    systemMsg.innerHTML = '<div class="message-content">You have joined the group.</div>';
    messagesArea.appendChild(systemMsg);

    // Subscribe to real-time updates
    const q = query(
        collection(db, 'studyGroups', currentSubject, 'messages'),
        orderBy('timestamp', 'asc')
    );

    unsubscribeMessages = onSnapshot(q, (snapshot) => {
        // Remove all user messages (keep system message)
        const userMessages = messagesArea.querySelectorAll('.message-user, .message-other');
        userMessages.forEach(msg => msg.remove());

        // Add messages from Firestore
        snapshot.forEach((doc) => {
            const data = doc.data();
            addMessageToDOM(data.userName, data.text, data.userName === currentUsername);
        });

        // Auto-scroll
        messagesArea.scrollTop = messagesArea.scrollHeight;
    });
}

function addMessageToDOM(sender, text, isCurrentUser = false) {
    const messageElement = document.createElement('div');
    messageElement.classList.add('message', isCurrentUser ? 'message-user' : 'message-other');

    const senderElement = document.createElement('div');
    senderElement.classList.add('message-sender');
    senderElement.textContent = sender;

    const contentElement = document.createElement('div');
    contentElement.classList.add('message-content');
    contentElement.textContent = text;

    messageElement.appendChild(senderElement);
    messageElement.appendChild(contentElement);
    messagesArea.appendChild(messageElement);
}

// Message Form
messageForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const text = messageInput.value.trim();
    if (text) {
        await sendMessage(text);
        messageInput.focus();
    }
});
