# K&L Contractor Management System (eHR for Site) v1.0

## 1. What is this? (The "ELI5" Explanation)
Imagine a digital notebook for site workers. Instead of filling out paper forms to say "I worked today" or "I fixed this pipe," they use this app on their phone.

**For the Worker:** It's how you tell the company "I'm here, I'm safe, I did the job" so you can get paid.
**For the Company:** It keeps track of who is on-site, ensures they are safe (PPE check), and automatically calculates their pay.

It works just like a normal website, but you can save it to your home screen like an app.

---

## 2. Who is this for?
*   **Site Workers (Freelancers):** To sign contracts, report daily work, and check payment status.
*   **HR Admin:** To invite workers, approve jobs, and generate invoices.

---

## 3. How to Start (For Beginners)

If you just downloaded this folder and want to see the app running on your computer, follow these 3 simple steps.

### Step 1: Get the Tools
You need a program called **Node.js** installed on your computer. It allows the code to run.
*   *Don't have it?* Download it from [nodejs.org](https://nodejs.org/) (Download the "LTS" version).

### Step 2: Install the "Brains"
This project relies on other pieces of code (called "dependencies") to work.
1.  Open your **Terminal** (Command Prompt or PowerShell on Windows).
2.  Make sure you are inside this project folder.
3.  Type this command and hit Enter:
    ```bash
    npm install
    ```
    *Wait for it to finish. You might see a lot of text scrolling by. That is normal.*

### Step 3: Turn it On
Now, let's start the app.
1.  Type this command and hit Enter:
    ```bash
    npm run dev
    ```
2.  You will see a link that looks like `http://localhost:5173`.
3.  **Ctrl + Click** that link (or copy and paste it into your browser).
4.  **Success!** You should see the app running.

---

## 4. How to Use It (The Features)

Here is a quick tour of what the app actually *does*.

### 📱 A. Getting In (Invite Only)
You cannot just sign up. You need a **WhatsApp Invite**.
1.  Click the link in the message.
2.  Enter your phone number.
3.  Set a 6-digit PIN.
4.  *Boom, you're in.*

### ✍️ B. The "Digital Handshake"
Before you can work, you must sign the **Letter of Appointment (LOA)**.
*   The app will show you a legal letter.
*   You sign on the screen with your finger.
*   This is your legal contract.

### 🛠️ C. The Daily Report (IMPORTANT)
This is the main thing you do every day.
1.  **Safety First:** Check the boxes that say "I have my PPE" and "I attended the safety talk."
2.  **Photo:** Take a picture of your work.
3.  **Description:** Type what you did (e.g., "Installed 5 meters of cable").
    *   *Note: You cannot submit if you don't write enough detail!*
4.  **Submit:** This sends your report to the manager.

### 💰 D. Getting Paid
You don't need to send an invoice. The system does it for you.
*   Every week, the system looks at your approved reports.
*   It calculates: `(Hours x Rate) + Surcharges`.
*   It creates a "Self-Billed Invoice" for tax purposes.

---

## 5. Troubleshooting (When things go wrong)

**"I typed `npm install` but it says 'command not found'"**
*   **Fix:** You didn't install Node.js (see Step 1 above), or you need to restart your computer after installing it.

**"The screen is blank when I open the link!"**
*   **Fix:** Look at your Terminal (the black window where you typed the commands). Is there an error message in red? If yes, read it or ask a developer.

**"It says 'Port 5173 already in use'"**
*   **Fix:** You probably have the app running in another window already. You can ignore this; the tool will just pick the next number (like 5174).

**"I can't click 'Submit' on my report!"**
*   **Fix:** Did you write enough text? The system requires at least 10 characters in the description box to prove you actually did something.

---

## 6. For Geeks (Technical Details)
If you are a developer, here is the tech stack under the hood:
*   **Framework:** React + Vite
*   **Styling:** Vanilla CSS / Tailwind (if configured)
*   **Hosting:** Cloudflare Pages
*   **Database/Storage:** Cloudflare R2 (for photos/PDFs) & D1/SQL (planned)
*   **Security:** Cloudflare Access & Turnstile (Captcha)
