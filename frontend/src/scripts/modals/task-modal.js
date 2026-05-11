const dialog = document.getElementById("task-dialog");
export function showModal() {
  const closeBtn = document.getElementById("close-dialog");

  dialog.showModal();

  // CLOSE BUTTON
  closeBtn.addEventListener("click", () => {
    dialog.close();
  });

  // CLICK OUTSIDE TO CLOSE
  dialog.addEventListener("click", (e) => {
    const rect = dialog.getBoundingClientRect();

    const clickedInside =
      e.clientX >= rect.left &&
      e.clientX <= rect.right &&
      e.clientY >= rect.top &&
      e.clientY <= rect.bottom;

    if (!clickedInside) {
      dialog.close();
    }
  });


}