# site-shell Specification

## Purpose

Navigation, page previews and deployment of the site at magicalminishop.com.

## Requirements

### Requirement: Menu and cart panels
Every page SHALL have a header with a menu and a cart panel that close with the Escape key.

#### Scenario: Escape
- **WHEN** a panel is open and the visitor presses Escape
- **THEN** it closes

### Requirement: Page changes
Moving to another page SHALL start at its top, fading between pages where the browser supports it.

#### Scenario: Reduced motion
- **WHEN** the visitor's device asks for reduced motion
- **THEN** pages change without the fade

### Requirement: Beta switch
One setting, `BETA` in `src/data/site.js`, SHALL control the Beta tag in the header and page titles.

#### Scenario: Launch
- **WHEN** it is set to false
- **THEN** the Beta tags go away

### Requirement: Real page files
The build SHALL write an HTML file for every page with its own title, description and link preview, plus a sitemap.

#### Scenario: Sharing a product
- **WHEN** a product's address is shared
- **THEN** the preview shows that product's name, without running the site's scripts

### Requirement: Automated build and deploy
The site SHALL be built on pull requests, and deployed to GitHub Pages on every push to `main`.

#### Scenario: Push to main
- **WHEN** a commit reaches `main` and its build passes
- **THEN** magicalminishop.com serves the new build
