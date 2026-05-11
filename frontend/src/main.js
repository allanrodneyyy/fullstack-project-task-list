import "tailwindcss";
import { showModal } from "./scripts/modals/task-modal";

const addTaskElem = document.querySelector('.js-add-task');
addTaskElem.addEventListener('click', () => {
  showModal();
});
