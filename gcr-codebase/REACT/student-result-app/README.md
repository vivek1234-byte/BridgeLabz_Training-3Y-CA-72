# Student Result App (React + JSON Server)

A beginner-friendly React CRUD application that manages student records (**Name, Section, Marks, Grade**) using `React` components, `useState` (without `useEffect`), the `Fetch API`, and `JSON Server`.

## Folder Structure

```text
student-result-app/
├── db.json
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── StudentList.jsx
│   │   ├── StudentForm.jsx
│   │   └── StudentDetails.jsx
│   ├── services/
│   │   └── studentService.js
│   ├── App.jsx
│   ├── App.css
│   └── index.js
└── package.json
```

## How to Run

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start JSON Server (port `5000`):
   ```bash
   npm run server
   ```
3. In another terminal, start the React app:
   ```bash
   npm start
   ```
4. Click **Load Students** in the UI to fetch records from `http://localhost:5000/students`.
