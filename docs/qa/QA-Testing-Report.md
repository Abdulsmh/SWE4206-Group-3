 QA Testing and DevOps Report

Project: Exam Assistant  
Course: SWE4206 – Open-Source Software Development  
Team: Group 3  
QA Engineer: Abdussalam Muhammad Hassan  
Subteam: QA Testing & DevOps  
Date: 26 December 2026

---

 1. Introduction

This report documents my contributions to the Quality Assurance (QA) Testing and DevOps activities for the Exam Assistant project.

The objective was to verify backend functionality through automated testing, improve API health-check coverage, and establish Continuous Integration (CI) using GitHub Actions.

 2. Testing Environment

The following environment was used:

| Component | Version / Tool |
|---|---|
| Operating System | Windows |
| Node.js | v24.12.0 |
| npm | 11.6.2 |
| Backend Framework | Express.js |
| Testing Framework | Node.js built-in test runner |
| Database Testing | PGlite |
| CI Platform | GitHub Actions |
| CI Runtime | Node.js 22 |

 3. Testing Activities

The backend test suite was executed using:

```bash
npm ci
npm test
```

The automated tests cover the following areas:

 3.1 API Testing

- Course examination lookup.
- Handling of unlisted courses.
- Requests for missing course codes.
- Study tips generation.
- Study plan generation.
- Validation of empty and excessively long messages.
- Invalid request handling.
- Model unavailability.
- Model timeout handling.
- Invalid model responses and retry behaviour.

 3.2 Unit Testing

- Course code recognition across different letter cases and spacing.
- Prevention of ordinary words being interpreted as course codes.
- User intent recognition.
- Study plan duration validation.
- Date calculation and formatting.
- Study schedule generation and topic coverage.

 3.3 Database Testing

- Reading course information from database tables.
- Handling unknown courses and courses without examination records.
- Generating study plans for courses without listed topics.

 4. Additional Test Implemented

I added an automated API health-check test to `backend/test/api.test.js`.

Test case: Health endpoint reports the model as offline when the model server responds with HTTP 503.

Expected behaviour:

- The API health endpoint should remain accessible.
- The HTTP response should be successful.
- The returned JSON should indicate that the model is offline.

Expected response:

```json
{
  "status": "ok",
  "model": "offline"
}
```

Result: PASSED.

This test improves coverage of the backend's health-check behaviour when the model service is unavailable.

 5. Test Execution Results

The complete backend test suite was executed successfully.

| Result | Number |
|---|---:|
| Total tests | 21 |
| Passed | 21 |
| Failed | 0 |
| Cancelled | 0 |
| Skipped | 0 |

Overall result: PASS

The test execution completed in approximately 8.64 seconds.

 6. Continuous Integration Implementation

I created a GitHub Actions workflow:

`/.github/workflows/backend-ci.yml`

The workflow automatically:

1. Checks out the repository.
2. Sets up Node.js.
3. Installs backend dependencies using `npm ci`.
4. Executes backend tests using `npm test`.

The workflow is triggered by pushes and Pull Requests.

The Actions versions were also updated to Node.js 24-compatible releases to address the deprecation warning reported during the initial workflow execution.

CI verification: Two successful Backend CI runs were recorded during implementation.

 7. GitHub Contribution History

All contributions were submitted through my personal branch:

`abdussalam-backend-qa`

The following commits document my work:

| Commit | Contribution |
|---|---|
| `8427bc4` | Added HTTP 503 health-check test |
| `df1b8f8` | Added automated backend CI workflow |
| `41341aa` | Updated GitHub Actions versions |

Pull Request: #4

Destination repository: `usmanmasud/SWE4206-Group-3`

Target branch: `auwalu-branch`

Pull Request status: Open, awaiting review and merge.

 8. Conclusion

The backend automated test suite completed successfully, with all 21 tests passing and no failures.

An additional API health-check test was implemented, and a GitHub Actions workflow was established to automate backend testing during pushes and Pull Requests.

These activities contribute to improving the reliability, maintainability, and quality assurance process of the Exam Assistant project.

Prepared by: 
Abdussalam Muhammad Hassan  
QA Testing & DevOps Subteam  
SWE4206 – Group 3