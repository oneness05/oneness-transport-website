<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

## Published article and tool directories

- Add each new or meaningfully updated published blog entry to `lib/blog-articles.ts` (the single shared blog-card catalog). Include its real publication date, title, description, category, read time, image path and descriptive alt text. The blog index renders this catalog in newest-first order, and the homepage automatically features the newest eight entries. Do not append separate hard-coded cards to either page.
- Keep the article route, catalog entry and sitemap in the same editorial PR. Follow all existing human editorial approval and deployment gates; never add unapproved articles to main. Verify the homepage, blog and sitemap after the authorized deployment.
- For new calculators, update the shared `components/TruckingToolsGrid.tsx` registry after tests pass, along with the dedicated route and sitemap. The homepage and /tools use the same cards and availability status.
