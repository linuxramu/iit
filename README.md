# IIT Preparation & Exam Tracker

A high-fidelity, interactive, and premium web application designed to track syllabus progress for students preparing for **JEE Mains**, **EAPCET**, and the **Telangana Intermediate Board** (1st and 2nd Year).

This tracker runs purely in the browser with **no complex build steps**, making it light, fast, and extremely easy to host on static web servers like **GitHub Pages**.

---

## 🚀 Key Features

- **Multi-Exam Tracking:** Seamlessly switch between three primary tabs: **JEE Mains**, **EAPCET**, and **TS Intermediate Board**.
- **Subject Categorization:** Sub-tabs for **Mathematics**, **Physics**, and **Chemistry** under each exam.
- **Prepopulated Syllabi:** Loaded with the complete list of chapters for all subjects and exams, including specific labelings for TS Intermediate Junior (`[Jr]`) and Senior (`[Sr]`) chapters.
- **Instant Local Storage:** Any changes you make to a chapter's **Status**, **Target Month**, **Target Day**, or **Remark** are automatically saved in your browser's local storage (`localStorage`). No databases or server configuration required.
- **Export & Import Backups:** Prevent data loss by downloading your progress as a `.json` backup file. Easily restore it on another browser or device at any time.
- **Custom Chapter Addition:** Add your own custom sub-topics, test series, or specific chapters with custom status and target dates.
- **Dynamic Search & Filtering:** Filter chapters instantly by name or by status (Not Started, In Progress, Completed, Needs Revision).
- **Stunning UI/UX:** Responsive, modern design with:
  - Gorgeous dark/light theme support.
  - Interactive progress bars and cards highlighting completion metrics.
  - Custom colored badges reflecting chapter status.
  - Smooth micro-animations and animations.

---

## 🛠️ How to Run Locally

Since this app is built with pure HTML, CSS, and JavaScript, you don't need to install any node modules or libraries.

### Option 1: Direct File Launch
1. Double-click the `index.html` file in your file explorer.
2. The tracker will load in your default web browser immediately.

### Option 2: Local Web Server (Recommended)
Running via a local web server ensures standard security features work properly in all circumstances.

- **Python 3:** Run the following command in the workspace directory:
  ```bash
  python -m http.server 8000
  ```
  Then, open your browser and navigate to `http://localhost:8000`.

- **VS Code Live Server:** Right-click `index.html` and choose **Open with Live Server**.

---

## 🌐 Deploying to GitHub Pages

Deploying this project to GitHub Pages directly from the `main` branch is incredibly simple:

1. **Create a GitHub Repository:**
   - Go to [github.com](https://github.com) and create a new repository (e.g., `iit-prep-tracker`).
2. **Push the Files to GitHub:**
   - Run the following commands in this directory:
     ```bash
     git init
     git add .
     git commit -m "Initial commit of IIT Prep Tracker"
     git branch -M main
     git remote add origin https://github.com/YOUR-USERNAME/iit-prep-tracker.git
     git push -u origin main
     ```
     *(Be sure to replace `YOUR-USERNAME` with your actual GitHub username).*
3. **Enable GitHub Pages:**
   - Go to your repository page on GitHub.
   - Click on the **Settings** tab.
   - On the left sidebar, click on **Pages** (under the "Code and automation" section).
   - Under **Build and deployment**:
     - **Source:** Select **Deploy from a branch**.
     - **Branch:** Select `main` and set the folder directory to `/ (root)`.
     - Click **Save**.
4. **Access Your Site:**
   - In a minute or two, GitHub will generate a link to your live site, usually at:
     `https://YOUR-USERNAME.github.io/iit-prep-tracker/`
