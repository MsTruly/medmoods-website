# MedMoods Insights launch and search audit

Vercel reports both marketing domains verified. The apex permanently redirects to the canonical `https://www.medmoods.com` host. The web app has its own hostname and deployment. The marketing site previously had no sitemap or robots route in the source. The blog adds both routes, uses canonical URLs and excludes private invitations, editor pages and unlaunched articles from its sitemap. The editorial studio sends a noindex directive.

The keyword choices below are qualitative observations from reviewing English search results for tracking journals, side-effect logs, medication review preparation, and medication tracking tools. The results include patient worksheets and clinical or government guidance. The blog can serve the reader looking for a practical record to fill in and bring to a visit. No volume, ranking or difficulty estimate has been validated.

| Guide | Primary query | Intent | Release |
| --- | --- | --- | --- |
| Start a medication journal | how to start a medication journal | journal format and sample entry | Launch |
| Track medication side effects | how to track medication side effects | repeatable observation log | Launch |
| Medication review appointment | how to prepare for a medication review appointment | visit preparation | Launch |
| Starting a medication | what to record when starting a new medication | first-week notes and follow-up | Launch |
| Multiple medications | how to keep track of multiple medications | current medication list | Launch |
| Describe side effects | how to describe medication side effects to your doctor | conversation preparation | Launch |
| Track mood | how to track mood while taking medication | daily check-in workflow | Launch |
| Tracking app features | what to look for in a medication tracking app | product evaluation | Launch |
| Medication timeline | how to create a medication timeline | reconstruct dates and changes | Launch |
| Share anonymously | share medication experiences anonymously | privacy in a community | Launch |
| Personal experiences | why track personal medication experiences | reasons to keep a record | Follow-up draft |
| Medication and supplement journal | medication and supplement journal | combined record | Follow-up draft |
| Care partners | how to help someone organize their medications | consent-based organization | Follow-up draft |
| Medication history | how to organize your medication history | organize past and current records | Follow-up draft |
| MedMoods overview | MedMoods medication experience app | brand and product discovery | Follow-up draft |

Editorial access uses the existing MedMoods Supabase Auth project. Configure `BLOG_SUPABASE_URL` and `BLOG_SUPABASE_PUBLISHABLE_KEY` in the marketing deployment and grant editor membership to an explicitly selected account. The newsletter collects opt-ins in Supabase. Sending campaigns and including unsubscribe links require a configured email campaign workflow. `BLOG_LAUNCH_DATE` is set when the launch articles go public.

Measure organic search in the canonical URL-prefix property. Review indexed pages, impressions, clicks and queries for the homepage and the /blog path. Compare the first full 28-day period with the following period once both are available. The XML sitemap and URL Inspection help with discovery and do not establish indexing.

- [Google Search Central sitemap guidance](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap)
- [Google Search Console setup and reports](https://developers.google.com/search/docs/monitor-debug/search-console-start)
