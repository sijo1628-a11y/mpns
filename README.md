# Al-Ghalbi Virtual Assistant
Bilingual (English/Arabic) chatbot that answers only from the approved Q&A in `kb.js`.

## Publish on GitHub Pages
1. Create a repository on github.com.
2. **Add file > Upload files**, upload these files (not the zip), and commit.
3. **Settings > Pages > Deploy from a branch**, choose `main` and `/ (root)`, save.
4. After a minute or two the site is at `https://USERNAME.github.io/REPOSITORY/`.

## Edit answers
Edit `kb.js` on GitHub. Each entry: id, English questions (split by `|`), English answer, Arabic questions, Arabic answer, suggestions, published.
The `experience` entry (8,000 km claim) has `false` until the company approves it.

## Not included
Admin dashboard, login, analytics and unanswered-question log need a backend server, which GitHub Pages cannot run.
Arabic wording should be reviewed by a native speaker before going live.
