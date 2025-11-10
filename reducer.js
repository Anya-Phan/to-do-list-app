import storage from "./util/storage.js";
const init = {
    todos: storage.get(),
    currfilter: "All",
    filters: {
        All: () => true,
        Active: (todo) => !todo.completed,
        Completed: (todo) => todo.completed,
    },
    editIndex: -1,
};
const actions = {
    ADD({ todos }, title) {
        if (title) {
            todos.push({ title, completed: false });
            storage.set(todos);
        }
    },
    toggle({ todos }, index) {
        const todo = todos[index];
        todo.completed = !todo.completed;
        storage.set(todos);
    },
    toggleAll({ todos }, completed) {
        todos.forEach((todo) => {
            todo.completed = completed;
        });
        storage.set(todos);
    },
    destroy({ todos }, index) {
        todos.splice(index, 1);
        storage.set(todos);
    },
    switchfilter(state, filter) {
        state.currfilter = filter;
    },
    clear({ todos }) {
        for (var i = 0; i < todos.length; i++) {
            if (todos[i].completed === true) {
                todos.splice(i, 1);
                i = i - 1;
            }
        }
        storage.set(todos);
    },
    edit(state, index) {
        state.editIndex = index;
    },
    endEdit(state, title) {
        if (state.editIndex > -1) {
            state.todos[state.editIndex].title = title;
            state.editIndex = -1;
        }
    },
};
export default function reducer(state = init, action, args) {
    actions[action] && actions[action](state, ...args);
    return state;
}
