# Project Overworld

This is a static website. Open `index.html` to preview it. All fonts, illustrations and icons are local. No build or server software is required.

## Publish through GitHub Pages

1. Unzip the download. Create a repository such as `project-overworld` on GitHub. A public repository works with GitHub Free.
2. Upload the **contents** of the unzipped folder to the root of the `main` branch. Keep `index.html`, `styles.css`, `script.js` and the entire `assets/` folder together. Commit the files.
3. In the repository, open **Settings → Pages**. Under **Build and deployment**, choose **Deploy from a branch**, then **main** and **/(root)**. Save.
4. Open the URL shown by Pages after the deployment finishes. Test both Copy buttons and open a guide. Future commits to `main` update the site automatically.

**Keep your Minecraft whitelist enabled.** A standard GitHub Pages site is public. The page asks search engines to skip indexing it, but anyone who has the URL can see the address and gamertag. Keep private contact details, invite-only lists and credentials out of the repository.

## Use overworld.jerritory.com

1. Once you control the domain, [verify it with GitHub](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/verifying-your-custom-domain-for-github-pages) if possible.
2. In **Settings → Pages → Custom domain**, enter `overworld.jerritory.com` and save it **before** changing DNS. GitHub creates the repository’s `CNAME` file when publishing from a branch.
3. At the provider that manages DNS for `jerritory.com`, create this record. Replace `YOUR-USERNAME` with the GitHub account or organization that owns the repository.

   | Type | Name | Target |
   | --- | --- | --- |
   | CNAME | `overworld` | `YOUR-USERNAME.github.io` |

   Leave out the protocol and repository name. This record is for the website. The Java connection address stays `edu-perceived.tun.ply.gg`.
4. When GitHub’s DNS checks and certificate setup finish, enable **Enforce HTTPS**. Open `https://overworld.jerritory.com` on a phone to check the result.

## Make changes

The player-facing content lives in `index.html`. Search for the labels below.

| Find | What to edit |
| --- | --- |
| `id="address"` | The server address between the code tags. The Copy button reads that same text. |
| `ProjOverworld` | The Bedrock gamertag in the copy field and the friend instructions. |
| `26.3` | All mentions of the Java version, including the version help. |
| `WHITELIST` | Replace the fallback with your preferred public contact or access instructions. |
| `DOWNLOADS` | Each pack has an empty `data-file=""`. Add a relative file path or a real HTTPS download URL to enable its button. |
| `RULES` | Change the list items or duplicate one to add a rule. |
| `Future FAQ` | Add an FAQ here when you need it. The existing guides use native `details` and `summary` elements. |

### Add a modpack

Export a Modrinth `.mrpack` file so Prism and Modrinth users can import the same pack. Test a clean import in both launchers. Avoid sharing your personal launcher data or saved worlds.

For a local download, create a `packs/` folder beside `index.html` and add your exported file. For example, if the file is named `essentials.mrpack`, change the Essentials field to `data-file="packs/essentials.mrpack"`. Use the exact filename, including uppercase and lowercase letters. Update the description once the final mod list is known. Leave any unavailable pack’s field empty.

### Files and references

- `styles.css` holds layout, colors, responsive rules and reduced-motion support.
- `script.js` handles copy feedback, pack links, theme preference and navigation.
- `assets/overworld.webp` is the supplied logo. The valley and campfire scenes were illustrated for this site. The DM Sans font license is included in `assets/fonts/`.
- GitHub’s guides cover [publishing from a branch](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site), [subdomains](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site#configuring-a-subdomain) and [HTTPS](https://docs.github.com/en/pages/getting-started-with-github-pages/securing-your-github-pages-site-with-https).
- [Prism’s import guide](https://prismlauncher.org/wiki/getting-started/download-modpacks/) explains supported modpack formats.
