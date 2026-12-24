# Jobs Page Filter Audit and Changes

**Scope:** Current `/jobs` page and the backend jobs browse endpoint.

**Verification:** Source-level review only. I did not run the app, browser, API, lint, or tests.

## Changes made

| Filter | Change |
|---|---|
| Salary period and payload units | Annual range controls now store and send LPA values (for example, min `2`, max `10`), plus `salary_period=yearly`. The backend converts annual LPA bounds to stored yearly rupees before filtering. Per Month controls send rupees per month (for example, min `20000`, max `50000`) with `salary_period=monthly`; those values are not converted. |
| Salary sorting | The backend now accepts `salary_min` and `-salary_min`, sorts the complete paginated result set by salary, and places undisclosed salaries last. The UI's local per-page sort remains aligned with the server result. |
| Filter refresh | Expanded the jobs page's filter snapshot key to include role IDs, city IDs, experience bounds, salary period, and ordering. Changes to those filters now trigger a new request instead of restoring the initial job list. |
| Fallback job role | When master data is unavailable and the sidebar uses popular role slugs, selecting a role now sends the role phrase as search text rather than submitting a non-UUID as `job_role`. |
| City fallback | Added a backend `city_name` filter for city names/slugs and location text. The adapter now uses it when a city UUID is unavailable and no longer scans only the first 100 jobs or returns a client-side page that ignores other filters. |
| Salary labels | Active salary chips now distinguish annual from monthly bounds. |

The backend browse view's OpenAPI parameters now describe the salary units: monthly bounds are rupees per month and yearly bounds are LPA. It also documents `city_name` and salary ordering. No database migration is needed because the job model already stores `salary_period` as `monthly` or `yearly`.

## Filters intentionally not shown

Per the requested scope, the page does not expose `stateId`, `isFreeForCandidates`, skills, or company filters. The backend still supports state, free-to-apply, skills, and company query parameters; these are not reported as defects for this page.

## Files involved

- Landing UI and API adapter: `src/components/jobs/job-filters-sidebar.tsx`, `src/components/jobs/jobs-content.tsx`, `src/lib/jobs-data.ts`, `src/lib/api/jobs.ts`, and `src/types/jobs.ts`.
- Backend: `D:\hirance\backend\apps\jobs\services\filters.py` and `D:\hirance\backend\apps\jobs\views\browse.py`.
