# PROJECT: K&L CONTRACTOR MANAGEMENT SYSTEM (PHASE 1)

**Target Audience:** Individual Freelancers (Site Workers) & HR Admin.
**Platform:** Progressive Web App (PWA) with Offline Support.
**Infrastructure:** Cloudflare (Pages/Workers, R2, Turnstile, Access).
**Legal Context:** Malaysia Employment Act (Contract for Service), LHDN e-Invoicing (Self-Billed), PDPA, OSHA/CIDB.

---

## MODULE 1: AUTHENTICATION & ONBOARDING

**Goal:** Secure, invite-only access. Legally verify identity before site entry.

### 1.1 The "Invite-Only" Workflow

* **Trigger:** Admin sends WhatsApp Invite via System.
* **Authentication:** Phone Number + OTP + 6-Digit PIN (No complex passwords).
* **Security:** Cloudflare Turnstile (Captcha) + WAF (Geo-Block Non-Malaysia IPs).

### 1.2 The WhatsApp Mockup (Script)

*Use this template for the notification system.*

> **[K & L PLANT ENGINEERING] New Contractor Account**
> Hi **{{name}}**,
> You have been appointed for the upcoming project at **{{site_name}}**.
> To proceed with your **Job Assignment** and **Payment Setup**, please activate your contractor profile immediately.
> **Action Required:**
> 1. Click the secure link below.
> 2. Create your 6-digit Security PIN.
> 3. Upload your CIDB Green Card & IC for site clearance.
> 
> 
> 🔗 **Activation Link:**
> [https://ehr.kks.com.my/activate?token=](https://www.google.com/search?q=https://ehr.kks.com.my/activate%3Ftoken%3D){{token}}
> *Note: This link expires in 24 hours. Failure to activate may delay your site entry and payment processing.*

### 1.3 The "Digital Handshake" (LOA Acceptance)

*Before the user can access the dashboard, they must digitally sign the Letter of Appointment (LOA).*

**Logic:**

1. User Logs in (First Time).
2. Display **Letter of Appointment** (Full Text below).
3. **Required Checkbox:** "I agree to the terms and confirm I am an Independent Contractor."
4. **Action:** User signs on screen (Signature Pad).
5. **System:** Generates PDF, timestamps it, saves to Cloudflare R2.

**LOA Text (Legal Content):**

> **LETTER OF APPOINTMENT (INTERIM)**
> **Validity:** 14 Days with Automatic Month-to-Month Survival Clause.
> 
> 
> **Key Clause:** "The Company shall pay a service fee calculated per hour of **productive service**. Payment is conditional upon submission of a Verified Job Report detailing specific **output**. You are not entitled to EPF/SOCSO." **Safety:** "You must possess valid CIDB Green Card and wear PPE." 
> 
> 

---

## MODULE 2: COMPLIANCE WALLET

**Goal:** Prevent illegal/unsafe workers from being assigned jobs.

### 2.1 Profile Data Structure

The system must store and validate these specific documents.

| Document | Validation Logic | Action if Invalid |
| --- | --- | --- |
| **NRIC / Passport** | Image Presence Check | Flag "Incomplete Profile" |
| **CIDB Green Card** | **Expiry Date Check** | **BLOCK** Job Assignment |
| **Safety Passport (OGSP)** | Expiry Date Check | Warning Alert |
| **Bank Account** | Name Match Check (vs NRIC) | Flag for Admin Review |

### 2.2 Storage Architecture

* **Storage:** Cloudflare R2 (Object Storage).
* **Privacy:** All ID uploads must be effectively watermarked "FOR K&L PLANT USE ONLY" (server-side processing) before storage if possible, or overlayed on view.

---

## MODULE 3: JOB EXECUTION (OPERATIONS)

**Goal:** Track "Output" to justify "Contract for Service" status.

### 3.1 The 3-Step Logic

1. **Job Order (Admin):** Creates `Job_ID`. Assigns `Entity` (K&L or KKS). Sets `Site`.
2. **Daily Report (Contractor):** Linked to `Job_ID`.
3. **Verification (Manager):** Approves `Report`.

### 3.2 Daily Report UI (PWA)

*Crucial: Must work Offline.*

**Form Fields:**

1. **Date:** (Auto-fill).
2. **Safety Declaration (Mandatory Checkbox):**
* [ ] "I attended Toolbox Talk."
* [ ] "I am wearing required PPE."


3. **Output Description (The "Key"):**
* *Validation:* **Hours Input is DISABLED** until this text field has >10 characters.
* *Prompt:* "What did you install/fix today?"


4. **Hours Claimed:** Number (0.5 - 24).
5. **Site Photo:** Camera Capture (Compressed via JS).

### 3.3 Surcharge Logic (The "Anti-Overtime" Rule)

*Replaces "Overtime" with commercial "Surcharges" to avoid Employment Act triggers.* 

* **IF** `Date` == Public Holiday:
* **THEN** `Rate` = `Standard_Rate` * 3.


* **IF** `Day` == Sunday:
* **THEN** `Rate` = `Standard_Rate` * 2.



---

## MODULE 4: BILLING & TAX (FINANCE)

**Goal:** Generate "Self-Billed e-Invoice" for LHDN deduction.

### 4.1 The "Self-Billed" Engine

The freelancer does not send an invoice. The System generates it.

**Workflow:**

1. **Weekly Cycle:** System aggregates all "Approved" Job Reports for `User_ID` + `Entity_ID`.
2. **Calculation:** `(Hours * Rate) + (Holiday_Hours * Surcharge_Rate)`.
3. **Deduction:** Check "PPE Loan Log". If unreturned items -> Deduct Cost.
4. **Output:** Generates **Payment Voucher** PDF.

### 4.2 LHDN Data Mapping

*Display these values for the Admin to copy to MyInvois Portal:*

* **Buyer Name:** K & L Plant Engineering Sdn. Bhd.
* **Buyer TIN:** [Company TIN]
* **Supplier Name:** [Contractor Name]
* **Supplier TIN:** [Contractor TIN] (Default: `EI00000000010` if N/A).
* **Classification:** `022` (Manpower/Services).
* **Description:** "Contract Services: [Date Start] to [Date End]".

---

## TECHNICAL APPENDIX: DATABASE SCHEMA (SQL)

Use this schema blueprint for the development team.

```sql
-- 1. USERS (Contractors)
CREATE TABLE users (
    user_id UUID PRIMARY KEY,
    phone_number VARCHAR(20) UNIQUE,
    pin_hash VARCHAR(255),
    full_name VARCHAR(100),
    nric_passport VARCHAR(20),
    tin_number VARCHAR(20),
    status ENUM('invited', 'active', 'blocked'),
    created_at TIMESTAMP DEFAULT NOW()
);

-- 2. COMPLIANCE (The Wallet)
CREATE TABLE compliance_docs (
    doc_id UUID PRIMARY KEY,
    user_id UUID REFERENCES users(user_id),
    doc_type ENUM('cidb_green_card', 'nric_front', 'nric_back', 'safety_passport'),
    image_url TEXT, -- Cloudflare R2 Link
    expiry_date DATE,
    is_verified BOOLEAN DEFAULT FALSE
);

-- 3. CONTRACTS (Legal)
CREATE TABLE contracts (
    contract_id UUID PRIMARY KEY,
    user_id UUID REFERENCES users(user_id),
    entity_name ENUM('KL_PLANT', 'KOAY_KAH_SENG'),
    type ENUM('LOA_Digital', 'ICA_Physical'),
    signed_timestamp TIMESTAMP,
    signature_blob TEXT, -- Digital signature data
    is_active BOOLEAN DEFAULT TRUE
);

-- 4. JOBS (Instructions)
CREATE TABLE jobs (
    job_id UUID PRIMARY KEY,
    entity_name ENUM('KL_PLANT', 'KOAY_KAH_SENG'),
    site_location VARCHAR(100),
    description TEXT,
    assigned_user_id UUID REFERENCES users(user_id),
    status ENUM('pending', 'in_progress', 'completed')
);

-- 5. DAILY REPORTS (The Output)
CREATE TABLE daily_reports (
    report_id UUID PRIMARY KEY,
    job_id UUID REFERENCES jobs(job_id),
    report_date DATE,
    safety_checklist JSONB, -- {"toolbox": true, "ppe": true}
    output_description TEXT, -- CRITICAL: Must be populated
    hours_billed DECIMAL(4,2),
    is_holiday_surcharge BOOLEAN,
    photo_evidence_url TEXT,
    manager_approval_status ENUM('pending', 'approved', 'rejected')
);


## CHECKLIST FOR DEPLOYMENT (PHASE 1)

1. [ ] **Cloudflare:** Set up Site (Pages), R2 Bucket, and Turnstile keys.
2. [ ] **PWA:** Ensure `manifest.json` is configured for "Add to Home Screen".
3. [ ] **Legal Text:** Paste the updated LOA text into the "Terms" component.
4. [ ] **WhatsApp:** Configure API template with the mockup text.
5. [ ] **Admin:** Create the two Company Entities (K&L, KKS) in the settings.

This Runbook contains all necessary logic and legal protections to build a compliant MVP (Minimum Viable Product).