# Blog placeholders for server-side code

The previously mounted blog sub-app at `/blog` (via `require('../Blog/app')`) has been removed.

- Keep using the REST API under `/api/blog` implemented via `server/routes/blog.js`, `server/controllers/blogController.js`, and `server/models/BlogPost.js`.
- Add server-only utilities or background jobs related to the blog here if needed.
