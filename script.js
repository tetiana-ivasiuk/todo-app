const form = document.getElementById('taskForm');
const input = document.getElementById('taskInput');
const list = document.getElementById('taskList');



form.addEventListener('submit', function(event) {
  event.preventDefault()
  const taskText = input.value;
  if (taskText.trim() === "" ){
    return
  }

  const li = document.createElement('li');

  const checkbox = document.createElement('input');
  checkbox.type = 'checkbox';

  const span = document.createElement('span')
  span.textContent = taskText;
  
  const deleteBtn = document.createElement('button');
  deleteBtn.textContent = 'Delete';
  
  li.append(checkbox, span, deleteBtn)
  list.appendChild(li)

  checkbox.addEventListener('change', function() {
    li.classList.toggle('completed');
  });
  
  deleteBtn.addEventListener('click', function() {
    li.remove()
  });

  input.value = '';
  input.focus();
});

