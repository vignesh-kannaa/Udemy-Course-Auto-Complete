# Udemy Course Auto-Complete

A lightweight Chrome extension for completing or resetting a Udemy with a single click.

## Features

- **Complete course** — marks every unchecked course item in the active sidebar
- **Reset course** — clears every checked course item
- **Open all sections** — expands collapsed course sections to reveal the full curriculum

The extension uses the page’s native click flow so the browser performs the real UI interaction, which helps when the course content is controlled by a framework.

## Notes

- This does not complete RolePlay activities, because those are real-time AI interactions
- Uses `activeTab` + `scripting` permissions only
- Runs only on the page you are viewing at the moment you click the extension
- Stores no data and makes no external requests
