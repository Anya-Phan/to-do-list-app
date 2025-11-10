import html from "../core.js";
import { connect } from "../store.js";
const connector = connect();
function Footer({ todos, currfilter, filters }) {
    return html` <footer class="footer">
        <span class="todo-count"
            ><strong>${todos.filter(filters.Active).length}</strong> item
            left</span
        >

        <ul class="filters">
            ${Object.keys(filters).map(
                (type) => html`<li>
                    <a
                        class="${currfilter === type && "selected"}"
                        href="#!"
                        onclick="dispatch('switchfilter','${type}')"
                        >${type}
                    </a>
                </li>`
            )}
        </ul>
        ${todos.filter(filters.Completed).length > 0 &&
        html` <button class="clear-completed" onclick="dispatch('clear')">
            Clear completed
        </button>`}
    </footer>`;
}

export default connector(Footer);
