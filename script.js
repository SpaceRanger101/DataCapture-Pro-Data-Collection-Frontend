let records = JSON.parse(localStorage.getItem("records")) || [];
let editIndex = null;

const currentPage = window.location.pathname.includes("records.html")
  ? "records"
  : "form";

/*********************************
 * FORM PAGE – ADD RECORD
 *********************************/
if (currentPage === "form") {
  document.getElementById("dataForm").addEventListener("submit", function (e) {
    e.preventDefault();

    const newRecord = {
      fullname: document.getElementById("fullname").value,
      age: document.getElementById("age").value,
      email: document.getElementById("email").value,
      phone: document.getElementById("phone").value
    };

    records.push(newRecord);
    localStorage.setItem("records", JSON.stringify(records));

    alert("Record added successfully!");
    this.reset();
  });
}

/*********************************
 * RECORDS PAGE – DISPLAY + SEARCH
 *********************************/
if (currentPage === "records") {
  const tableBody = document.querySelector("#recordTable tbody");
  const searchBar = document.getElementById("searchBar");

  function displayRecords(list) {
    tableBody.innerHTML = "";

    list.forEach((record, index) => {
      const row = `
        <tr>
          <td data-label="Full Name">${record.fullname}</td>
          <td data-label="Age">${record.age}</td>
          <td data-label="Email">${record.email}</td>
          <td data-label="Phone">${record.phone}</td>
          <td class="actions">
            <button class="edit-btn" onclick="editRecord(${index})">Edit</button>
            <button class="delete-btn" onclick="deleteRecord(${index})">Delete</button>
          </td>
        </tr>
      `;
      tableBody.innerHTML += row;
    });
  }

  displayRecords(records);

  /* SEARCH */
  searchBar.addEventListener("input", function () {
    const text = this.value.toLowerCase();
    const filtered = records.filter(r =>
      r.fullname.toLowerCase().includes(text) ||
      r.email.toLowerCase().includes(text) ||
      r.phone.toLowerCase().includes(text)
    );
    displayRecords(filtered);
  });

  /* DELETE */
  window.deleteRecord = function (i) {
    records.splice(i, 1);
    localStorage.setItem("records", JSON.stringify(records));
    displayRecords(records);
  };

  /* EXPORT CSV */
  document.getElementById("exportBtn").addEventListener("click", function () {
    let csv = "Full Name,Age,Email,Phone\n";
    records.forEach(r => {
      csv += `${r.fullname},${r.age},${r.email},${r.phone}\n`;
    });

    const blob = new Blob([csv], { type: "text/csv" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "records.csv";
    link.click();
  });
}
