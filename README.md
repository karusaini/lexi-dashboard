# District Consumer Court Dashboard

This is a **frontend assignment** for Lexi, demonstrating a **District Consumer Court (DCDRC) search dashboard**.

The project is built using **Next.js + TypeScript + ShadCN UI + TailwindCSS** (or PostCSS for styling).

It includes **mock data** to simulate case search and display functionality.

---

## Features

- Search cases by:
  - Case Number
  - Complainant
  - Respondent
  - Complainant Advocate
  - Respondent Advocate
  - Industry Type
  - Judge
- Filter by **State** and **Commission** (mock data)
- Default **Daily Orders only**
- Dynamic placeholder and example hints per search type
- Validation for all required fields
- **Enter key support** for search
- **Loading state** during search
- Responsive design (desktop + mobile)
- Professional UI with badges:
  - Case Stage
  - Daily Order
- Modal to view document details for each case

---

## Mock Data

- `states.json` – list of states and commissions
- `cases.json` – realistic sample case data

**Example case object:**

```json
{
  "case_number": "123/2025",
  "case_stage": "Hearing",
  "filing_date": "2025-02-01",
  "complainant": "John Doe",
  "complainant_advocate": "Reddy",
  "respondent": "XYZ Ltd.",
  "respondent_advocate": "Mehta",
  "industry": "Telecom",
  "judge": "Justice Sharma",
  "daily_order": true,
  "state": "KARNATAKA",
  "commission": "Bangalore 1st & Rural Additional"
}


Project Structure

/components
  - SearchForm.tsx
  - ResultsList.tsx
  - CaseCard.tsx
/data
  - states.json
  - cases.json
/types.ts
/app
  - page.tsx


 Live Demo:"https://lexi-dashboard-one.vercel.app"

 GitHub Repository: "https://github.com/karusaini/lexi-dashboard"

  Run Locally

Clone the repository:

git clone <repo-url>
cd <repo-folder>


Install dependencies:

npm install
# or
yarn


Run the project:

npm run dev
# or
yarn dev

Open http://localhost:3000
 in your browser
```
