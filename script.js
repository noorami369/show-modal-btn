const modalBtn = document.getElementById("open-modal");
const backDrop = document.getElementById("backdrop");
const showModal = document.getElementById("show-modal");
const closeModal = document.getElementById("close-modal");

modalBtn.addEventListener("click", () => {
  backDrop.classList.remove("hide");
  showModal.classList.remove("hide");
});

closeModal.addEventListener("click", () => {
  showModal.classList.add("hide");
  backDrop.classList.add("hide");
});

document.addEventListener("keydown", function (e) {
  console.log(e);
  if (e.key === "Escape") {
    showModal.classList.add("hide");
    backDrop.classList.add("hide");
  }
});

// console.log(modalBtn, backDrop, showModal, closeModal);
