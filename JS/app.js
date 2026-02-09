// Sidebar toggle
document.querySelector(".toggle-sidebar").addEventListener("click", () => {
  document.querySelector(".sidebar").classList.toggle("collapsed");
});

// Modal
const loginBtn = document.getElementById("loginBtn");
const signupBtn = document.getElementById("signupBtn");
const modal = document.getElementById("authModal");
const closeModal = document.querySelector(".close-modal");
const modalTitle = document.getElementById("modalTitle");

loginBtn.addEventListener("click", () => {
  modal.classList.remove("hidden");
  modalTitle.textContent = "Login";
});
signupBtn.addEventListener("click", () => {
  modal.classList.remove("hidden");
  modalTitle.textContent = "Sign Up";
});
closeModal.addEventListener("click", () => modal.classList.add("hidden"));
window.addEventListener("click", (e) => {
  if (e.target === modal) modal.classList.add("hidden");
});
