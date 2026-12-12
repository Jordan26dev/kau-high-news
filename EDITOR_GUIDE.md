# KHPES News editor guide

This is the operating guide for the public website and its Sanity editor. The website is built with Next.js, but editors do not need to edit code. Sanity manages public stories, photos, staff profiles, the logo, and homepage text. Google Drive/Form/Sheets may be used separately for private submissions and review; they do not publish to the website.

## Quick start

- Open the website's `/studio` address and sign in with your own Sanity account.
- Select **Stories** to create, edit, publish, unpublish, or remove stories.
- Select **News crew** to maintain public profiles.
- Select **Homepage & site settings** to edit the masthead logo and favicon, homepage text/sections, featured story, crew group photo, and public contact details.
- Changes saved as drafts are not public. Publishing makes the change live; allow up to about 10 seconds for the website cache to refresh.
- In the Studio's top bar, choose **View public site** to open the public site in a new tab.
- To return to the website from Studio, switch back to the public-site tab or use its homepage link.

Use the production Studio carefully: publishing and deleting affect the live site. Each editor should have an individual Sanity account; do not share passwords.

## One-time setup

### 1. Confirm project access

1. Sign into [sanity.io/manage](https://www.sanity.io/manage) with the school-approved account.
2. Open the existing **Kau High News** project. Do not create another project if this one already exists.
3. The production website is configured with the project's ID and the `production` dataset. Do not change these values unless the website administrator directs you.
4. Ask the project administrator to invite new editors to the existing project. Give only the access they need.

### 2. Local development (technical backup only)

1. Copy `.env.local.example` to `.env.local`.
2. Set `NEXT_PUBLIC_SANITY_PROJECT_ID` to the existing project ID; keep `NEXT_PUBLIC_SANITY_DATASET=production`.
3. In Sanity project settings under **API → CORS origins**, add the exact local website origin, such as `http://localhost:3000`, and allow credentials.
4. Run `npm run dev`, open `http://localhost:3000/studio`, and sign in.

### 3. Deployed site (Vercel administrator)

1. In Vercel, open the Kau High News project → **Settings → Environment Variables**.
2. Confirm `NEXT_PUBLIC_SANITY_PROJECT_ID` is the ID of the existing Sanity project and `NEXT_PUBLIC_SANITY_DATASET` is `production` for Production and any needed Preview environment.
3. Add the deployed website origin to Sanity **API → CORS origins** and allow credentials. Add only domains the school uses.
4. Redeploy after changing Vercel environment variables. Open the deployed site's `/studio` address and sign in.

No Sanity API write token belongs in `.env.local` or browser code. Sanity Studio handles editor authentication directly.

## Publish a story

1. Open `/studio` and sign in.
2. Select **Stories**, then choose **Create**. To update an existing story, open it from the list instead of creating a duplicate.
3. Complete the fields below. Sanity saves edits as a draft while you work.
4. Review the story, image descriptions, credits, and link preview fields. This site does not currently provide a draft preview; verify the public page after publishing.
5. Choose **Publish** only when the story is approved for public release. Keep it as a draft if it is not ready.

Published stories appear on the front page, section pages, and their own story page. The homepage usually refreshes published content within about 10 seconds. Drafts stay private in Sanity. Edit or unpublish stories from the same studio.

### Story fields

- **Headline:** The public story title; required, up to 160 characters.
- **Story URL:** Use **Generate** from the headline. Keep a published URL stable; changing a published slug can break links already shared.
- **Section:** Select News, Sports, or Clubs. This determines which section page lists the story.
- **Subtitle:** Optional short line below the headline.
- **Short summary:** Required description used on story cards, the homepage, and as the default sharing summary.
- **Byline:** Required public author name. Use **Crew profile** when the writer has a News Crew profile; otherwise enter a guest/outside writer's approved display name. A selected profile supplies the public byline and connects the story to that profile.
- **Publication date:** Required date shown with the story and used to order stories. Check it before publishing or scheduling a past story.
- **Reading time:** Display text shown with the byline. It starts at "1 min read"; adjust it to match the story length.
- **Story photo:** Optional lead/hero image. Add a useful photo description (alt text) and a caption/credit when appropriate. Choose a sensible crop/hotspot if Sanity offers one.
- **Tags:** Optional short topic labels shown on the article page.
- **Story text and inline photos:** Use this field for new stories. Add text blocks for paragraphs, headings, subheadings, or quotations. Add a **Story photo** block between text blocks to place an image in the story. Each inline image needs a description; caption and credit are optional.
- **Older story text (legacy):** Retained so older published stories continue to work. Do not start a new article in this field.

### Images and credits

- Use images the school or newsroom has permission to publish. Confirm names and context with the photographer/editor and follow school photo/privacy rules.
- Add descriptive alt text for meaningful images. Describe the important visible information; do not write "image of" unless it improves clarity.
- Captions identify relevant context. Credits identify who took or supplied the image. Do not guess a photographer.
- WebP is recommended and Sanity may show a warning for another format, but other formats can still be used. Delivery optimization does not replace or permanently convert the original uploaded asset.
- The website requests responsive, compressed image sizes from Sanity's image CDN and uses modern formats when supported. Staff do not need to convert every photo.
- Avoid uploading huge, unrelated, duplicate, or private images. Removing an image from a story is different from deleting its asset from Sanity.

### Search and social sharing

1. Open a story's **Search & social sharing** group.
2. Optionally enter a shorter search/social headline and description. If left blank, the story headline and summary are used.
3. Optionally add a landscape **Social sharing image**. The story photo is used by default. Add an image description when you choose a separate image.
4. Publish the story. The page provides search metadata and Open Graph/X/Twitter link-preview metadata. Social platforms may cache old previews; allow time for their caches to refresh.

## Edit, unpublish, or delete a story

- **Edit:** Open the story, update the fields, and publish the changes to update the public version. Leaving edits unpublished preserves the current public version.
- **Unpublish:** Use Sanity's document actions to unpublish. The story should no longer appear as a public story, but the document remains available in Studio as a draft.
- **Delete:** Use the document menu only when the story should be permanently removed from Sanity. Deleting a story can remove its public URL and its editorial record. Prefer unpublishing when you may need to restore or reference it later.
- **Images:** Do not delete a Sanity image asset just because one story no longer uses it; assets may be shared with other content. Check references first.
- Before changing/removing published content, confirm with the editor/advisor and preserve a copy if school policy requires it.

## Change the homepage

1. Open **Homepage & site settings** in the Studio.
2. Use **Homepage sections** to show or hide the featured story, more stories, section links, latest stories, About, editor's note, News Crew, and contacts. Hiding a section does not delete its content.
3. Use **Featured story** to edit the empty-front-page message and featured-story labels/sidebar copy. Choose a story in **Choose featured story**; if left blank, the newest published story is selected automatically. Turning off **Show featured story on homepage** hides that selected/default featured story from the homepage story lists too. It remains on its own story page and category page.
4. Use **Story lists** to change headings/intros and descriptions for News, Sports, Clubs, and list sections. **Number of additional stories** controls the number of stories shown in the extra top-stories list.
5. Use **About the paper** to edit About copy and the editor's note. These are separate homepage sections with their own visibility switches.
6. Use **Meet the news crew** for its heading, introduction, and optional group photo/caption. Use **Newsroom contacts** to edit the public contacts and its heading/introduction.
7. Click **Publish** on the settings document. Saving as a draft does not change the public site.

The existing layout and style are intentionally kept consistent. Editors can change the text, photos, featured story, and visibility of the built-in homepage sections. Creating a new kind of section or changing the page layout requires a code change and redeployment.

The top masthead label/navigation and the News, Sports, and Clubs navigation links are part of the site design; they are not editable in Sanity. Contact details are public when the contacts section is enabled.

## Change the yearly logo and favicon

1. Open **Homepage & site settings** in the Studio.
2. Open **Masthead & branding** and upload the current school-year logo to **Site logo**.
3. Add a short logo description for accessibility. To change the browser-tab icon, upload a square PNG (512 × 512 is recommended) to **Site favicon**.
4. Publish the settings document. The favicon is served from Sanity, so no Vercel dashboard or redeploy is needed. Browsers may keep the previous icon cached briefly.

The uploaded logo appears in the site masthead and page transition. If no logo is set, the site uses its built-in text masthead and seal. If no favicon is set, the built-in school seal is used as the browser icon.

## Add public newsroom contacts

1. Open **Homepage & site settings** and select **Newsroom contacts**.
2. Add a contact with a short name such as **News tips**, **Corrections**, or **Faculty adviser**. Add a short purpose, a public email, and/or a public website URL.
3. Add more entries as needed. Reorder the contacts by dragging them in the list.
4. In **Homepage sections**, turn on **Show newsroom contacts**, then publish the settings document.

The contact section appears near the bottom of the homepage when enabled. Only use contact details explicitly approved for public use by the school. Prefer a shared newsroom or school address; do not publish a student's personal email, phone number, or other private contact information.

## Manage the News Crew

1. Open **News crew** and create a **News crew profile** for each person.
2. Enter their name, generate a profile URL, add their role, club/group if applicable, and a short bio.
3. Optionally upload a profile photo and provide its required photo description.
4. Adjust **Display order** to choose the order on the homepage. Turn off **Show in Meet the News Crew** to keep a profile off the homepage without deleting it.
5. Publish the profile. The public homepage will show it, and the profile page will list stories connected to that person.
6. Open **Homepage & site settings** → **Meet the news crew** to add the group photo, its required description, and an optional caption/credit. Publish the settings when ready.

When editing a story, choose a **Crew profile** to connect it to a profile. The selected profile's name is used as the public byline, and readers can open the profile and its published stories. For a guest or outside writer, leave **Crew profile** empty and enter their name in **Byline** instead.

The Studio has a **View public site** button in its top bar. It opens the newspaper in another tab so you can check published changes; return to the Studio tab to keep editing.

## Google Drive submissions and review

Google Drive/Form/Sheets are a separate newsroom workflow; nothing submitted or approved there publishes automatically. Sanity is where the authorized editor creates and publishes the public article.

If the newsroom uses a Shared Drive:

1. Writers make a copy of the newsroom story template for each assignment and save it in the private **Submissions** folder.
2. They fill out one submission Form per story and paste the link to their copied Doc. Keep the Form response Sheet limited to newsroom staff.
3. A submitted Doc link does not grant access. The writer must use school-approved Drive sharing so the assigned editor and teacher can open it. Do not set drafts or the response Sheet to public access.
4. Editors and teachers use comments or Suggesting mode in the Doc. Staff record assignment, review decisions, status, and next steps in the response Sheet.
5. After the editor/teacher review is complete, the editor copies the approved final text and selected photo details into a new Sanity Story. Add any images to Sanity with descriptions/captions/credits and complete the search/social fields as appropriate.
6. Preview and publish the story in Sanity only when it is ready for public release. Update the Sheet with the public story link and Published status.

Follow the school's shared submission instructions for the approved status names, reviewer assignment, media permissions, and timing. Keep private review notes and student contact details out of Sanity's public fields.

## Photo, privacy, and publishing checks

Before publishing, confirm:

- The story is fact-checked, approved, and appropriate for a public school newspaper.
- Names, spelling, quotes, dates, section, byline, and publication date are correct.
- The writer and photographer are credited as agreed, and the school has permission to publish each image.
- Photo alt text explains the relevant visual information. Captions and credits are accurate and are not being used as a substitute for alt text.
- No private contact details, sensitive student information, confidential review notes, or unapproved images are included.
- The page title, summary, story text, links, inline photos, tags, and social preview fields display as intended.
- The public page opens and links work on both a phone-sized screen and desktop.

## Common issues

- **The Studio asks to create a project:** Do not create another project if the newsroom already has one. Ask the Vercel administrator to check the deployed `NEXT_PUBLIC_SANITY_PROJECT_ID` and `NEXT_PUBLIC_SANITY_DATASET` values and redeploy after changes.
- **Studio says it is not connected or login fails:** Ask the project administrator to add the exact website origin under Sanity **API → CORS origins** and allow credentials. The origin must match protocol, hostname, and port; `localhost` and `127.0.0.1` are different origins.
- **A story is missing from the website:** Confirm it was published, not just saved as a draft, and that it has a URL slug. Allow a short cache refresh, then reload the page.
- **A change is not public yet:** Sanity content changes require publishing the document, not redeploying the website. Code/layout changes require a Vercel deployment.
- **An image does not display:** Confirm the image is attached to the correct field and was uploaded; check that its description/caption are complete if prompted. Avoid removing shared Sanity assets.
- **A field shows a validation warning:** Read the warning. WebP warnings are recommendations, not blockers. Required fields or invalid links need to be fixed before publishing.
- **You are unsure whether to delete something:** Do not permanently delete it. Unpublish a story to remove it from public pages while retaining the Sanity document, then ask the advisor/editor.

## Annual handoff and backups

### When newsroom staff change

- Keep the Sanity project and Vercel project under school-controlled accounts or an approved school team, not a graduating student's personal account.
- Have the outgoing administrator invite the incoming advisor/editor to Sanity with the access they need. Each person should use their own account; never share passwords.
- Add an incoming technical backup to the Vercel project with appropriate project access. Confirm they can review deployments and environment-variable settings without copying secrets into a document or chat.
- Review Sanity's **API → CORS origins** and retain only the local, production, and currently needed preview origins.
- Review homepage settings, the yearly logo, contacts, crew profiles, and bylines. Update profiles for the new year; do not delete published stories just because a student graduated.
- After confirming that incoming staff can sign in and manage the systems, remove access for departing staff according to school policy.

### Back up Sanity content

- Export the `production` dataset at the end of each term and before major content changes. In the project directory, use the Sanity CLI while signed in as an authorized account: `npx sanity datasets export production kau-high-news-backup.tar.gz`. The export includes documents and assets by default.
- Keep exports in school-approved, access-restricted storage, not in the public website repository or a student's personal Drive.
- Confirm the archive exists and is non-empty. Periodically test restoring a backup to a separate test dataset; never test a restore over `production`.
- Keep a handoff note in school-owned storage with the project ID, dataset name, Vercel project, responsible administrators, and date of the last verified backup. Never include passwords or API tokens.

For a custom production domain, set `NEXT_PUBLIC_SITE_URL` to the full HTTPS site URL in Vercel's project environment variables and redeploy. On Vercel, the production project domain is used automatically if this variable is not set.

## Existing Supabase information

The website's current publishing workflow does not use Supabase. Existing Supabase users and data are not changed or deleted by this project update.
