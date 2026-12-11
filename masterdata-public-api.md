# Hirance Masterdata API

Reference for the public/read masterdata endpoints and the role-category/job-role creation routes mounted under `/api/v1/masterdata/`. The legacy unprefixed routes remain available.

## Conventions

### Authorization

Read endpoints are public unless noted. `POST /role-categories/` is available to authenticated employers and admins with `masterdata.manage`. `POST /job-roles/new/` requires an admin with `masterdata.manage`. The admin catalog CRUD and email-template tools are documented separately in [masterdata-admin-api.md](./masterdata-admin-api.md).

### Response envelope

List and object endpoints use the standard success envelope; list responses are not paginated:

```json
{
  "success": true,
  "message": "Success",
  "data": []
}
```

Validation errors use the error envelope and the status documented for that endpoint. A not-modified response from the aggregate endpoint is HTTP `304` with no response body.

### IDs and inactive records

Catalog entity IDs are UUIDs, except support type IDs, which are integers. Most lookups return active records only. Support types and education levels do not have an active filter in their current public list views. Each endpoint below notes its filter and ordering behavior.

## Aggregate catalog

### `GET /api/v1/masterdata/`

Returns all catalog groups in one request. Use `q` to request a comma-separated subset of the group keys:

```http
GET /api/v1/masterdata/?q=currencies,states,cities,job_roles
```

Supported keys are `currencies`, `salary_ranges`, `countries`, `states`, `cities`, `experience_ranges`, `job_types`, `notice_periods`, `work_modes`, `work_shifts`, `industries`, `skill_categories`, `skills`, `role_categories`, `job_roles`, `reason`, `education_list`, and `education_specializations`. Unknown keys are ignored. An empty or omitted `q` returns all groups. `reason` is the support-type collection; `education_list` is the education-level collection.

The response `data` is an object keyed by the requested catalog names. Each value has the same item shape as its corresponding endpoint below. Results include active rows except `reason` and `education_list`; items are ordered by display order or name as appropriate to the individual catalog.

The response includes an `ETag`. Send that exact value in `If-None-Match` to receive `304 Not Modified` when the cached catalog version has not changed. A changed masterdata version returns the regular `200` response and a new `ETag`.

## Catalog list endpoints

All routes below return `{ success, message, data: [...] }` with no pagination.

| GET path | Item shape | Filtering and ordering |
|---|---|---|
| `/currencies/` | `{ id, code, name }` | Active only; `code` ascending. |
| `/salary-ranges/` | `{ id, label, min_salary, max_salary, currency: { id, code, name } }` | Active only; `display_order` ascending. Salary amounts are decimals. |
| `/countries/` | `{ id, name }` | Active only; name ascending. |
| `/states/` | `{ id, name, country }` | Active only; name ascending. Optional `country_id` accepts a comma-separated list of country UUIDs. |
| `/cities/` | `{ id, name, state, featured }` | Active only; featured first, then name. Optional `state_id` is a comma-separated list of state UUIDs; `name` is a case-insensitive contains search; `featured` accepts `true`/`1`/`yes` for featured and other non-empty values for not featured. |
| `/experience-ranges/` | `{ id, label, min_experience, max_experience }` | Active only; `display_order` ascending. Experience bounds are decimal years; maximum may be null. |
| `/job-types/` | `{ id, name, display_order }` | Active only; `display_order` ascending. |
| `/notice-periods/` | `{ id, name, days, display_order }` | Active only; `display_order` ascending. |
| `/work-modes/` | `{ id, name, display_order }` | Active only; `display_order` ascending. |
| `/work-shifts/` | `{ id, name, display_order }` | Active only; `display_order` ascending. |
| `/industries/` | `{ id, name, display_order }` | Active only; `display_order` ascending. |
| `/skill-categories/` | `{ id, name }` | Active only; name ascending. Optional `s` searches the name. `include=true` adds nested `skills` using the skill item shape below. |
| `/skills/` | `{ id, name, category }` | Active only; name ascending. Optional `s` searches the flat skill list. With `category_id`, returns matching active skill categories with nested `skills` instead; `s` does not affect this category response. |
| `/education_list/` | `{ id, level, display_order }` | Ordered by `display_order`. `include=true` adds nested active `specializations` as `{ id, name, display_order }`. |
| `/education-specializations/` | `{ id, name, education_level, display_order }` | Active only; education-level display order, specialization display order, then name. Optional `education_level_id` is a comma-separated UUID list; `s` searches the name. |
| `/role-categories/` | `{ id, name, display_order }` | Active only; display order then name. Optional `s` searches the name; `include=true` adds nested `job_roles`. GET is public. |
| `/job-roles/` | `{ id, name, category, display_order }` | Active only; category display order, role display order, then name. Optional `s` searches the flat role list. With `category_id`, returns matching role categories with nested `job_roles` instead; `s` does not affect this category response. |
| `/support-type/` | `{ id, reason, description, support_related_to, specific_to }` | Ordered by display order. `support_related_to` filters using `0` = Job or `1` = Common; `specific_to` uses `0` = User or `1` = Employer. The response values for these two fields are their display labels. |

For `skill-categories/?include=true`, `skills` are `{ id, name, category }` objects. For `role-categories/?include=true` and `job-roles/?category_id=...`, nested job-role items are `{ id, name, display_order }`.

## Match threshold configuration

### `GET /api/v1/masterdata/match-threshold/`

Public endpoint returning the minimum compatibility score by match tier:

```json
{
  "success": true,
  "message": "Match thresholds retrieved.",
  "data": { "0": 0, "1": 50, "2": 70 }
}
```

Tier `0` has a minimum score of `0`; configured tiers use database values with scoring defaults as fallback.

## Recommended skills

### `GET /api/v1/masterdata/recommended-skills/`

Provide at least one of `role_id` or `category_id` (UUID). Optional `s` searches recommended skill names. If both IDs are supplied, matching recommendations for both are combined and duplicate skills are returned once.

```http
GET /api/v1/masterdata/recommended-skills/?role_id=<role-uuid>&s=python
```

Returns a list of `{ id, name, category }` objects. Inactive roles/categories and inactive skills are omitted. Results follow recommendation display order.

If both IDs are omitted, the endpoint returns `422` with a validation error for `role_id` and `category_id`.

### `GET /api/v1/masterdata/recommended-skills/by-roles/`

Returns category skills and recommendations for one or more job roles in the specified active role category. `role_category_id` is required. Supply one or more `job_role_ids` by repeating the parameter or as a comma-separated list; each role must be active and belong to that category.

```http
GET /api/v1/masterdata/recommended-skills/by-roles/?role_category_id=<category-uuid>&job_role_ids=<role-uuid-1>&job_role_ids=<role-uuid-2>
```

The response has `data.role_category` (`{ id, name, skills }`) and `data.role` (a list of `{ id, name, skills }`). Each skill is `{ id, name, category }`. Category skills come from the skill category associated with the category's first recommendation; when the category has no recommendations this list is empty. Role skill lists include active recommendations in configured order. Invalid or missing values, inactive categories, and roles outside the category return `422`.

See [recommended-skills-by-roles-api.md](./recommended-skills-by-roles-api.md) for the dedicated response example.

## Role category and job role creation

### `POST /api/v1/masterdata/role-categories/`

Available to authenticated employers and admins with `masterdata.manage`.

```json
{ "name": "Engineering", "is_active": true }
```

`is_active` is optional and defaults to `true`. Success returns HTTP `201` with `{ id, name, display_order }`; validation failures return `422`.

### `POST /api/v1/masterdata/job-roles/new/`

Admin-only (`masterdata.manage`). Creates a job role under the active `Custom` role category. `name` is required; `display_order` is optional and must be a non-negative integer. If omitted, the role is placed after the existing roles in the category. The created role is also assigned the category's recommended skills.

```json
{ "name": "Platform Engineer", "display_order": 1 }
```

Success returns HTTP `201` with `{ id, name, category, display_order }`, where `category` is the UUID of the `Custom` category. Serializer validation errors use HTTP `400`; a missing active `Custom` category returns `404`.

## Related documentation

- [Masterdata Admin API](./masterdata-admin-api.md) — staff catalog CRUD and email-template tools.
- [Recommended Skills by Roles API](./recommended-skills-by-roles-api.md) — dedicated request/response details.
