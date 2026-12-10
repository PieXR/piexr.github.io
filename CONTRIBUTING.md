# How to update the PieXR website

You can do everything in your web browser. You do not need to install anything.

## The rules

1. Every change needs approval from the lab leader or the lab website manager before it goes live.
2. Edit your own pages only, unless you are asked to help with others.
3. Keep writing short, simple, and clear. Use plain words.
4. Never post phone numbers, home addresses, student IDs, grades, or anyone's private information.
5. Only list a person or post their photo if they have agreed.

## Edit an existing page (for example, your profile)

1. Go to https://github.com/PieXR/PieXR.github.io
2. Open the file. Your profile is in `_people/your-name.md`.
3. Click the pencil icon (Edit).
4. Make your change.
5. Click **Commit changes...**, choose **Create a new branch for this commit and start a pull request**, then click **Propose changes**.
6. Click **Create pull request**. Add a one-line note about what you changed.

That's it. You will get an email when it is approved or if changes are needed.

## Add something new

1. Open the matching file in `templates/` and copy its text.
2. Go to the right folder (for example `_projects/`), click **Add file**, then **Create new file**.
3. Name the file in lowercase with dashes, for example `adaptive-placement.md`. For news and papers, start with the date or year, for example `2027-03-15-chi-paper-accepted.md`.
4. Paste the template, fill it in, and delete lines you don't need.
5. Follow step 5 and 6 above to propose your change.

| To add | Template | Folder |
|---|---|---|
| A person | `templates/person.md` | `_people/` |
| A project | `templates/project.md` | `_projects/` |
| A paper | `templates/publication.md` | `_publications/` |
| A news post | `templates/news.md` | `_news/` |
| A grant or award | `templates/funding.md` | `_funding/` |

## Link things together

Each person, project, and paper has a short ID. It is the file name without `.md`.
For example, `_people/jane-doe.md` has the ID `jane-doe`.

- In a project, list the people who work on it: `people: [jane-doe, sam-lee]`
- In a paper, list lab members and projects: `people: [jane-doe]` and `projects: [adaptive-placement]`

The site does the rest. Your profile will show your projects, papers, and news on its own.
Empty sections are hidden, so leave out what you don't have.

## Photos

- Square, at least 600 by 600 pixels, under 500 KB, JPG.
- Name it after your ID, for example `jane-doe.jpg`.
- Upload it to `assets/img/people/` (**Add file**, then **Upload files**), in the same pull request as your profile change.
- Project images go in `assets/img/projects/`. Use 16:9, at least 1200 pixels wide.

## Not comfortable with GitHub?

Open an issue instead: go to the **Issues** tab, click **New issue**, and pick **Request a website change**. The website manager will make the change for you.
