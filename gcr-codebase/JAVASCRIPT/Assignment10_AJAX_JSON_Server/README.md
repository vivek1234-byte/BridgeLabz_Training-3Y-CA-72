# Assignment 10 – AJAX, XMLHttpRequest, Fetch, Axios & JSON Server

Each question has its own isolated folder containing its `db.json` (at least 5 sample records), HTML page, and JavaScript file, configured to run on a dedicated JSON Server port.

## Starting JSON Server for Each Question

> Use `json-server@0.17.4` so query parameters such as `?q=`, `?email=`, `?day=`, `?priority=`, and `?completed=` work out of the box.

| Q | Folder | Port | Start Command |
|---|--------|------|---------------|
| 1 | `Q1_LiveSearch` | `3001` | `npx json-server@0.17.4 --watch Q1_LiveSearch/db.json --port 3001` |
| 2 | `Q2_EmployeeStatus` | `3002` | `npx json-server@0.17.4 --watch Q2_EmployeeStatus/db.json --port 3002` |
| 3 | `Q3_TaskManager` | `3003` | `npx json-server@0.17.4 --watch Q3_TaskManager/db.json --port 3003` |
| 4 | `Q4_MultiAPIDashboard` | `3004` | `npx json-server@0.17.4 --watch Q4_MultiAPIDashboard/db.json --port 3004` |
| 5 | `Q5_TimetableViewer` | `3005` | `npx json-server@0.17.4 --watch Q5_TimetableViewer/db.json --port 3005` |
| 6 | `Q6_UserRegistration` | `3006` | `npx json-server@0.17.4 --watch Q6_UserRegistration/db.json --port 3006` |
