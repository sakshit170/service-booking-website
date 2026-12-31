Task 04 – Test and Deploy

Project

ServiceBook – Web Development Internship

Objective

To test the ServiceBook website for mobile responsiveness, keyboard accessibility, and failed requests before preview.

Tools Used

- Visual Studio Code
- HTML, CSS and JavaScript
- Google Chrome Developer Tools
- GitHub

Inputs

- Previous task output (Task 03)
- practice-data.csv
- Synthetic practice data

Original-to-Output Workflow

1. Used the previous Task 03 project as the baseline.
2. Opened the website using Live Server.
3. Tested the website in iPhone 16 mobile view.
4. Checked keyboard navigation using Tab and Enter.
5. Simulated an offline condition using Chrome Network tools.
6. Captured screenshots and recorded the results in validation-report.csv.

Validation Results

- T01 – Mobile responsiveness: PASS
- T02 – Keyboard navigation: PASS
- T03 – Failed request: NEEDS IMPROVEMENT

Evidence

- mobile-test.png
- keyboard-test.png
- failed-request-test.png
- validation-report.csv

Assumptions

All practice data is fictional and used only for learning purposes.

Limitations

- Testing was performed in a local browser environment.
- Offline mode showed a connection error.
- A custom application-level failed-request message still needs verification.
- No real customer data or production systems were used.

Result

Mobile and keyboard checks passed. Offline testing was performed and documented. Further improvement is needed for failed-request handling.