# Public Job List API

Returns a paginated list of open, publicly visible jobs using a compact job-card payload. The endpoint is unauthenticated and does not include candidate-specific compatibility or application data.

## Endpoint

```http
GET /api/v1/public/job/
```

The legacy unprefixed route `/public/job/` is also available. Only `GET` is supported.

The endpoint returns jobs that are published, not deleted, active under job and company moderation, and still within their application deadline (or with no deadline). Jobs that do not meet these visibility rules are omitted.

## Query parameters

All parameters are optional. UUID-list parameters accept comma-separated UUIDs or repeated parameters. Values within one list filter match **any** supplied value; different filters combine with **AND**. For example:

```http
GET /api/v1/public/job/?job_role=<uuid1>,<uuid2>&work_mode=<uuid3>&page=1&page_size=20
```

| Parameter | Type | Behavior |
|---|---|---|
| `company_id` | UUID list | Match any company UUID. |
| `category_id` | UUID list | Match any role-category UUID. |
| `job_role` | UUID list | Match any job-role UUID. |
| `job_type` | UUID list | Match any job-type UUID. |
| `work_mode` | UUID list | Match any work-mode UUID. |
| `work_shift` | UUID list | Match any work-shift UUID. |
| `experience_min_years` | Number | Requested lower bound in years; matches jobs with no maximum or a maximum at least this value. Must be non-negative. |
| `experience_max_years` | Number | Requested upper bound in years; matches jobs with no minimum or a minimum at most this value. Must be non-negative. |
| `city` | UUID list | Match any city UUID or a close spelling of that city's name in the job location. |
| `state` | UUID list | Match any state UUID. |
| `min_salary` | Integer | Lower salary bound; matches jobs whose maximum salary is at least this value. |
| `max_salary` | Integer | Upper salary bound; matches jobs whose minimum salary is at most this value. |
| `skills` | UUID list | Match jobs requiring at least one of the listed skill UUIDs. |
| `is_free_for_candidates` | Boolean | Filter by whether applying is free for candidates. |
| `search` | String | Search title, description, and location. Terms under 3 characters use case-insensitive substring matching. Longer terms use trigram similarity for title/location and substring matching for description. |
| `ordering` | String | `published_at`, `-published_at`, `created_at`, or `-created_at`. Defaults to `-published_at`. During search, results keep search-rank ordering. |
| `page` | Integer | Page number; defaults to `1`. |
| `page_size` | Integer | Results per page; defaults to `10`, maximum `100`. |

Salary bounds are independent overlap limits. To match jobs overlapping a salary interval, send both `min_salary` and `max_salary`. Invalid UUIDs and invalid filter values return `400` with field errors.

## Response

Successful responses use the standard paginated envelope. Each item contains only the public card fields below.

```json
{
  "success": true,
  "message": "Success",
  "data": [
    {
      "id": "a1b2c3d4-e5f6-7890-abcd-ef1234567890",
      "slug": "backend-engineer-acme",
      "title": "Backend Engineer",
      "company_name": "Acme Pvt Ltd",
      "company_logo": "https://cdn.example.com/logos/acme.png",
      "experience": {
        "min_years": 2.0,
        "max_years": 5.0
      },
      "salary": {
        "min": "800000.00",
        "max": "1200000.00",
        "currency": "INR"
      },
      "location": "Bengaluru",
      "skills": {
        "required": ["Python"],
        "additional": ["PostgreSQL"],
        "custom": []
      },
      "published_at": "2026-10-01T10:00:00+05:30"
    }
  ],
  "pagination": {
    "count": 1,
    "total_pages": 1,
    "current_page": 1,
    "next": null,
    "previous": null
  }
}
```

`experience.min_years` / `max_years` are nullable numbers. `salary.min` / `max` are nullable decimal strings, and `salary.currency` is a nullable currency code. Company name and logo use the job's explicit value when set, otherwise the associated company's value; a missing logo is returned as an empty string. `skills.required`, `skills.additional`, and `skills.custom` contain skill names only. `published_at` is an ISO 8601 datetime or `null`.

Invalid filters return HTTP `400` in the standard error shape:

```json
{
  "success": false,
  "message": "Invalid filter value.",
  "errors": {
    "job_role": ["\"not-a-uuid\" is not a valid UUID."]
  }
}
```

## Get full job details by slug

Use the `slug` returned in a job-card item to fetch the full public job detail:

```http
GET /api/v1/jobs/<slug>/
```

For example, for the card above:

```http
GET /api/v1/jobs/backend-engineer-acme/
```

Authentication is optional. The response uses the full public job detail shape documented in [Candidate Job Slug API](./candidate-job-slug-api.md#job-detail-by-slug). An unknown or unavailable slug returns `404` with `errors.code = JOB_NOT_AVAILABLE`. Use the slug exactly as returned; slug lookup is case-sensitive.

### Slug detail response shape

The successful response uses the standard success envelope. `data` is one full job detail object, rather than a paginated list:

```json
{
  "success": true,
  "message": "Success",
  "data": {
    "id": "a1b2c3d4-e5f6-7890-abcd-ef1234567890",
    "slug": "backend-engineer-acme",
    "title": "Backend Engineer",
    "company": {
      "id": "b2c3d4e5-f6a7-8901-bcde-f12345678901",
      "company_name": "Acme Pvt Ltd",
      "company_logo": "https://cdn.example.com/logos/acme.png"
    },
    "created_by": { "id": "c3d4e5f6-a7b8-9012-cdef-123456789012", "name": "Alex" },
    "company_name": "Acme Pvt Ltd",
    "company_logo": "https://cdn.example.com/logos/acme.png",
    "description": "Build and maintain backend services.",
    "responsibilities": "Design APIs and operate production services.",
    "education_level": { "id": "…", "level": "Bachelor's Degree" },
    "education_specialization": "…",
    "english_proficiency": "…",
    "notice_period": 30,
    "job_role": { "id": "…", "name": "Backend Engineer" },
    "role_category": { "id": "…", "name": "Engineering" },
    "job_type": { "id": "…", "name": "Full-time" },
    "work_mode": { "id": "…", "name": "Hybrid" },
    "work_shift": { "id": "…", "name": "Day" },
    "experience_min_years": 2.0,
    "experience_max_years": 5.0,
    "salary_min": "800000.00",
    "salary_max": "1200000.00",
    "currency": { "id": "…", "code": "INR", "name": "Indian Rupee" },
    "salary_period": "yearly",
    "internship_duration_months": null,
    "is_pan_india": false,
    "perks_benefits": [],
    "location": "Bengaluru",
    "required_skills": [{ "id": "…", "name": "Python" }],
    "additional_skills": [{ "id": "…", "name": "PostgreSQL" }],
    "custom_skills": [],
    "match_threshold": 1,
    "is_free_for_candidates": false,
    "number_of_openings": 2,
    "is_walk_in": false,
    "is_online_interview": true,
    "compatibility_score": null,
    "compatibility_tips": [],
    "compatibility_breakdown": null,
    "can_apply": false,
    "reason": null,
    "badge_active": false,
    "applied": false,
    "status": 1,
    "published_at": "2026-10-01T10:00:00+05:30",
    "application_deadline": null,
    "expired_at": null,
    "views_count": 42,
    "applications_count": 5,
    "created_at": "2026-09-28T09:00:00+05:30",
    "updated_at": "2026-10-01T10:00:00+05:30",
    "closed_at": null
  }
}
```

Optional or unset job data can be `null` or empty. The nested `company` object may be `null`; top-level `company_name` and `company_logo` use the job's display values. Candidate-specific compatibility and application fields can vary when a candidate authenticates.

## Related API

The full candidate browse API, including candidate-specific fields, is documented in [jobs-public-api.md](./jobs-public-api.md). Slug-based detail and application behavior is covered in [candidate-job-slug-api.md](./candidate-job-slug-api.md).
