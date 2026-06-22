# A MINI PROJECT REPORT OF
# "QuizIQ – ONLINE QUIZ MANAGEMENT SYSTEM"

---

**SUBMITTED BY**

**[YOUR NAME]**
Reg No: [YOUR REG NO]

**[PARTNER NAME]**
Reg No: [PARTNER REG NO]

---

A Mini Project Report Submitted to

**MANGALORE UNIVERSITY, MANGALORE**

In Partial Fulfillment of the Requirements for the Award of the Degree in

**BACHELOR OF COMPUTER APPLICATION**

Under the Guidance of

**Miss. POOJA**
Lecturer

---

**DEPARTMENT OF COMPUTER APPLICATION (BCA)**

MANJUNATHA PAI MEMORIAL
GOVERNMENT FIRST GRADE COLLEGE OF PROFESSIONAL AND BUSINESS MANAGEMENT
NAAC Grade: 'A' (CGPA: 3.21)
Karkala, Udupi Dist., Karnataka – 574104

**BATCH: 2025-26**

---

---

## CERTIFICATE

This is to certify that ....................................  of VI Semester BCA, bearing Registration Number ........................................... has successfully completed the mini project work entitled **"QuizIQ – Online Quiz Management System"**.

This report has been prepared in partial fulfillment of the requirement for the award of Degree in Bachelor of Computer Application (BCA) from Mangalore University during the Academic year 2025-26 under the guidance of ................................................ Lecturer, Department of Computer Application, Manjunatha Pai Memorial Government First Grade College of Professional & Business Management, Karkala.

**FACULTY GUIDE** &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; **PRINCIPAL**

---

### VIVA – VOCE EXAMINATION

1. Name & Signature

2. Name & Signature

---

## DECLARATION

The project work entitled **"QuizIQ – Online Quiz Management System"** has been successfully carried out by us, **[YOUR NAME]** [Reg No: ___________] and **[PARTNER NAME]** [Reg No: ___________], students of sixth semester BCA, under the supervision and guidance of Miss. Pooja, Lecturer, Department of Computer Application, Manjunatha Pai Memorial Govt First Grade College of Professional & Business Management, Karkala. This report is submitted in partial fulfillment for the award of degree in Bachelor of Computer Application (BCA) by Mangalore University during the academic year 2025-26.

Place: Karkala &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; **[YOUR NAME]**

Date: 15-05-2025 &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; [Reg No: ___________]

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; **[PARTNER NAME]**

&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; [Reg No: ___________]

---

## ACKNOWLEDGEMENT

We take this opportunity to express our sincere gratitude to all those who helped and supported us in completing our mini project titled **"QuizIQ – Online Quiz Management System"**. The successful completion of this project would not have been possible without the guidance and encouragement of many individuals.

Our heartfelt gratitude to our internal guide, **Ms. Pooja**, Lecturer, Department of Computer Application, Manjunatha Pai Memorial Govt First Grade College Karkala, for her continual support, valuable suggestions, and motivation throughout the development of this project.

We take this opportunity to express our gratitude to **Mr. Vinay Nandalli**, HOD, Department of Computer Application, Manjunatha Pai Memorial Govt First Grade College Karkala, for his support and advice throughout our course.

Our heartfelt gratitude to our Principal, **Dr. Suresh Rai**, for his support and encouragement in all academic endeavors.

We extend our gratitude to all the teaching and non-teaching staff members of the Department of Computer Application, Manjunatha Pai Memorial Govt First Grade College, for their help and guidance during our project.

Thanking from,

[YOUR NAME]

[PARTNER NAME]

---

## INDEX

| Chapter | Title | Page No. |
|---------|-------|----------|
| 1 | Introduction | 1–2 |
| 2 | Problem Statement and Scope | 3–4 |
| 3 | Objectives | 5–6 |
| 4 | Existing System and Proposed System | 7–8 |
| 5 | System Requirements and Technology Stack | 9–11 |
| 6 | System Architecture and Database Design | 12–15 |
| 7 | Modules Description | 16–22 |
| 8 | Implementation Details | 23–26 |
| 9 | Testing | 27–30 |
| 10 | Major Findings, Conclusion and Future Scope | 31–35 |
| 11 | Learning Outcome | 36–38 |
| 12 | Screenshots | 39–44 |
| 13 | References and Bibliography | 45 |

---

## ABSTRACT

QuizIQ is a web-based Online Quiz Management System developed to provide students, learners, and knowledge enthusiasts with an interactive and engaging platform for practicing quizzes across multiple subject categories. In the modern digital learning environment, interactive assessment tools play a vital role in improving knowledge retention, self-evaluation, and academic preparedness. Traditional paper-based quizzes and static question banks lack real-time feedback, performance tracking, and user engagement, making them less effective for modern learners.

The QuizIQ system addresses these limitations by providing a fully dynamic, session-based quiz platform built using Python (Flask) for the backend, HTML, CSS, and JavaScript for the frontend, and SQLite as the database engine. The system supports six quiz categories: Programming, Aptitude, General Knowledge, Science, History, and Sports. Each quiz session presents 10 randomly selected questions with a 15-second countdown timer per question, ensuring a challenging and timed examination environment.

The platform includes secure user registration and login, a personalized dashboard with performance statistics, quiz history tracking, performance analytics with charts, and a result page with score classification. The system stores all quiz results in a SQLite database and provides users with insight into their progress over time through visual line charts and category-wise performance breakdowns.

QuizIQ is designed with a responsive, dark-themed user interface that works seamlessly across desktop and mobile devices. The project demonstrates the practical application of full-stack web development, REST API design, session management, and database integration in building an educational technology solution.

---

## 1. INTRODUCTION

### 1.1 Introduction

QuizIQ – Online Quiz Management System is a smart, interactive web application developed to support students and learners in testing their knowledge across a wide range of subjects through a structured and timed quiz environment. In today's fast-paced digital world, self-assessment tools have become an essential part of academic preparation and continuous learning. The ability to evaluate one's knowledge quickly, receive instant results, and track performance over time provides a significant advantage in both academic and competitive settings.

Traditional quiz methods, such as paper tests or static websites, do not offer real-time scoring, instant feedback, adaptive interfaces, or historical performance analysis. Students are often left without any mechanism to monitor their progress, identify weak areas, or compare performance across different subjects. This gap in interactive learning tools motivated the development of the QuizIQ platform.

The QuizIQ system was developed using Python with the Flask framework as the backend server, HTML, CSS, and JavaScript for the frontend user interface, and SQLite as the lightweight relational database for storing user accounts and quiz results. The application exposes a set of RESTful API endpoints that communicate seamlessly between the browser and the server, providing a smooth single-page application experience.

The platform supports six well-defined quiz categories: Programming, Aptitude, General Knowledge, Science, History, and Sports. Each category contains a bank of 30 curated questions stored in the database. For every quiz session, 10 questions are randomly selected and presented to the user one at a time. A 15-second countdown timer adds a competitive and time-bound challenge to each question, simulating real examination conditions.

Upon completing a quiz, the system calculates the user's score, classifies their performance into one of four bands — Excellent, Good, Average, or Keep Trying — and displays a detailed result page. All quiz results are persisted to the database and are accessible through the Quiz History and Performance Analytics panels in the dashboard. The performance analytics panel provides users with a line chart visualizing score trends across their last several attempts and a category-wise average score breakdown.

The system implements secure password hashing using SHA-256, server-side session management using Flask's session module, and comprehensive input validation on both the frontend and backend. The user interface is designed with a modern dark theme, responsive layout, smooth page transitions, and animated card elements, ensuring an engaging experience on both desktop and mobile devices.

This project demonstrates the successful integration of web development, database management, REST API design, and user interface engineering to build a complete, functional, and user-friendly educational technology application.

---

## 2. PROBLEM STATEMENT AND SCOPE

### 2.1 Problem Statement

In the current educational environment, students and learners lack access to a personalized, interactive, and self-paced quiz platform that provides real-time feedback, timed question delivery, instant scoring, and long-term performance tracking. Existing quiz tools are often limited to static web pages, non-interactive PDFs, or complex learning management systems that are not suitable for casual self-assessment. The absence of a lightweight, session-aware, multi-category quiz system with result history and analytics creates a gap in accessible educational technology for students preparing for academic examinations and competitive assessments.

The key problems identified are:

- No real-time countdown timer to simulate exam conditions during practice.
- No persistent storage of quiz results for long-term performance review.
- No visual analytics to help users identify their strengths and weaknesses across subject categories.
- No secure user account system to maintain individual progress across sessions.
- No categorized question banks covering diverse subjects in a single unified platform.

### 2.2 Scope

#### 2.2.1 User Authentication and Account Management
The system provides a complete user registration and login mechanism. Each user has a unique account identified by a username and email address. Passwords are securely hashed before storage. Session-based authentication ensures that all quiz activities are associated with the correct user account.

#### 2.2.2 Multi-Category Quiz Engine
The platform supports six quiz categories: Programming, Aptitude, General Knowledge, Science, History, and Sports. Each category has a bank of 30 questions. For each quiz session, 10 questions are randomly drawn and presented in shuffled order, ensuring variety across multiple attempts.

#### 2.2.3 Timed Question Delivery
Each question in a quiz session is accompanied by a 15-second countdown timer. If the user does not select an answer before the timer expires, the system automatically advances to the next question, revealing the correct answer. This feature replicates real-world examination time pressure.

#### 2.2.4 Score Calculation and Result Classification
Upon completing a quiz, the system calculates the final score and classifies performance into four bands: Excellent (90% and above), Good (70–89%), Average (50–69%), and Keep Trying (below 50%). A dedicated result page displays the score, performance label, and motivational message.

#### 2.2.5 Performance Analytics and History
The dashboard provides a comprehensive view of the user's quiz history, including dates, categories, and scores. A line chart visualizes score trends over the last seven attempts. A category-wise breakdown panel displays the average score and number of attempts per category using progress bars.

#### 2.2.6 Future Enhancements
The scope can be extended by adding difficulty levels for questions, leaderboard functionality, real-time multiplayer quizzes, mobile application development, integration with external question APIs, detailed explanations for correct answers, and export of performance reports in PDF format.

---

## 3. OBJECTIVES

### 3.1 Primary Objectives

The main objective of the QuizIQ – Online Quiz Management System is to develop a fully functional, secure, and interactive web-based platform that enables users to practice quizzes across multiple knowledge domains, receive instant feedback, and track their performance over time. The system is built using modern web technologies and follows a RESTful client-server architecture.

- To develop a web-based quiz platform that supports user registration, login, and session management with secure password hashing.
- To implement a multi-category question bank covering Programming, Aptitude, General Knowledge, Science, History, and Sports.
- To design and implement a timed quiz engine that presents 10 randomly selected questions per session with a 15-second countdown timer per question.
- To calculate and display quiz scores in real time, and classify performance into meaningful feedback bands upon quiz completion.
- To persist all quiz results in a SQLite database and make them accessible to the user through the Quiz History panel.
- To build a Performance Analytics module that visualizes score trends and category-wise performance using interactive charts.
- To create a responsive, accessible, and visually appealing user interface using HTML, CSS, and JavaScript that works across desktop and mobile devices.
- To integrate the frontend with a Flask-based REST API backend for seamless data exchange between the browser and the server.
- To implement comprehensive input validation and error handling on both the client side and the server side.
- To provide a personalized dashboard with greeting, recent activity feed, summary statistics, and navigation to all system modules.

### 3.2 Secondary Objectives

- To reduce the dependence on paper-based or static quiz methods by providing a dynamic and engaging digital alternative.
- To encourage regular self-assessment habits among students through an accessible and rewarding quiz experience.
- To demonstrate the practical integration of Python (Flask), SQLite, JavaScript, HTML, and CSS in a full-stack web application.
- To provide a foundation for future enhancements such as difficulty levels, leaderboards, and mobile app integration.
- To improve the user's ability to identify weak subject areas through category-level performance breakdowns.
- To ensure data integrity and security by using parameterized SQL queries, server-side validation, and session-based access control.
- To build a lightweight, deployable application that runs on a local server without requiring complex infrastructure.
- To design a system architecture that is modular, maintainable, and scalable for future development.
- To deliver a project that demonstrates competency in full-stack web development within the BCA academic framework.

---

## 4. EXISTING SYSTEM AND PROPOSED SYSTEM

### 4.1 Existing System

Several online quiz and assessment platforms exist today, including Google Forms, Kahoot, Quizlet, and various static HTML quiz websites. While these platforms serve some educational purposes, they have notable limitations when considered in the context of lightweight, self-paced personal assessment:

- **Google Forms:** Can be used for quizzes but requires manual setup by an educator. It does not support countdown timers, and performance history is not available to individual users in an analytical format.
- **Kahoot:** Designed primarily for classroom group sessions and requires a host to initiate a quiz. It is not suitable for individual self-assessment at any time.
- **Quizlet:** Focused on flashcard-style learning rather than a formal timed quiz format. It lacks category-specific question banks with performance tracking.
- **Static HTML quiz sites:** Many educational websites offer quizzes as static HTML pages. These do not save results, have no user accounts, do not track history, and provide no analytics.

**Drawbacks of Existing Systems:**
- No persistent user accounts with individual performance history.
- No countdown timer for each question in a self-practice environment.
- No category-wise performance analytics with visual charts.
- No single platform combining multiple diverse knowledge categories.
- No lightweight deployable solution suitable for college-level projects.

### 4.2 Proposed System

The QuizIQ – Online Quiz Management System is proposed as a comprehensive, self-contained web application that overcomes all the limitations of existing systems. The proposed system offers:

- **Secure user accounts** with registration, login, and session-based authentication using SHA-256 password hashing.
- **Multi-category quiz engine** with six categories and 30 questions per category, drawing 10 random questions per session.
- **15-second countdown timer** per question with automatic advancement on timeout.
- **Instant result page** with score, performance classification, and motivational feedback.
- **Quiz history panel** displaying all past attempts with category, date, and score.
- **Performance analytics panel** with a line chart of score trends and a category-wise average score bar breakdown.
- **Personalized dashboard** showing greeting, summary statistics (total played, best score, average score), recent activity, and a score ring.
- **Responsive design** compatible with both desktop and mobile browsers.
- **RESTful API architecture** using Flask for clean separation of frontend and backend concerns.
- **SQLite database** for lightweight, file-based persistent storage requiring no separate database server.

---

## 5. SYSTEM REQUIREMENTS AND TECHNOLOGY STACK

### 5.1 Hardware Requirements

| Component | Minimum Requirement |
|-----------|-------------------|
| Processor | Intel Core i3 or equivalent |
| RAM | 2 GB or above |
| Storage | 100 MB free disk space |
| Display | 1024 x 768 resolution or higher |
| Network | Local network or localhost |

### 5.2 Software Requirements

| Component | Requirement |
|-----------|------------|
| Operating System | Windows 10 / Ubuntu 20.04 or above |
| Python Version | Python 3.8 or above |
| Flask Framework | Flask 2.x or above |
| Database | SQLite 3 (built-in with Python) |
| Web Browser | Google Chrome / Mozilla Firefox (latest) |
| Code Editor | Visual Studio Code / any text editor |

### 5.3 Technology Stack

#### 5.3.1 Frontend – HTML5

HTML5 provides the structural foundation of the QuizIQ web application. All pages including the authentication page, dashboard, quiz interface, and result page are built as a single HTML file with multiple sections toggled by JavaScript. Semantic HTML elements are used to ensure accessibility and proper document structure.

#### 5.3.2 Frontend – CSS3

CSS3 is used extensively to style the application. A custom dark-themed design system is implemented with CSS custom properties (variables) for consistent color usage. Flexbox and Grid layouts are used for responsive design. CSS transitions and animations provide smooth page transitions, card entrance effects, and timer color changes. The design is fully responsive for mobile and desktop viewports using media queries.

#### 5.3.3 Frontend – JavaScript (ES6+)

Vanilla JavaScript handles all client-side logic including page navigation, form validation, API communication using the Fetch API, quiz state management, timer logic, option selection, score tracking, chart rendering, and dynamic DOM updates. The application follows a single-page application pattern, where all views are rendered dynamically without full page reloads.

#### 5.3.4 Backend – Python (Flask)

Python with the Flask micro-framework serves as the backend of the application. Flask handles routing, session management, request parsing, and response generation. All backend logic is contained in a single `app.py` file. Flask serves the static frontend files and exposes RESTful API endpoints under the `/api/` prefix for authentication, question delivery, result storage, history retrieval, and statistics computation.

#### 5.3.5 Database – SQLite

SQLite is used as the relational database engine. It is a file-based, serverless database that requires no separate installation or configuration. The database file `database.db` is created automatically when the application runs for the first time. It contains three tables: `users`, `quiz_results`, and `questions`. All database interactions use parameterized queries to prevent SQL injection.

#### 5.3.6 Chart.js

Chart.js is a JavaScript charting library loaded via CDN. It is used in the dashboard's performance panel and the full performance analytics page to render interactive line charts displaying the user's score history. The library is configured with a dark theme to match the application's visual design.

### 5.4 Technology Summary Table

| Component | Technology |
|-----------|-----------|
| Frontend Structure | HTML5 |
| Frontend Styling | CSS3 (Custom Properties, Flexbox, Grid) |
| Frontend Logic | JavaScript ES6+ (Vanilla) |
| Backend Framework | Python – Flask |
| Database | SQLite 3 |
| Data Visualization | Chart.js (CDN) |
| API Style | RESTful JSON APIs |
| Password Security | SHA-256 Hashing |
| Session Management | Flask Server-Side Sessions |

---

## 6. SYSTEM ARCHITECTURE AND DATABASE DESIGN

### 6.1 System Architecture

QuizIQ follows a classic three-tier web application architecture:

**Tier 1 – Presentation Layer (Frontend)**
The frontend is built as a single HTML page (`index.html`) styled with `style.css` and powered by `app.js`. JavaScript handles all user interactions, page transitions, API calls, and dynamic content rendering. The user never leaves the single page; instead, different sections are shown and hidden based on the application state.

**Tier 2 – Application Layer (Backend)**
The Flask application (`app.py`) acts as the middle tier. It receives HTTP requests from the frontend, validates inputs, interacts with the database, and returns JSON responses. Flask also serves the static frontend files. The session object maintains the authenticated user's identity across requests.

**Tier 3 – Data Layer (Database)**
SQLite stores all persistent data including user accounts, quiz questions, and quiz results. The database is accessed exclusively through the Flask backend using Python's built-in `sqlite3` module with parameterized queries.

**Data Flow:**
```
User Browser
    │
    ├── Loads index.html, style.css, app.js (static files from Flask)
    │
    ├── JavaScript makes fetch() calls to /api/* endpoints
    │
Flask Backend (app.py)
    │
    ├── Validates session / input
    ├── Queries / writes SQLite database
    └── Returns JSON response
    │
JavaScript updates the DOM with received data
```

### 6.2 REST API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/signup | Register a new user account |
| POST | /api/login | Authenticate user and create session |
| POST | /api/logout | Destroy session and log out |
| GET | /api/me | Return current session user details |
| GET | /api/questions/:category | Fetch 10 random questions for a category |
| POST | /api/result | Save a completed quiz result |
| GET | /api/history | Retrieve all quiz results for current user |
| GET | /api/stats | Retrieve summary statistics for current user |

### 6.3 Database Design

The SQLite database contains three tables:

#### Table 1: users

| Column | Type | Constraints |
|--------|------|-------------|
| id | INTEGER | PRIMARY KEY AUTOINCREMENT |
| username | TEXT | NOT NULL, UNIQUE, COLLATE NOCASE |
| email | TEXT | NOT NULL, UNIQUE, COLLATE NOCASE |
| password | TEXT | NOT NULL (SHA-256 hashed) |
| created | TEXT | DEFAULT datetime('now') |

#### Table 2: questions

| Column | Type | Constraints |
|--------|------|-------------|
| id | INTEGER | PRIMARY KEY AUTOINCREMENT |
| category | TEXT | NOT NULL |
| question | TEXT | NOT NULL |
| option_a | TEXT | NOT NULL |
| option_b | TEXT | NOT NULL |
| option_c | TEXT | NOT NULL |
| option_d | TEXT | NOT NULL |
| answer | INTEGER | NOT NULL (0–3 index) |

#### Table 3: quiz_results

| Column | Type | Constraints |
|--------|------|-------------|
| id | INTEGER | PRIMARY KEY AUTOINCREMENT |
| user_id | INTEGER | NOT NULL, REFERENCES users(id) ON DELETE CASCADE |
| category | TEXT | NOT NULL |
| score | INTEGER | NOT NULL |
| total | INTEGER | NOT NULL DEFAULT 10 |
| pct | INTEGER | NOT NULL (percentage) |
| played_at | TEXT | DEFAULT datetime('now') |

### 6.4 Entity Relationship Description

- One **User** can have many **Quiz Results** (one-to-many relationship).
- The `quiz_results.user_id` column is a foreign key referencing `users.id` with cascading delete.
- The **Questions** table is independent and shared across all users; results store only the category name, not references to individual question records.

---

## 7. MODULES DESCRIPTION

The QuizIQ system is divided into six major functional modules. Each module corresponds to a distinct section of the application and is responsible for a specific set of features and user interactions.

### 7.1 User Authentication Module

The User Authentication Module is the entry point of the application. It provides two forms presented on a single authentication page: a Login form and a Signup form. The user can toggle between them using the navigation links.

**Signup Functionality:**
- The user provides a username (minimum 3 characters), a valid email address, a password (minimum 6 characters), and a confirmation password.
- Client-side validation checks all fields before submission and displays inline error messages for individual fields.
- On form submission, a POST request is sent to `/api/signup` with the user's credentials.
- The Flask backend validates the data, checks for duplicate usernames and emails in the database, hashes the password using SHA-256 with a fixed salt prefix, and inserts the new user record.
- On success, a success message is shown and the user is redirected to the login form after 1.4 seconds.

**Login Functionality:**
- The user enters their username and password.
- A POST request is sent to `/api/login`. The backend verifies the credentials by hashing the provided password and comparing it with the stored hash.
- On success, the user ID and username are stored in the Flask server-side session, and the frontend navigates to the dashboard.
- Invalid credentials return an error message displayed on the form.

**Session Persistence:**
- On every page load, a GET request is made to `/api/me`. If a valid session exists, the user is taken directly to the dashboard, skipping the login page.

**Logout:**
- The user can log out from the profile dropdown in the topbar. A POST request to `/api/logout` clears the server session. The frontend clears the user state and returns to the login form.

### 7.2 Dashboard Module

The Dashboard Module is the central hub of the application. After login, the user lands on the dashboard home panel. It is a panel-based layout with a collapsible sidebar for navigation.

**Dashboard Home Panel features:**
- **Personalized Greeting:** Displays a time-aware greeting (Good Morning / Afternoon / Evening) with the user's name.
- **Statistics Cards:** Three summary cards showing Total Quizzes Played, Best Score, and Average Score, fetched from `/api/stats`.
- **Score Ring:** An animated circular progress ring displaying the user's most recent quiz score as a visual percentage.
- **Recent Activity:** A list of the last three quiz attempts with category emoji, category name, relative timestamp, and color-coded score badge.
- **Performance Mini-Chart:** A line chart rendered using Chart.js showing score trends over the last 7 quiz attempts.

**Topbar:**
- Displays the user's avatar (first letter of username) and username.
- Clicking the avatar opens a profile dropdown showing the user's full name and email, with a logout button.

**Sidebar:**
- Contains navigation links to Home, Categories, History, and Performance panels.
- On mobile devices, the sidebar is hidden and toggled by a hamburger menu button.
- On desktop, the sidebar can be collapsed to icon-only mode.

### 7.3 Category Selection Module

The Category Module presents six quiz categories as interactive cards in a grid layout within the dashboard's Categories panel.

**Categories available:**
- 💻 Programming
- 🧮 Aptitude
- 🌍 General Knowledge
- 🔬 Science
- 🏛️ History
- 🏆 Sports

**Functionality:**
- Clicking a category card highlights it with a selected state and shows a fixed action bar at the bottom of the page displaying the selected category's name and emoji.
- The action bar contains a "Start Quiz" button that initiates the quiz session for the chosen category.
- Scroll reveal animations are applied to the category cards using the IntersectionObserver API, making them animate into view as the user scrolls.

### 7.4 Quiz Module

The Quiz Module is the core interactive component of the application. It manages the entire quiz session from question rendering to result submission.

**Quiz Start:**
- A GET request is made to `/api/questions/{category}` to fetch 10 randomly selected questions from the database.
- The questions array is shuffled on the client side using a Fisher-Yates shuffle algorithm to ensure varied question order each session.
- The quiz page displays the category label, a progress bar, a question counter, a live score display, and the question card.

**Question Rendering:**
- Each question card displays the question text and four labeled option buttons (A, B, C, D).
- Options are validated and normalized before rendering: missing or empty options are replaced with a placeholder text ("Option not available").
- The card animates in from the right with a slide and fade transition on each question change.

**Option Selection:**
- The user clicks one of the four option buttons to select their answer.
- The selected option is highlighted, and the "Next Question" button is enabled.

**Timer:**
- A 15-second SVG ring countdown timer is displayed prominently on the quiz card.
- The timer ring animates its stroke offset to visually represent the remaining time.
- The timer badge changes color: white when time is sufficient, amber when 8 seconds remain, and red when 5 or fewer seconds remain.
- If the timer reaches zero, the system auto-advances, marking the question as unanswered and revealing the correct answer.

**Answer Evaluation:**
- On clicking "Next Question" (or on timer expiry), the correct option is highlighted in green and any wrong selected option is highlighted in red.
- All option buttons are disabled after answering to prevent changes.
- If the selected answer is correct, the score is incremented by one.
- After a 1.1-second delay to allow the user to see the feedback, the next question is rendered or the result page is shown.

**Quiz Navigation:**
- A "Quit Quiz" button is available, which opens a confirmation modal before returning the user to the categories panel.

### 7.5 Performance Analytics Module

The Performance Analytics Module provides a detailed statistical overview of the user's quiz performance across all attempts and categories.

**Summary Statistics Cards:**
- Total Quizzes Played
- Best Score achieved
- Average Score across all attempts
- Last Quiz Score

**Full Score History Chart:**
- A full-width line chart rendered with Chart.js displaying the score for every recorded quiz attempt in chronological order.
- The x-axis labels show the category name and attempt number. The y-axis runs from 0 to 10.

**Category Breakdown:**
- A list of all categories the user has attempted, with:
  - Category emoji and name
  - A color-coded horizontal progress bar showing the average score percentage
  - Average score value (e.g., 7.5/10)
  - Number of quiz attempts for that category

### 7.6 Quiz History Module

The Quiz History Module displays a chronological list of all quiz attempts by the current user.

**History List:**
- Each history entry shows:
  - Category emoji and category name
  - Date and time of the attempt (formatted in Indian locale)
  - Score badge color-coded as green (80% and above), amber (50–79%), or red (below 50%)
- Entries are ordered from most recent to oldest.
- If no history exists, an empty state message is displayed with a prompt to take a quiz.
- A loading state is shown while data is being fetched from the API.

---

## 8. IMPLEMENTATION DETAILS

### 8.1 Project File Structure

```
Quiz/
├── app.py           ← Flask backend (routes, DB, API)
├── app.js           ← Frontend JavaScript (all UI logic)
├── index.html       ← Single HTML file (all pages/panels)
├── style.css        ← All CSS styling and animations
├── database.db      ← SQLite database (auto-created)
├── queries.sql      ← SQL schema reference
└── images/          ← Category and hero images
```

### 8.2 Backend Implementation (app.py)

The Flask backend is structured as a single file with clearly separated sections:

**Application Setup:**
```python
app = Flask(__name__, static_folder=BASE_DIR, static_url_path='')
app.secret_key = secrets.token_hex(32)
app.config['SESSION_COOKIE_HTTPONLY'] = True
app.config['SESSION_COOKIE_SAMESITE'] = 'Lax'
```

**Password Hashing:**
Passwords are hashed using SHA-256 with a fixed salt prefix before storage:
```python
def hash_password(password: str) -> str:
    salted = f"quiziq_salt_{password}_quiziq"
    return hashlib.sha256(salted.encode()).hexdigest()
```

**Database Initialization:**
The `init_db()` function creates all three tables and seeds the question bank from the `QUESTION_BANK` dictionary if the questions table is empty:
```python
count = db.execute("SELECT COUNT(*) FROM questions").fetchone()[0]
if count == 0:
    # Insert all questions from QUESTION_BANK
```

**Login Required Decorator:**
All quiz-related endpoints are protected using a custom decorator that checks for `user_id` in the session and returns a 401 error if the user is not authenticated.

**Stats Endpoint:**
The `/api/stats` endpoint computes the total played count, best score, average score (formatted to one decimal), and last score directly from the `quiz_results` table using SQL aggregate functions.

### 8.3 Frontend Implementation (app.js)

**Application State Object:**
All runtime state is managed in a single `appState` object:
```javascript
let appState = {
  currentUser: null,
  quiz: {
    category: null, questions: [], current: 0,
    score: 0, selected: null, answered: false,
    timer: null, timerLeft: TIMER_SECONDS,
  },
};
```

**API Helper Function:**
All API calls go through a centralized `api()` function that wraps the Fetch API with JSON headers and same-origin credentials.

**Question Validation:**
Before rendering, each question is passed through `normalizeQuestion()` which ensures the question text is non-empty and the options array always contains exactly four non-empty strings. Missing options are replaced with placeholder text, preventing blank option buttons.

**Timer Implementation:**
```javascript
appState.quiz.timer = setInterval(() => {
  appState.quiz.timerLeft--;
  updateTimerUI(appState.quiz.timerLeft);
  if (appState.quiz.timerLeft <= 0) { stopTimer(); autoAdvance(); }
}, 1000);
```
The SVG ring's `strokeDashoffset` is updated each second to animate the countdown visually.

**Score Classification:**
After a quiz session, the result page classifies the score:
- 90% and above → Excellent 🏆
- 70–89% → Good Job 😊
- 50–69% → Average 🙂
- Below 50% → Keep Trying 💪

### 8.4 Database Seeding

The question bank contains 180 questions across six categories (30 per category). All questions are defined in the `QUESTION_BANK` Python dictionary in `app.py` and are seeded into the SQLite `questions` table only once at application startup. The questions are stored with four option columns (`option_a` through `option_d`) and an integer `answer` field (0–3) indicating the correct option index.

### 8.5 Responsive Design

The application uses a dark-themed design with CSS custom properties for consistent theming:
```css
:root {
  --bg-primary: #0F0F1A;
  --accent: #7C3AED;
  --text-primary: #F1F5F9;
}
```
Media queries handle the sidebar collapse on mobile, card layout changes, and font size adjustments for small screens. The quiz card and option buttons reflow into a single column on narrow viewports.

---

## 9. TESTING

### 9.1 Introduction to Testing

After the development of the QuizIQ system, comprehensive testing was conducted to verify the correctness, reliability, and usability of all modules. Testing was performed at multiple levels to identify and eliminate defects before the final submission.

### 9.2 Unit Testing

Individual modules and functions were tested in isolation:

| Module | Function Tested | Test Case | Expected Result | Status |
|--------|----------------|-----------|-----------------|--------|
| Auth | Signup with valid data | New username, valid email, strong password | Account created, redirect to login | Pass |
| Auth | Signup with duplicate username | Existing username | Error: "Username already taken" | Pass |
| Auth | Login with correct credentials | Valid username and password | Session created, navigate to dashboard | Pass |
| Auth | Login with wrong password | Invalid password | Error: "Login failed" | Pass |
| Auth | Password field validation | Password < 6 characters | Field error shown | Pass |
| Quiz | Question normalization | Question with missing option | Placeholder "Option not available" shown | Pass |
| Quiz | Timer expiry | No option selected in 15 seconds | Auto-advance, correct answer revealed | Pass |
| Quiz | Score increment | Correct answer selected | Score increases by 1 | Pass |
| API | /api/me with no session | No active session | 401 Unauthorized | Pass |
| API | /api/questions/programming | Valid category | 10 random questions returned | Pass |

### 9.3 Integration Testing

Integration testing verified that all modules work correctly together:

- **Auth to Dashboard:** After successful login, the application correctly navigates to the dashboard and displays the user's name, statistics, and recent activity fetched from the backend.
- **Category to Quiz:** Selecting a category and clicking Start Quiz correctly fetches questions from the API and transitions to the quiz page with the timer running.
- **Quiz to Result:** Completing all 10 questions correctly triggers the result page, saves the score to the database, and displays the correct performance classification.
- **Result to Dashboard:** After viewing results, returning to the dashboard correctly refreshes the statistics and activity feed to reflect the new quiz result.

### 9.4 Performance Testing

The application was tested with multiple quiz sessions to verify:

- Question fetching and rendering completes within 500ms on localhost.
- Timer interval is accurate and does not drift over a 15-second period.
- Chart.js renders the performance line chart correctly with up to 20 data points.
- The history list loads and renders correctly with 50+ quiz result records.

### 9.5 User Interface Testing

- All pages were tested on Google Chrome (latest) and Mozilla Firefox (latest).
- Mobile responsiveness was verified using Chrome DevTools device emulation for screen widths of 375px (iPhone SE), 768px (iPad), and 1920px (desktop).
- The sidebar collapse, mobile overlay, profile dropdown, and quit modal were all tested for correct behavior.
- Keyboard navigation and form submission via Enter key were verified.

### 9.6 Security Testing

- Attempting to access `/api/questions/programming` without a session returns HTTP 401.
- All SQL queries use parameterized statements; no SQL injection is possible.
- Passwords are never stored or transmitted in plaintext.
- The session cookie is configured with `HttpOnly` and `SameSite=Lax` attributes.
- Input fields with invalid data (empty username, malformed email, mismatched passwords) are rejected with clear error messages before any API call is made.

### 9.7 Bug Fixes During Testing

During testing, the following issues were identified and resolved:

- **Blank option buttons:** Some quiz questions rendered with empty option B, C, or D buttons. Fixed by adding a `normalizeQuestion()` function that validates and fills all four option slots before rendering.
- **Timer continues on page change:** The `stopTimer()` function was added to all navigation and quit actions to ensure no lingering interval callbacks.
- **Duplicate Chart.js instances:** Switching between dashboard panels multiple times created duplicate canvas charts. Fixed by destroying the existing Chart instance before creating a new one.
- **Session not persisted on refresh:** Implemented the `/api/me` endpoint check in the `init()` async function on page load to restore session state automatically.

---

## 10. MAJOR FINDINGS, CONCLUSION AND FUTURE SCOPE

### 10.1 Major Findings

Through the development and testing of the QuizIQ – Online Quiz Management System, several important findings were identified that demonstrate the effectiveness of the implemented solution.

#### 10.1.1 Effective Full-Stack Integration
- The integration between the Flask backend, SQLite database, and JavaScript frontend functioned seamlessly throughout all test scenarios.
- RESTful API communication using JSON provided a clean and maintainable interface between the frontend and backend layers.
- Server-side session management correctly maintained user authentication state across all page interactions.

#### 10.1.2 Reliable Quiz Engine
- The 15-second timer per question was found to be an appropriate time constraint that adds challenge without being unfair.
- The question normalization function successfully prevented blank option buttons from appearing, improving quiz reliability.
- The random question selection and shuffling ensured varied quiz sessions across multiple attempts in the same category.

#### 10.1.3 Useful Performance Analytics
- The line chart visualization of score history proved effective in helping users understand their score trends over time.
- The category-wise breakdown panel clearly identified which subjects a user performs best and worst in, enabling targeted practice.
- Summary statistics (total played, best, average, last score) provided an at-a-glance performance overview on the dashboard.

#### 10.1.4 Positive User Interface Experience
- The dark-themed, card-based responsive design was found to be visually engaging and easy to navigate.
- Smooth page transitions and card animation effects improved the perceived quality of the application.
- Inline form validation and descriptive error messages reduced user frustration during signup and login.

#### 10.1.5 Data Integrity and Security
- All 180 questions were correctly seeded into the database on first run without duplication.
- SHA-256 password hashing and parameterized queries ensured no security vulnerabilities were present in authentication and data retrieval.
- Foreign key constraints with cascading delete ensured referential integrity in the database.

### 10.2 Conclusion

The QuizIQ – Online Quiz Management System successfully achieves all its stated primary and secondary objectives. The project demonstrates how a complete, functional, and secure web-based quiz platform can be built using fundamental web technologies — HTML, CSS, JavaScript, Python (Flask), and SQLite — without relying on heavyweight frameworks or external services.

The system provides a comprehensive quiz experience from registration to result review, with persistent performance tracking and visual analytics. The timed quiz engine, multi-category question bank, instant result feedback, and personalized dashboard collectively deliver an engaging and educationally valuable user experience.

From a development perspective, this project provided deep practical exposure to full-stack web application design, REST API implementation, database schema design, session-based authentication, and responsive interface development. The challenges encountered during development — particularly around timer management, question validation, and chart instance management — provided valuable debugging and problem-solving experience.

The QuizIQ system serves as a strong foundation for a production-quality educational tool. With the future enhancements described below, it can evolve into a comprehensive online assessment platform suitable for classroom deployment, competitive examination preparation, and corporate training environments.

### 10.3 Future Scope

#### 10.3.1 Difficulty Levels
- Add Easy, Medium, and Hard difficulty tiers to the question bank.
- Allow users to select difficulty before starting a quiz.
- Implement dynamic scoring where harder questions earn more points.

#### 10.3.2 Leaderboard
- Implement a global or category-specific leaderboard showing top scores across all users.
- Display rank, username, and best score for each category.

#### 10.3.3 Answer Explanations
- After each question is answered, display a brief explanation of why the correct answer is right.
- This will enhance the learning value of the platform beyond mere testing.

#### 10.3.4 More Question Categories
- Expand the question bank to include categories such as Mathematics, English Grammar, Current Affairs, Geography, and Technology.
- Allow administrators to add and manage questions through a dedicated admin panel.

#### 10.3.5 Mobile Application
- Develop a native Android and iOS application using React Native or Flutter, backed by the same Flask REST API.
- Enable push notifications to remind users of daily quiz challenges.

#### 10.3.6 Real Database Server
- Migrate from SQLite to PostgreSQL or MySQL for production deployment to support concurrent users.
- Deploy the application on a cloud platform such as AWS, Heroku, or Railway.

#### 10.3.7 Timed Practice Mode and Exam Mode
- Introduce a full-exam mode where all 10 questions are shown on a single page with a total exam timer.
- Add a no-timer practice mode for relaxed learning.

#### 10.3.8 PDF Report Export
- Allow users to download their quiz history and performance analytics as a formatted PDF report.
- This is useful for academic record-keeping and performance review.

#### 10.3.9 Admin Panel
- Build a dedicated admin interface for managing users, viewing all quiz results, adding new questions, and monitoring system usage statistics.

---

## 11. LEARNING OUTCOME

The development of the QuizIQ – Online Quiz Management System provided a comprehensive learning experience across multiple dimensions of modern software development. The following are the key learning outcomes gained through this project.

### 11.1 Real-World Problem Solving
This project required identifying a genuine gap in accessible, self-paced digital quiz tools and designing a practical solution. Translating the problem into functional software requirements, system design, and working code developed critical analytical and engineering thinking skills.

### 11.2 Full-Stack Web Development
The project provided end-to-end exposure to full-stack development:
- Designing semantic HTML structures for a single-page application.
- Writing modular, maintainable CSS with custom properties, animations, and responsive layouts.
- Implementing complex client-side logic in JavaScript including state management, dynamic DOM manipulation, timer control, and chart integration.
- Building a Flask backend with route handling, middleware decorators, and JSON API responses.

### 11.3 REST API Design and Integration
Designing and consuming RESTful API endpoints provided practical understanding of:
- HTTP methods (GET, POST) and status codes.
- JSON data exchange between client and server.
- The Fetch API and async/await patterns in JavaScript.
- Protecting routes with authentication middleware.

### 11.4 Database Design and SQL
Working with SQLite reinforced foundational database skills:
- Designing normalized table schemas with appropriate constraints.
- Writing SQL queries with JOINs, aggregate functions (COUNT, MAX, AVG), ORDER BY, and LIMIT.
- Using parameterized queries to prevent SQL injection.
- Understanding foreign key relationships and cascading operations.

### 11.5 Security Fundamentals
The project introduced practical web application security concepts:
- Password hashing with SHA-256 and salt prefixes.
- Server-side session management and session cookie configuration.
- Input validation on both client and server sides.
- Protection of API endpoints from unauthenticated access.

### 11.6 Debugging and Problem Solving
Several bugs encountered during development — including blank quiz options, timer persistence across page navigations, and Chart.js duplicate instance errors — developed systematic debugging skills and the ability to trace issues across the full application stack.

### 11.7 UI/UX Design Principles
Designing the dark-themed, responsive interface provided experience with:
- Color theory and accessibility considerations in dark themes.
- CSS animation and transition design.
- Responsive layout techniques using Flexbox and CSS Grid.
- Mobile-first design thinking and media query implementation.

### 11.8 Data Visualization
Integrating Chart.js for performance analytics developed skills in:
- Selecting appropriate chart types for different data (line chart for trends).
- Configuring chart options, tooltips, and scales.
- Managing chart lifecycle (creation, update, destruction) in a dynamic single-page application.

### 11.9 Project Planning and Structured Development
Following a structured development process from requirement gathering to testing taught:
- Breaking down a large project into manageable modules.
- Prioritizing features for a minimum viable product.
- Testing each component independently before integration.
- Writing technical documentation alongside development.

### 11.10 Documentation and Presentation Skills
Preparing this project report strengthened professional writing and communication skills including technical report structure, system documentation, table and diagram creation, and presenting technical concepts in clear academic language.

Overall, the QuizIQ project provided a rich, practical learning experience that consolidates theoretical BCA curriculum knowledge into a tangible, functional software product, preparing the team for professional software development roles.

---

## 12. ADVANTAGES AND LIMITATIONS

### 12.1 Advantages

- **No Installation Required for Users:** The system runs in any modern web browser. Users only need to visit the URL and create an account.
- **Persistent Performance Tracking:** All quiz results are stored in the database and accessible at any time through the history and analytics panels.
- **Real-Time Timed Quiz Environment:** The 15-second countdown timer per question closely simulates real competitive and academic examination conditions.
- **Six Diverse Categories:** Coverage of Programming, Aptitude, General Knowledge, Science, History, and Sports makes the platform useful for a wide range of learners.
- **Randomized Question Delivery:** Random selection of 10 questions from a pool of 30 per category and client-side shuffling ensures each session is unique.
- **Visual Performance Analytics:** Line charts and category progress bars provide intuitive insight into score trends and subject strengths.
- **Secure Authentication:** SHA-256 password hashing and server-side session management ensure user credentials are protected.
- **Responsive Design:** The dark-themed interface adapts seamlessly to mobile, tablet, and desktop screen sizes.
- **Lightweight Deployment:** The application runs on a single Python process with a file-based SQLite database, requiring no external server or cloud infrastructure.
- **Instant Feedback:** After each question, the correct answer is visually highlighted, giving immediate feedback to the learner.

### 12.2 Limitations

- **No Difficulty Levels:** All questions are of uniform difficulty. Advanced users may find some categories too easy after multiple attempts.
- **No Question Explanations:** The system reveals the correct answer but does not provide an explanation or reference for why it is correct, limiting its educational depth.
- **SQLite for Single User / Low Concurrency:** SQLite is not suitable for high-concurrency production environments with many simultaneous users.
- **Static Question Bank:** Questions are hardcoded in the Python file and seeded once. Adding new questions requires modifying the source code and clearing the database.
- **No Leaderboard:** There is no comparative feature that allows users to see how they rank against other users.
- **No Password Recovery:** The system does not implement a "Forgot Password" or email-based password reset feature.
- **Session Lost on Server Restart:** Since `app.secret_key` is regenerated on every server start using `secrets.token_hex(32)`, all active sessions are invalidated when the server restarts.

---

## 13. SCREENSHOTS

*(Insert actual screenshots at each placeholder below when converting to DOCX/PDF)*

### Screenshot 1 – Login / Signup Page
**[INSERT SCREENSHOT: Authentication page showing Login and Signup card forms with dark theme background]**

Description: The authentication page displays two toggle-able cards — Login and Signup. The login form accepts username and password with inline validation. The signup form collects username, email, password, and confirm password fields. The background features the QuizIQ branding with a hero image.

---

### Screenshot 2 – Dashboard Home Panel
**[INSERT SCREENSHOT: Dashboard showing greeting, statistics cards, score ring, recent activity, and mini performance chart]**

Description: The dashboard home panel displays a personalized greeting with the user's name, three summary statistic cards (Quizzes Played, Best Score, Average Score), an animated circular score ring showing the last quiz result, a recent activity list of the last three attempts, and a line chart showing score trends.

---

### Screenshot 3 – Category Selection Panel
**[INSERT SCREENSHOT: Six category cards in a grid layout with Programming, Aptitude, GK, Science, History, Sports]**

Description: The categories panel shows six quiz category cards with emoji icons, category names, and descriptions. The selected card is highlighted with a purple border. A sticky action bar at the bottom shows the selected category and a "Start Quiz" button.

---

### Screenshot 4 – Quiz Page (Question with Timer)
**[INSERT SCREENSHOT: Quiz card showing a question, four option buttons (A, B, C, D), countdown timer ring, progress bar, and score]**

Description: The quiz interface displays the current question text, four labeled option buttons, a 15-second SVG countdown ring timer, a progress bar at the top, the question number (e.g., "Question 3 of 10"), and the live score. One option is highlighted as selected.

---

### Screenshot 5 – Quiz Answer Feedback
**[INSERT SCREENSHOT: Quiz card after answering, showing correct answer in green and wrong selection in red]**

Description: After an answer is submitted, the correct option button turns green and any incorrectly selected option turns red. All buttons are disabled. The quiz transitions to the next question after a brief delay.

---

### Screenshot 6 – Result Page
**[INSERT SCREENSHOT: Result page showing score, performance badge, emoji, circular ring, and action buttons]**

Description: The result page displays the quiz completion message, the user's final score (e.g., 8/10), a performance classification badge (e.g., "Good Job! 😊"), the category name, a result message, and animated confetti for high scores. Buttons are provided to restart the quiz or return to the dashboard.

---

### Screenshot 7 – Quiz History Panel
**[INSERT SCREENSHOT: History list showing multiple quiz entries with category emoji, date, and color-coded score badges]**

Description: The history panel lists all past quiz attempts sorted by most recent. Each entry shows the category emoji, category name, date and time of the attempt, and a color-coded score badge (green for good, amber for average, red for poor performance).

---

### Screenshot 8 – Performance Analytics Panel
**[INSERT SCREENSHOT: Performance page with summary stats, full line chart, and category breakdown progress bars]**

Description: The performance analytics panel shows four summary stat cards at the top, followed by a full-width line chart of all quiz scores over time. Below the chart, a category breakdown section displays horizontal color-coded progress bars with average scores and attempt counts for each category attempted.

---

## 14. REFERENCES AND BIBLIOGRAPHY

### 14.1 References

#### 14.1.1 Python Software Foundation
- Python Official Documentation — https://www.python.org
- Referenced for Python 3 programming concepts, built-in modules (hashlib, secrets, sqlite3), and standard library usage.

#### 14.1.2 Flask Documentation
- Flask Official Documentation — https://flask.palletsprojects.com
- Used for Flask application setup, routing, session management, request/response handling, and API development.

#### 14.1.3 SQLite Documentation
- SQLite Official Documentation — https://www.sqlite.org/docs.html
- Referenced for SQL syntax, table creation, parameterized queries, PRAGMA foreign_keys, and aggregate functions.

#### 14.1.4 Mozilla Developer Network (MDN)
- MDN Web Docs — https://developer.mozilla.org
- Referenced extensively for HTML5 semantic elements, CSS3 properties (custom properties, flexbox, grid, animations), and JavaScript ES6+ features including Fetch API, async/await, IntersectionObserver, and DOM manipulation.

#### 14.1.5 Chart.js Documentation
- Chart.js Official Documentation — https://www.chartjs.org/docs
- Used for line chart configuration, dataset options, tooltip customization, and chart instance lifecycle management.

#### 14.1.6 ChatGPT, OpenAI
- https://chat.openai.com
- Used for assistance in coding, debugging, documentation preparation, and project development guidance.

#### 14.1.7 W3Schools
- https://www.w3schools.com
- Referenced for quick reference on HTML, CSS, and JavaScript syntax and examples.

### 14.2 Bibliography

#### 14.2.1 Flask Documentation
- Pallets Projects. Flask Documentation.
- https://flask.palletsprojects.com/en/latest/
- Used for creating RESTful APIs, session management, and integrating Python backend with the web frontend.

#### 14.2.2 SQLite Documentation
- SQLite Consortium. SQLite Documentation.
- https://www.sqlite.org/docs.html
- Referenced for lightweight database design, SQL query writing, and Python sqlite3 module usage.

#### 14.2.3 MDN Web Docs – JavaScript
- Mozilla Developer Network. JavaScript Reference.
- https://developer.mozilla.org/en-US/docs/Web/JavaScript
- Used for all client-side scripting including ES6 features, DOM API, Fetch API, and Web Timers.

#### 14.2.4 MDN Web Docs – CSS
- Mozilla Developer Network. CSS Reference.
- https://developer.mozilla.org/en-US/docs/Web/CSS
- Referenced for responsive design, animations, transitions, CSS variables, Flexbox and Grid layout.

#### 14.2.5 Chart.js Documentation
- Chart.js Contributors. Chart.js Documentation.
- https://www.chartjs.org/docs/latest/
- Used for implementing score history line charts and configuring chart visual themes.

#### 14.2.6 Python Documentation – hashlib
- Python Software Foundation. hashlib — Secure hashes and message digests.
- https://docs.python.org/3/library/hashlib.html
- Referenced for SHA-256 password hashing implementation.

#### 14.2.7 Educational Technology Literature
- Various online articles and tutorials related to quiz application design, web-based assessment systems, and single-page application architecture patterns.
- Referenced for understanding best practices in interactive learning platform design.

---

*End of Report*

---

**QuizIQ – Online Quiz Management System**
Department of Computer Application (BCA)
Manjunatha Pai Memorial Government First Grade College
of Professional & Business Management, Karkala – 574104
Academic Year: 2025-26
