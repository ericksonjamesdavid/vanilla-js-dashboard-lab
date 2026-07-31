
// Data storage for students
let students = [
    { id: 101, name: 'Alice Johnson', major: 'Computer Science', gpa: 3.8 },
    { id: 102, name: 'Bob Williams', major: 'Mathematics', gpa: 3.5 },
    { id: 103, name: 'Charlie Brown', major: 'Mathematics', gpa: 3.9 },
    { id: 104, name: 'Diana Prince', major: 'Physics', gpa: 3.7 }
];

// Variable to keep track of the student being edited
let currentStudentId = null;

// Get DOM elements
const studentListDiv = document.getElementById('studentList');
const studentForm = document.getElementById('studentForm');
const studentIdInput = document.getElementById('studentId');
const studentNameInput = document.getElementById('studentName');
const studentMajorInput = document.getElementById('studentMajor');
const studentGPAInput = document.getElementById('studentGPA');
const submitStudentButton = document.getElementById('submitStudentButton');
const clearFormButton = document.getElementById('clearFormButton');
const searchKeywordInput = document.getElementById('searchKeyword');
const searchButton = document.getElementById('searchButton');
const clearSearchButton = document.getElementById('clearSearchButton');

// Function to display students using template literals and arrow functions
const displayStudents = (studentArray = students) => {
    studentListDiv.innerHTML = ''; // Clear the existing list

    if (studentArray.length === 0) {
        studentListDiv.innerHTML = '<p>No students records found.</p>';
        return;
    }

    studentArray.forEach(student => {
        const studentCard = document.createElement('div');
        studentCard.classList.add('student-card');
        studentCard.innerHTML = `
    <div class="student-info">
        <h3>${student.name}</h3>
        <p>Major: ${student.major}</p>
        <p>GPA: ${student.gpa.toFixed(2)}</p>
        <p>ID: ${student.id}</p>
    </div>
    <div class="student-actions">
        <button class="edit-button" data-id="${student.id}">Edit</button>
        <button class="delete-button" data-id="${student.id}" data-name="${student.name}">Delete</button>
    </div>
`;
        studentListDiv.appendChild(studentCard);
    });
};

// Initial display of students when the page loads
displayStudents();


// Funtion to clear the form
const clearForm = () => {
    studentIdInput.value = '';
    studentNameInput.value = '';
    studentMajorInput.value = '';
    studentGPAInput.value = '';
    currentStudentId = null;
    submitStudentButton.textContent = 'Add Student';
    submitStudentButton.classList.remove('update-mode');
};

// Event listener for adding/updating a student
studentForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const name = studentNameInput.value.trim();
    const major = studentMajorInput.value.trim();
    const gpa = parseFloat(studentGPAInput.value);
    const id = studentIdInput.value.trim() ? parseInt(studentIdInput.value) : Date.now(); // Use current timestamp as ID if not provided

    if (!name || !major || isNaN(gpa) || gpa < 0 || gpa > 4) {
        alert('Please provide valid student details: name, major, and GPA between 0 and 4.0');
        return;
    }

    if (currentStudentId) {
        // Update existing student
        students = students.map(student =>
            student.id === currentStudentId ? { ...student, name, major, gpa } : student
        );
        alert('Student updated successfully!');
    } else {
        // Add new student
        const newStudent = { id, name, major, gpa };
        students.push(newStudent);
        alert('Student added successfully!');
    }
    displayStudents(); // Re-display the updated list
    clearForm(); // Clear the form fields
});

// Event listener for clearing the form
clearFormButton.addEventListener('click', clearForm);


// --- SEARCH FUNCTIONALITY ---

// Handle Search Execution
searchButton.addEventListener('click', () => {
    // Grab the input value, remove extra spaces, and convert to lowercase
    const keyword = searchKeywordInput.value.trim().toLowerCase();

    if (keyword) {
        // Filter the array to see if the name OR major includes the keyword
        const filteredStudents = students.filter(student =>
            student.name.toLowerCase().includes(keyword) ||
            student.major.toLowerCase().includes(keyword)
        );

        // Pass only the matching students to the display function
        displayStudents(filteredStudents);
    } else {
        // If the user clicks search with an empty box, just show everyone
        displayStudents();
    }
});

// Handle Clear Search
clearSearchButton.addEventListener('click', () => {
    searchKeywordInput.value = ''; // Clear the input field
    displayStudents(); // Calling without arguments defaults to the full 'students' array
});


// --- DELETE & EDIT FUNCTIONALITY (Using Event Delegation) ---

// Attach a single listener to the parent container
studentListDiv.addEventListener('click', (event) => {

    // Handle Delete Action
    if (event.target.classList.contains('delete-button')) {
        // Extract the ID and Name from the button's data- attributes
        const id = parseInt(event.target.dataset.id);
        const name = event.target.dataset.name;

        // Prompt for confirmation
        if (confirm(`Are you sure you want to delete ${name}?`)) {
            // Filter the array to keep only students who do NOT match the deleted ID
            students = students.filter(student => student.id !== id);

            // Re-render the updated list
            displayStudents();
        }
    }

    if (event.target.classList.contains('edit-button')) {
        // Handle Edit Action
        if (event.target.classList.contains('edit-button')) {
            // Extract the ID from the button's data- attribute
            const id = parseInt(event.target.dataset.id);

            // Find the specific student object in our array
            const student = students.find(s => s.id === id);

            if (student) {
                // Populate the form fields with the student's current data
                studentIdInput.value = student.id;
                studentNameInput.value = student.name;
                studentMajorInput.value = student.major;
                studentGPAInput.value = student.gpa;

                // Update the state to indicate we are in edit mode
                currentStudentId = student.id;

                // Change the button appearance and text for updating
                submitStudentButton.textContent = 'Update Student';
                submitStudentButton.classList.add('update-mode');
            }
        }
    }
});