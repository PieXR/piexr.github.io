# PieXR Lab website

Source files for the website of the **PieXR Lab** (Pervasive Intelligence & Everyday eXtended Reality) at Kennesaw State University.

- Live site: https://piexr.github.io (planned official address: https://piexr.kennesaw.edu)
- Lab members who want to update the site: read [CONTRIBUTING.md](CONTRIBUTING.md)
- Owner and lab manager: the admin guides are kept privately in the PieXR Team (Lab Administration channel).

## Where things live

| Folder | What it holds |
|---|---|
| `_people/` | One file per person |
| `_projects/` | One file per project |
| `_publications/` | One file per paper |
| `_news/` | One file per news post |
| `_funding/` | One file per grant or award |
| `_data/lab.yml` | Lab settings: contact, hiring notice, research areas |
| `assets/img/` | Photos and logos |
| `templates/` | Copy these to add new items |

The site is built by GitHub Pages with Jekyll. Every approved change goes live in about two minutes.
To preview the site on your own computer: install Ruby 3.3, run `bundle install` once, then `bundle exec jekyll serve` and open http://localhost:4000.
