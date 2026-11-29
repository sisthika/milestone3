
const list = document.getElementById('list');
const message = document.getElementById('message');

let tasks = [];

// Load saved tasks
try {
  const saved = JSON.parse(localStorage.getItem('practice-tasks') || '[]');

  if (Array.isArray(saved)) {
    tasks = saved
      .filter(x => typeof x === 'string' ||
        (x && typeof x.text === 'string'))
      .map(x => typeof x === 'string'
        ? { text: x, completed: false }
        : { text: x.text, completed: x.completed === true });
  }
} catch {
  tasks = [];
}

// Save tasks
function save() {
  localStorage.setItem('practice-tasks', JSON.stringify(tasks));
}

// Display tasks
function render() {
  list.replaceChildren();

  tasks.forEach((task, index) => {
    const row = document.createElement('li');

    const label = document.createElement('label');
    label.className = 'task-label';

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = task.completed;
    checkbox.className = 'task-checkbox';

    checkbox.onchange = () => {
      tasks[index].completed = checkbox.checked;
      save();
      render();
      message.textContent = checkbox.checked
        ? 'Task completed!'
        : 'Task marked as incomplete.';
    };

    const taskText = document.createElement('span');
    taskText.textContent = task.text;
    taskText.className = task.completed ? 'completed' : '';

    label.append(checkbox, taskText);

    const button = document.createElement('button');
    button.textContent = 'Delete';

    button.onclick = () => {
      tasks.splice(index, 1);
      save();
      render();
      message.textContent = 'Task deleted successfully.';
    };

    row.append(label, button);
    list.append(row);
  });
}

// Add a new task
document.getElementById('form').onsubmit = e => {
  e.preventDefault();

  const input = document.getElementById('text');
  const text = input.value.trim();

  if (text === '') {
    message.textContent = 'Please enter a task.';
    return;
  }

  tasks.push({ text: text, completed: false });

  save();
  render();

  input.value = '';
  message.textContent = 'Task added successfully.';
};

render();
