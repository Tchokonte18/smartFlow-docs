# Test Plan: smartFlow-docs

## 1. Purpose

This document describes how the features of smartFlow-docs are tested.
Test cases are derived from the acceptance criteria of the user stories.

## 2. Test Levels

| Level             | Tool                  | Scope                              |
| ----------------- | --------------------- | ---------------------------------- |
| Unit              | Vitest                | Validation logic                   |
| API / Integration | Vitest + Supertest    | Backend endpoints                  |
| Component         | React Testing Library | Frontend forms and views           |
| End-to-End        | Playwright            | Complete user flows in the browser |

## 3. Test Approach

- Test cases are derived using equivalence partitioning and boundary value analysis.
- Tests are written together with each feature, not afterwards.
- All tests run automatically via GitHub Actions on every push.
- Defects are tracked as GitHub issues with the label `bug`.

## 4. Test Cases: User Registration (Issue #1)

| ID        | Test Case                                            | Expected Result               | Level     | Status |
| --------- | ---------------------------------------------------- | ----------------------------- | --------- | ------ |
| TC-REG-01 | Valid email and valid password                       | 201, user created in database | API       | Passed |
| TC-REG-02 | Email without "@"                                    | 400, error on field "email"   | Unit/API  | Passed |
| TC-REG-03 | Empty email                                          | 400                           | Unit      | Passed |
| TC-REG-04 | Password with 7 characters (boundary)                | 400                           | Unit      | Passed |
| TC-REG-05 | Password with 8 characters (boundary)                | 201                           | Unit      | Passed |
| TC-REG-06 | Password without a digit                             | 400                           | Unit      | Passed |
| TC-REG-07 | Password with 73 characters                          | 400                           | Unit      | Passed |
| TC-REG-08 | Register the same email twice                        | Second request: 409           | API       | Passed |
| TC-REG-09 | Register "A@x.com" after "a@x.com"                   | 409                           | API       | Passed |
| TC-REG-10 | Stored password is hashed (starts with "$2")         | Passed                        | API/DB    | Passed |
| TC-REG-11 | Response contains neither password nor hash          | Passed                        | API       | Passed |
| TC-REG-12 | Form shows errors for invalid input                  | Error message visible         | Component | Open   |
| TC-REG-13 | Register in the browser, then redirect to login page | Redirect to login page        | E2E       | Open   |

## 5. Status Legend

- **Open:** not yet implemented
- **Passed:** automated test exists and passes
- **Failed:** test fails, bug issue created
