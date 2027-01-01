# products Specification

## Purpose

Showing the minis: the product list, each product's page, and their pictures.

## Requirements

### Requirement: Product data in one file
Products SHALL come from `src/data/products.json`, and adding one there SHALL be enough to give it a card, a page, a link preview and a sitemap entry.

#### Scenario: New product
- **WHEN** a product is added to the file and the site is deployed
- **THEN** it has a card and its own page

### Requirement: Product list
The products page SHALL list all products, newest first, and can be narrowed to one designer.

#### Scenario: Choosing a designer
- **WHEN** a visitor picks a designer in the filter
- **THEN** only that designer's products are shown, and the address can be shared

### Requirement: New badge
The three most recently added products SHALL carry a "new" badge.

#### Scenario: A fourth newer product
- **WHEN** a newer product is added
- **THEN** the oldest of the three badges goes away

### Requirement: Product page
A product's page SHALL show its name, price, description, designer, availability and facts, up to three pictures, and up to three other minis with the same designer's first.

A product MAY list more than one designer. It is then credited "Made by a collab or artists" with the designers' pictures overlapped, and counts as a product of each of them.

#### Scenario: Collab
- **WHEN** a visitor opens a product made by two designers
- **THEN** it reads "Made by a collab or artists" and links to the design team

#### Scenario: Missing fact
- **WHEN** a product has no value for a fact
- **THEN** that fact reads "To be added"

#### Scenario: Unknown product
- **WHEN** the address names no product
- **THEN** "Product not found." is shown with a link to all products

### Requirement: No ordering during beta
Until the shop opens, the quantity and "Add to cart" controls SHALL be disabled, and the page SHALL say ordering is not open.

#### Scenario: Visiting a product
- **WHEN** a visitor opens a product page during beta
- **THEN** nothing can be ordered or paid for

### Requirement: Replaceable image host
Product data SHALL store image keys, never image addresses, and the host SHALL be chosen by build settings.

#### Scenario: Changing host
- **WHEN** the image host settings change
- **THEN** pictures load from the new host without changing products or components

#### Scenario: Picture does not load
- **WHEN** a hosted picture fails to load
- **THEN** the product's local picture is shown, marked "sample image"
