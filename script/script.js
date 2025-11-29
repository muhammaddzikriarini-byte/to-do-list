document.addEventListener('DOMContentLoaded', () => {
    const addTaskBtn = document.getElementById('addtaskbtn');
    const taskInput = document.getElementById('taskinput');
    const taskList = document.getElementById('tasklist');
    const clearTaskBtn = document.getElementById('cleartaskbtn');
    const completedAllBtn = document.getElementById('completedallbtn');

    function addTask() {
        const taskText = taskInput.value.trim();
        if (taskText === '') return;

        const listItem = document.createElement('li');

        listItem.innerHTML = `
            <span>${taskText}</span>
            <div class="btn-group">
                <button class="edit-btn">Edit</button>
                <button class="delete-btn">Delete</button>
            </div>
        `;

        listItem.addEventListener('click', () => {
            listItem.classList.toggle('completed');
        });

        listItem.querySelector('.delete-btn').addEventListener('click', (e) => {
            e.stopPropagation();
            listItem.remove();
        });

        listItem.querySelector('.edit-btn').addEventListener('click', (e) => {
            e.stopPropagation();
            const newText = prompt("Edit task:", listItem.querySelector("span").textContent);
            if (newText !== null && newText.trim() !== "") {
                listItem.querySelector("span").textContent = newText.trim();
            }
        });

        taskList.appendChild(listItem);
        taskInput.value = '';
    }

    addTaskBtn.addEventListener('click', addTask);

    taskInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') addTask();
    });

    clearTaskBtn.addEventListener('click', () => {
        taskList.innerHTML = '';
    });

    completedAllBtn.addEventListener('click', () => {
        Array.from(taskList.children).forEach(li => {
            li.classList.add('completed');
        });
    });
});
