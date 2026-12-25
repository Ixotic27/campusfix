# Planning notes

## Users

- Student: reports issues, comments, sees all issues
- Admin: does the same and can also change the status or delete an issue

New accounts are always students. The first admin is set by hand in the database.

## Pages

- Login / Sign up
- Issue board
- Report issue
- Issue detail
- Admin dashboard

## Tables

- users: id, name, email, password_hash, role, created_at
- issues: id, title, description, category, location, priority, status, created_by, created_at
- comments: id, issue_id, user_id, body, created_at

created_by and user_id point to users. issue_id points to issues.

## API

| Method | Path | Use |
|---|---|---|
| GET | /api/issues | list issues |
| GET | /api/issues/:id | one issue |
| POST | /api/issues | add an issue |
| PATCH | /api/issues/:id | change status |
| DELETE | /api/issues/:id | delete an issue |
| GET | /api/issues/:id/comments | list comments |
| POST | /api/issues/:id/comments | add a comment |
| POST | /api/auth/register | sign up |
| POST | /api/auth/login | log in |
| POST | /api/ai/suggest | AI suggestion |

## Not in the first version

Photo upload, email alerts, maps, chat
