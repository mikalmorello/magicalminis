# contact Specification

## Purpose

The contact form, which sends visitors' messages to the owner.

## Requirements

### Requirement: Shared form
The contact page SHALL use the form shared by all the owner's sites (`public/contact-form.js`, kept the same on every site), which asks for a name, email and message and sends them through Formspree.

#### Scenario: Required field empty
- **WHEN** a visitor sends the form with a required field empty
- **THEN** the browser asks for it and nothing is sent

### Requirement: Result of sending
The form SHALL tell the visitor whether the message was sent.

#### Scenario: Sent
- **WHEN** the form service accepts the message
- **THEN** the form clears and a thank-you is shown

#### Scenario: Failed
- **WHEN** the form service cannot be reached or refuses the message
- **THEN** the visitor is asked to try again, and what they wrote is kept

### Requirement: No email address in the code
The site SHALL NOT contain the address that messages go to.

#### Scenario: Reading the source
- **WHEN** someone searches the code or the built site
- **THEN** the inbox address is not there
