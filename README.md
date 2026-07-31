## Vanilla JS Dashboard Lab: Student Management

> A frontend vanilla JavaScript application demonstrating clean DOM manipulation and state management. Built to showcase modern ES6 features, core CRUD operations, and scalable event delegation while maintaining strict separation of concerns.

### Overview

This project is an interactive Student Management dashboard built purely with HTML, CSS, and modern JavaScript (ES6). It serves as a frontend learning sandbox to demonstrate how to dynamically render UI elements, handle user inputs, and manage local state without relying on heavy frontend frameworks. The codebase prioritizes maintainable file organization and single-source event delegation to avoid spaghetti code.

### Features

* **Dynamic DOM Manipulation:** Leverages template literals and element creation to seamlessly inject and update student cards in the browser.
* **Event Delegation:** Attaches a single event listener to a parent container to manage "Edit" and "Delete" clicks, ensuring scalable and clean event handling.
* **In-Memory Storage:** Utilizes a temporary array structure to handle data mutation (`push`, `filter`, `map`, `find`) during the active browser session.
* **Real-time Search:** A case-insensitive filter that updates the DOM instantly based on matches to the student's name or major.

### Tech Stack

* **Markup / Styling:** HTML5, CSS3
* **Logic:** Vanilla JavaScript (ES6)
* **Environment:** Any modern Web Browser

---

### UI Interactions

The application runs entirely in the browser. Here is how the core CRUD operations map to user actions:

| Operation | Trigger | Description |
| --- | --- | --- |
| **Create** | Submit `Add Student` form | Pushes a new student object into the state array and re-renders the DOM. |
| **Read** | Page Load / Clear Search | Iterates over the internal state array to display all current student records. |
| **Update** | Click `Edit` / Submit Form | Populates the form, switches to update mode, modifies the target object in the array, and re-renders. |
| **Delete** | Click `Delete` | Prompts for confirmation, filters the target ID out of the state array, and removes the element from the view. |
| **Search** | Click `Search` | Filters the displayed array data based on the provided keyword. |

---

### Data Schema (Internal State)

Within `script.js`, the application manages state using an array of objects. New records are dynamically assigned a unique timestamp ID and follow this exact structure:

```javascript
{
  id: 1718912345678, // Dynamically generated via Date.now()
  name: "Student Name",
  major: "Course of Study",
  gpa: 3.8
}

```

---

### Getting Started

To run this dashboard locally on your machine, follow these steps:

1. Clone this repository to your local machine.
2. Open your file explorer and navigate to the project directory.
3. Double-click the `index.html` file to open it in your preferred web browser.
4. *Note: Since this is a static frontend application, there is no need to run `npm install` or spin up a local development server.*