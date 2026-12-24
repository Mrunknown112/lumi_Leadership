# AI Leadership Program landing page

Plain HTML, CSS and JavaScript. There is nothing to install or build.

| Path | What it is |
| --- | --- |
| `index.html` | Main landing page |
| `software-developer/index.html` | Software Developer course page |
| `product-manager/index.html` | Product Manager course page |
| `syllabus/index.html` | Curriculum page opened by the syllabus popup |
| `curriculum-product-manager.js` | Product Manager modules and topics, shown on the landing page and the curriculum page |
| `lead-popup.js` | The two popup forms, shared by all pages. Filling "Get this course" opens all paid topics in that browser |
| `assets/` | Images, videos, icons and fonts |

## Publish with GitHub Pages

1. Put everything in this folder at the top level of the repository, so `index.html` is not inside another folder.
2. On GitHub open **Settings > Pages**.
3. Under **Build and deployment** choose **Deploy from a branch**, then `main` and `/ (root)`, and save.

Form details are not sent anywhere yet. Connect the lead system at the `TODO` in `lead-popup.js`, and the main form (`id="enroll"`) in `index.html`.
