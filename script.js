// TODOリストのデータを保持する配列
let todos = [];

// DOM要素を取得
const todoInput = document.getElementById('todoInput');
const addBtn = document.getElementById('addBtn');
const todoList = document.getElementById('todoList');

// TODOを追加する関数
function addTodo() {
    const todoText = todoInput.value.trim();

    if (todoText === '') {
        alert('タスクを入力してください');
        return;
    }

    // 新しいTODOオブジェクトを作成
    const todo = {
        id: Date.now(),
        text: todoText
    };

    // 配列に追加
    todos.push(todo);

    // 入力フィールドをクリア
    todoInput.value = '';

    // 画面を更新
    renderTodos();
}

// TODOを削除する関数
function deleteTodo(id) {
    todos = todos.filter(todo => todo.id !== id);
    renderTodos();
}

// TODOリストを画面に表示する関数
function renderTodos() {
    // リストをクリア
    todoList.innerHTML = '';

    // TODOが空の場合
    if (todos.length === 0) {
        todoList.innerHTML = '<div class="empty-state">タスクがありません</div>';
        return;
    }

    // 各TODOを表示
    todos.forEach(todo => {
        const todoItem = document.createElement('div');
        todoItem.className = 'todo-item';

        const todoText = document.createElement('span');
        todoText.className = 'todo-text';
        todoText.textContent = todo.text;

        const deleteBtn = document.createElement('button');
        deleteBtn.className = 'delete-btn';
        deleteBtn.textContent = '削除';
        deleteBtn.onclick = () => deleteTodo(todo.id);

        todoItem.appendChild(todoText);
        todoItem.appendChild(deleteBtn);
        todoList.appendChild(todoItem);
    });
}

// イベントリスナーを設定
addBtn.addEventListener('click', addTodo);

// Enterキーでも追加できるようにする
todoInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        addTodo();
    }
});

// 初期表示
renderTodos();
