Angular + NestJS Project – Candidate Management

This project consists of an Angular frontend and a NestJS backend
designed to process XLSX files with different test cases. It includes
interactive data display, row deletion, and full table clearing with
LocalStorage persistence.

------------------------------------------------------------------------

🚀 Technologies Used

Frontend – Angular

-   Angular CLI: 16.2.16
-   Node: v21.7.1
-   Angular Material with theme:
    “@angular/material/prebuilt-themes/indigo-pink.css”
-   ngx-translate for internationalization:
    Using: TranslateModule
    Translation file: assets/i18n/en.json

Backend – NestJS

-   NestJS version: 11.0.12
-   Running on port 3000

------------------------------------------------------------------------

🌐 Project Ports

  Service              Port
  -------------------- ------
  Frontend (Angular)   4200
  Backend (NestJS)     3000

------------------------------------------------------------------------

📁 Included XLSX Files

The GitHub repository includes two XLSX files:

1.  Large XLSX file – used to test performance and bulk validation.
2.  Single-row XLSX file – used to test minimal input cases and error
    detection.

These files help validate different data-processing scenarios.

------------------------------------------------------------------------

🧩 Frontend Structure

Two components were created:

1. candidates-form

Used to upload XLSX files and manage import actions.

2. candidates-table

Displays processed candidates in a table with multiple actions.

Both components are declared and used inside the main app-component
(home).

------------------------------------------------------------------------

🧰 Additional Features

✔ Delete individual rows

Allows the user to remove specific entries directly from the table.

✔ Clear the entire table

Resets all visualized and stored data.

✔ LocalStorage persistence

All processed data is stored in LocalStorage to protect against
accidental loss.
The delete features help users correct input mistakes quickly.

✔ Zero console errors.

------------------------------------------------------------------------

📦 Installation

Backend

    cd backend
    cd candidates-backend
    npm install
    npm run start:dev

Frontend

    cd frontend
    cd candidates-frontend
    npm install
    ng serve

------------------------------------------------------------------------

📝 Notes

This project integrates Angular + NestJS following best practices for
structure, modularity, and internationalization.
The test XLSX files provide multiple scenarios for debugging and
validation.
