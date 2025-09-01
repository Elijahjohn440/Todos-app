// Select elements
const taskInput = document.getElementById('taskInput');
const addTaskBtn = document.getElementById('addTaskBtn');
const taskList = document.getElementById('taskList');

// Add task function
addTaskBtn.addEventListener('click', () => {
    const taskText = taskInput.value.trim();
    if (taskText === '') {
        alert('Please enter a task!');
        return;
    }

    // Create a new list item
    const li = document.createElement('li');
    li.textContent = taskText;

    // Add delete button
    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = 'Delete';
    deleteBtn.className = 'deleteBtn';
    deleteBtn.addEventListener('click', () => {
        taskList.removeChild(li);
    });

    li.appendChild(deleteBtn);
    taskList.appendChild(li);

    // Clear input field
    taskInput.value = '';
});


// How It Works

// HTML: Provides the structure with an input field, a button, and a list to display tasks.
// CSS: Adds basic styling for a clean and simple interface.
// JavaScript: Handles the functionality:

// Adds tasks to the list when the "Add Task" button is clicked.
// Deletes tasks when the "Delete" button is clicked.



// You can copy and paste this code into your editor, save it as an .html file, and open it in your browser to see it in
// action!