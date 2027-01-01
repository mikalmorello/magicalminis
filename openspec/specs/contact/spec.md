# contact Specification

## Purpose

The contact form, which is a preview that sends nothing during beta.

## Requirements

### Requirement: Form off until configured
The form SHALL send nothing until a form ID is set in `src/data/contact.js`.

#### Scenario: No form ID
- **WHEN** a visitor opens the contact page and no ID is set
- **THEN** the send button is disabled and the page says messages are not sent yet

### Requirement: Result of sending
With a form ID set, the form SHALL tell the visitor whether the message was sent.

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
