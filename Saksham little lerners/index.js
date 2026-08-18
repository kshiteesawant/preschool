const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");
const enquiryForm = document.getElementById("enquiryForm");
const formStatus = document.getElementById("formStatus");
 
if (menuBtn && navLinks) {
menuBtn.addEventListener("click", () => {
navLinks.classList.toggle("open");
});
}
 
if (enquiryForm && formStatus) {
enquiryForm.addEventListener("submit", (event) => {
event.preventDefault();
const formData = new FormData(enquiryForm);
const parentName = formData.get("name");
formStatus.textContent = `Thanks ${parentName}, our admissions team will contact you soon.`;
enquiryForm.reset();
});
}