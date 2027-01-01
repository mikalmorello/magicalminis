# designers Specification

## Purpose

Introducing the design team and linking each designer to their minis.

## Requirements

### Requirement: Design team
The design team page and the About page SHALL show every designer in `src/data/designers.json` with a link to their page and to their designs.

#### Scenario: See a designer's designs
- **WHEN** a visitor selects "See designs by" a designer
- **THEN** the product list opens, narrowed to that designer

### Requirement: Designer page
Each designer SHALL have a page with their card, their text and their products.

#### Scenario: Unknown designer
- **WHEN** the address names no designer
- **THEN** "Designer not found." is shown with a link to the design team

### Requirement: Designers' details need approval
Designers' names, photos and text SHALL NOT change without the owner's approval.

#### Scenario: Cleanup work
- **WHEN** other work would change a designer's details
- **THEN** it is raised with the owner first
