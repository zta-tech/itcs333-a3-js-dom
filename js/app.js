// ITCS333 A3 starter — implement the to-do app per README.
// You may wrap everything in a DOMContentLoaded handler or an IIFE.
// Requirements: add / toggle-complete / delete / filter / counter,
// using event delegation on #todo-list.

document.addEventListener('DOMContentLoaded', function () {
    const todoInput = document.querySelector('#todo-input');
    const addButton = document.querySelector('#add-btn');
    const listOfTodo = document.querySelector('#todo-list');
    const errorMessage = document.querySelector('#error-msg');
    const remainingTodoCount = document.querySelector('#counter');

    const allFilter = document.querySelector('#filter-all');
    const completedFilter = document.querySelector('#filter-done');
    const activeFilter = document.querySelector('#filter-active');

    let selectedFilter = 'all';

    function updateCounter() {
        const items = listOfTodo.querySelectorAll('li');
        let incompleteTodoCount = 0;

        items.forEach(function (item) {
            if (!item.classList.contains('completed')) {
                incompleteTodoCount++;
            }
        });

        remainingTodoCount.textContent = incompleteTodoCount + ' item' + (incompleteTodoCount !== 1 ? 's' : '') + ' left';
    }

    function applyFilter() {
        const items = listOfTodo.querySelectorAll('li');

        items.forEach(function (item) {
            if (selectedFilter === 'active' && item.classList.contains('completed')) {
                item.style.display = 'none';
            } else if (selectedFilter === 'done' && !item.classList.contains('completed')) {
                item.style.display = 'none';
            } else {
                item.style.display = '';
            }
        });
    }

    function addItem() {
        const text = todoInput.value.trim();

        if (text === '') {
            errorMessage.hidden = false;
            return;
        }

        errorMessage.hidden = true;

        const listItem = document.createElement('li');
        const taskText = document.createElement('span');
        const deleteButton = document.createElement('button');

        taskText.textContent = text;
        deleteButton.textContent = 'Delete';
        deleteButton.classList.add('delete-btn');

        listItem.appendChild(taskText);
        listItem.appendChild(deleteButton);
        listOfTodo.appendChild(listItem);

        todoInput.value = '';

        applyFilter();
        updateCounter();
    }

    addButton.addEventListener('click', addItem);

    todoInput.addEventListener('keydown', function (event) {
        if (event.key === 'Enter') {
            addItem();
        }
    });

    listOfTodo.addEventListener('click', function (event) {
        const listItem = event.target.closest('li');

        if (!listItem) {
            return;
        }

        if (event.target.classList.contains('delete-btn')) {
            listOfTodo.removeChild(listItem);
        } else if (event.target.tagName === 'SPAN') {
            listItem.classList.toggle('completed');
        }

        applyFilter();
        updateCounter();
    });

    allFilter.addEventListener('click', function () {
        selectedFilter = 'all';
        applyFilter();
    });

    activeFilter.addEventListener('click', function () {
        selectedFilter = 'active';
        applyFilter();
    });

    completedFilter.addEventListener('click', function () {
        selectedFilter = 'done';
        applyFilter();
    });

    updateCounter();
});
