# JS Mentor 🚀

An AI-powered frontend practice platform for learning and mastering **HTML, CSS, and JavaScript** through real-world coding challenges.

JS Mentor allows users to solve frontend interview-style problems directly in the browser using Monaco Editor, run their code in a live preview environment, and receive AI-generated feedback on their solutions.

---

## ✨ Features

### 🎯 Challenge Management

* AI-assisted challenge generation
* Admin portal for creating and managing challenges
* Store challenges locally using browser localStorage
* Edit and delete existing challenges
* Challenge categories and difficulty levels

### 💻 Coding Playground

* Monaco Editor integration
* Separate editors for:

  * HTML
  * CSS
  * JavaScript
* Dark theme editor experience
* Syntax highlighting and IntelliSense

### ▶️ Live Preview

* Run code instantly
* Render output inside a sandboxed iframe
* Real-time UI preview
* Browser-like execution environment

### 🐞 Console Output

* Capture and display:

  * console.log()
  * Runtime errors
* Dedicated console panel

### 🤖 AI Code Review

* Submit solutions for evaluation
* Requirement-based scoring
* Detailed feedback
* Strengths and improvement suggestions
* Challenge-specific assessment

### 🎲 Challenge Explorer

* Browse available challenges
* Select a challenge to solve
* Random challenge generator
* Practice at your own pace

---

## 🏗️ Tech Stack

### Frontend

* Angular
* TypeScript
* Bootstrap 5
* Monaco Editor

### AI

* OpenAI Responses API
* GPT-5

### Storage

* Browser localStorage

### Editor

* Monaco Editor
* @monaco-editor/loader

---

## 📁 Project Structure

```text
src/
│
├── app/
│
├── pages/
│   ├── home/
│   ├── admin/
│   └── practice/
│
├── services/
│   ├── openai.service.ts
│
├── models/
│   └── challenge.model.ts
│
└── app.routes.ts
```

---

## 🚀 Getting Started

### Install Dependencies

```bash
npm install
```

### Start Development Server

```bash
ng serve
```

Application will be available at:

```text
http://localhost:4200
```

---

## 🔑 OpenAI Configuration

Create your OpenAI API key from:

https://platform.openai.com/api-keys

Configure inside:

```typescript
openai.service.ts
```

```typescript
private client = new OpenAI({
  apiKey: 'YOUR_API_KEY',
  dangerouslyAllowBrowser: true
});
```

> Note:
> The current MVP uses the OpenAI API directly from the browser for development purposes. For production deployments, API calls should be moved to a backend service.

---

## 👨‍💼 Admin Workflow

1. Open Admin Portal
2. Define:

   * Topic
   * Difficulty
   * Concepts
3. Generate challenge
4. Review challenge
5. Save challenge
6. Manage challenge library

---

## 👨‍🎓 User Workflow

1. Select a challenge
2. Read requirements
3. Write HTML, CSS, and JavaScript
4. Run code
5. Verify output
6. Submit solution
7. Receive AI feedback

---

## 📌 Example Challenges

### DOM Manipulation

* Search and Highlight Text
* Event Delegation
* Dynamic List Rendering

### AJAX

* XMLHttpRequest Table
* Fetch API Product Listing
* User Search

### Browser Storage

* Todo List with LocalStorage
* Theme Persistence

### Performance

* Debounced Search
* Throttled Scroll Events

---

## 🎯 Future Enhancements

* Firebase Integration
* User Authentication
* Challenge Progress Tracking
* Leaderboards
* Daily Challenges
* Hints System
* Solution History
* AI Generated Follow-up Challenges
* Community Challenge Sharing
* Challenge Analytics

---

## 📸 Core Screens

### Home Page

* Landing page
* Hero section
* Feature highlights

### Admin Portal

* Generate challenges
* Manage question bank

### Practice Playground

* Monaco editors
* Live preview
* Console logs
* AI feedback

---

## 📄 License

This project is intended for learning, experimentation, and frontend interview preparation.

---

Built with ❤️ using Angular, Monaco Editor, Bootstrap, and OpenAI.
