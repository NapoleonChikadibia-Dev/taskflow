// Week 1: the form is visual only. Stop it from reloading the page.
document.querySelector(".task-form").addEventListener("submit", (event) => {
  event.preventDefault();
});
