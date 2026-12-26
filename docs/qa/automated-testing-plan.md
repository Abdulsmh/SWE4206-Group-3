
 Exam Assistant – Automated Testing Plan

Project: Exam Assistant  
Course: SWE4206 – Open-Source Software Development  
Subteam: QA Testing and DevOps  
Prepared by: Abdussalam Muhammad Hassan  
Role: Automated Testing and API Quality Assurance  
Document Status: Initial Draft



 1. Introduction

This document defines the proposed automated testing approach for the Exam Assistant application.

The purpose is to verify that the application's major features behave as expected, that invalid inputs are handled correctly, and that the application provides reliable responses.

Automated tests will be developed alongside application development and updated as the implementation evolves.

 2. Testing Objectives

The testing objectives are to:

1. Verify the correctness of examination lookup.
2. Verify the study tips functionality.
3. Verify the study plan generation functionality.
4. Test input validation and course code normalisation.
5. Ensure examination information agrees with the official examination data file.
6. Verify appropriate error handling when services are unavailable.
7. Detect regressions when developers introduce changes.
8. Provide repeatable evidence of software quality.

 3. Scope of Testing

 3.1 Features to be tested

- Examination lookup.
- Study tips generation.
- Study plan generation.
- Input validation.
- Course code normalisation.
- Unknown course handling.
- Examination date validation.
- API response handling.
- Model service failure handling.

 3.2 Features outside the current scope

- User account management.
- Reminders and notifications.
- Editing examination data within the application.
- Courses that are absent from the official examination data file.

 4. Proposed Test Cases

| Test ID | Test Scenario | Expected Result |
|---|---|---|
| AT-001 | Submit empty input | Application rejects the request with a clear validation message. |
| AT-002 | Submit input exceeding 500 characters | Application rejects the input. |
| AT-003 | Submit a course code in lowercase | Course code is normalised and recognised when it exists. |
| AT-004 | Submit a course code with extra spaces | Extra spaces are handled correctly. |
| AT-005 | Search for an unknown course | Application reports that the course was not found without inventing examination details. |
| AT-006 | Request examination details | Returned date, time and venue agree with the official examination data file. |
| AT-007 | Request study tips | Application returns relevant study guidance. |
| AT-008 | Request a study plan before an examination | Generated plan fits the time remaining before the examination. |
| AT-009 | Request a study plan for a past examination | Application identifies that the examination date has passed. |
| AT-010 | Model service is unavailable | Application displays a clear error instead of crashing or returning a misleading response. |

 5. Testing Levels

 5.1 Unit Testing

Individual functions and components will be tested independently.

Examples:
- Input validation functions.
- Course code normalisation.
- Examination data lookup.
- Study plan date calculations.

 5.2 API Testing

API endpoints will be tested to verify:

- Correct request handling.
- Expected HTTP status codes.
- Correct response structures.
- Input validation.
- Error handling.

 5.3 Integration Testing

Integration tests will verify that different application components work together.

Examples:
- API integration with examination data.
- API integration with the model service.
- Correct handling of model service failures.

Model responses should be mocked where appropriate to make tests repeatable and avoid unnecessary model downloads.

 6. Proposed Testing Tools

The final testing tools will be selected after the Backend team confirms its technology stack.

Possible tools include:

- Pytest for Python applications.
- HTTPX for testing Python APIs.
- Jest or Vitest for JavaScript applications.
- Supertest for Node.js APIs.
- GitHub Actions for automated test execution.

 7. Test Execution and Reporting

Each test should record:

- Test ID.
- Test description.
- Input data.
- Expected result.
- Actual result.
- Test status (Pass or Fail).
- Evidence or error details.

Failed tests should be documented and reported to the appropriate development team through GitHub Issues.

 8. Continuous Testing

Automated tests should be executed:

1. During local development.
2. Before submitting relevant pull requests.
3. Through the project's CI workflow when configured.
4. After developers fix reported defects.

 9. Quality Assurance Requirements

- Examination facts must be obtained from the official examination data file.
- The language model must not invent examination dates, times or venues.
- Invalid input must be handled safely.
- Unknown courses must not receive fabricated examination information.
- Past examination dates must be identified.
- Service failures must produce understandable error messages.
- Tests should be repeatable and independent of external model availability wherever practical.

 10. Conclusion

This testing plan establishes the initial quality assurance approach for Exam Assistant.

The test cases and testing tools will be refined in collaboration with the Backend and Frontend teams as the application implementation becomes available.
