# Brian Tay Chess

The public site is plain HTML, CSS, and JavaScript. Edit the page files directly. GitHub Pages serves them without a build step.

| To edit | File |
| --- | --- |
| Homepage | [index.html](index.html) |
| Biography | [my-story.html](my-story.html) |
| Tournament results and titles | [milestones--awards.html](milestones--awards.html) |
| Photos and videos | [gallery.html](gallery.html) |
| Club archive | [brians-chess-club.html](brians-chess-club.html) |
| Chess Life article | [article-from-us-chess-the-fighting-five.html](article-from-us-chess-the-fighting-five.html) |
| Public email link | [contact-me.html](contact-me.html) |
| Colors, spacing, and layouts | [assets/site.css](assets/site.css) |
| Photo viewer | [assets/gallery.js](assets/gallery.js) |

Each page contains its own navigation. If you add or rename a page, update the navigation links and [sitemap.xml](sitemap.xml). Existing media keeps its original `uploads/` URLs. For a new gallery photo, copy an existing linked image, update its two URLs, and write a short description in the image’s `alt` attribute.

The directories named after pages contain redirect files for older links that omit `.html`. Edit the HTML files in the repository root when changing page content.

## Preview locally

From the repository directory, run the command below and open [localhost:8000](http://localhost:8000).

```powershell
python -m http.server 8000
```

## Publish on GitHub Pages

1. In the repository, open **Settings → Pages**. Under **Build and deployment**, select **Deploy from a branch**, then **main** and **/(root)**. Save and test the GitHub preview. [GitHub publishing guide](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
2. In your GitHub account settings, open **Pages** and add `briantaychess.com` for verification. Add the TXT record GitHub supplies in your DNS dashboard, then return to GitHub and click **Verify**. Keep this TXT record in DNS. [GitHub domain verification guide](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/verifying-your-custom-domain-for-github-pages)
3. In the repository’s **Settings → Pages**, set the custom domain to `www.briantaychess.com` and save. The existing site uses this as its canonical address. GitHub creates the `CNAME` file on `main`. Pull the change before your next local edit. [GitHub custom-domain guide](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site)
4. At Namecheap, open **Domain List → Manage → Advanced DNS → Host Records**. Replace the Weebly web records for `@` and `www` with the following records. Keep mail, verification, and any unrelated records. If either website hostname has an old Weebly AAAA record or URL redirect, remove that conflicting record as well. [Namecheap host-record guide](https://www.namecheap.com/support/knowledgebase/article.aspx/434/2237/how-do-i-set-up-host-records-for-a-domain/)

| Type | Host | Value |
| --- | --- | --- |
| A | `@` | `185.199.108.153` |
| A | `@` | `185.199.109.153` |
| A | `@` | `185.199.110.153` |
| A | `@` | `185.199.111.153` |
| CNAME | `www` | `guineapig25.github.io` |

Once GitHub passes the DNS check and issues the certificate, enable **Enforce HTTPS**. Test both hostnames and check that the apex redirects to `www`. Check a few deep links, the gallery, the club PDF, and the contact email link. Keep Weebly active until these checks pass. Export a backup from the Weebly editor and review its page list and your DNS zone for unpublished pages or additional subdomains before canceling Weebly hosting. [Weebly site export guide](https://www.weebly.com/app/help/us/en/topics/back-up-your-site)
