// form.js
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("dataForm");
  const saveAndView = document.getElementById("saveAndView");

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const record = {
      fullname: document.getElementById("fullname").value.trim(),
      age: document.getElementById("age").value.trim(),
      email: document.getElementById("email").value.trim(),
      phone: document.getElementById("phone").value.trim(),
      gender: document.getElementById("gender").value,
      location: document.getElementById("location").value.trim(),
      createdAt: new Date().toISOString()
    };

    upsertRecord(record, null);
    alert("Record saved!");
    form.reset();
  });

  saveAndView?.addEventListener("click", () => {
    const evt = new Event('submit');
    form.dispatchEvent(evt);
    window.location.href = "records.html";
  });
});
