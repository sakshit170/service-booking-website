# Task 03 – Mock API Integration

## Project Overview
This project demonstrates mock API integration for the ServiceBook website. It loads service records and allows users to submit a service booking.

## Tools Used
- HTML
- CSS
- JavaScript
- Visual Studio Code
- Google Chrome
- Live Server

## Files Included
- practice-data.csv – Contains 24 synthetic service records.
- data-dictionary.csv – Describes the data fields.
- validation-template.csv – Contains three validation test cases and their results.
- mock-api.js – Provides mock service and booking functions.
- app.js – Handles service loading and booking submission.
- mock-api.html – Displays the application.

## Steps Performed
1. Created synthetic service data.
2. Created mock service and booking functions.
3. Added a loading message while services are being loaded.
4. Displayed available services on the webpage.
5. Added service selection and booking functionality.
6. Added input validation.
7. Tested normal input, missing input, and invalid service ID.

## Assumptions
- All service records are fictional practice data.
- The mock API simulates a one-second response delay.
- A valid service ID must exist in the service list.
- No real customer information is used.

## Limitations
- This project uses JavaScript mock functions, not a real backend API.
- Booking data is not permanently stored.
- No real payment or booking confirmation service is connected.

## Validation
Three test cases (T01, T02, and T03) were performed. Results are recorded in validation-template.csv.