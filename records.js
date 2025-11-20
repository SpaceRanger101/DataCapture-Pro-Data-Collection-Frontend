// records.js
document.addEventListener("DOMContentLoaded", () => {
  let allRecords = readRecords();
  let filtered = [...allRecords];
  const tbody = document.querySelector("#recordsTable tbody");
  const search = document.getElementById("search");
  const sortSelect = document.getElementById("sortSelect");
  const exportCsvBtn = document.getElementById("exportCsv");
  const exportXlsxBtn = document.getElementById("exportXlsx");
  const exportPdfBtn = document.getElementById("exportPdf");
  const printBtn = document.getElementById("printBtn");
  const paginationEl = document.getElementById("pagination");
  const editModal = document.getElementById("editModal");
  const editForm = document.getElementById("editForm");
  let currentPage = 1;
  const pageSize = 8;
  let editIndex = null;

  function render(){
    const start = (currentPage-1)*pageSize;
    const pageItems = filtered.slice(start, start+pageSize);
    tbody.innerHTML = "";
    pageItems.forEach((r,i) => {
      const globalIndex = start + i;
      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td>${escapeHtml(r.fullname)}</td>
        <td>${escapeHtml(r.age)}</td>
        <td>${escapeHtml(r.email)}</td>
        <td>${escapeHtml(r.phone)}</td>
        <td>${escapeHtml(r.gender)}</td>
        <td>${escapeHtml(r.location)}</td>
        <td>
          <button class="pill" data-action="edit" data-index="${globalIndex}">Edit</button>
          <button class="pill" data-action="delete" data-index="${globalIndex}">Delete</button>
        </td>
      `;
      tbody.appendChild(tr);
    });
    renderPagination();
  }

  function renderPagination(){
    const total = filtered.length;
    const pages = Math.max(1, Math.ceil(total / pageSize));
    paginationEl.innerHTML = "";
    for(let p=1;p<=pages;p++){
      const btn = document.createElement("button");
      btn.textContent = p;
      btn.className = "pill";
      if (p === currentPage) btn.style.background = "var(--accent)";
      btn.addEventListener("click", ()=>{ currentPage = p; render(); });
      paginationEl.appendChild(btn);
    }
  }

  // search
  search.addEventListener("input", () => {
    const q = search.value.trim().toLowerCase();
    filtered = allRecords.filter(r => {
      return (r.fullname||"").toLowerCase().includes(q) ||
             (r.email||"").toLowerCase().includes(q) ||
             (r.phone||"").toLowerCase().includes(q) ||
             (r.location||"").toLowerCase().includes(q) ||
             (r.gender||"").toLowerCase().includes(q);
    });
    currentPage = 1;
    render();
  });

  // sort
  sortSelect.addEventListener("change", () => {
    const v = sortSelect.value;
    if (!v) { filtered = [...allRecords]; render(); return; }
    const [field,dir] = v.split("-");
    filtered.sort((a,b) => {
      const A = (field==="name" ? (a.fullname||"") : (a[field]||"")).toString().toLowerCase();
      const B = (field==="name" ? (b.fullname||"") : (b[field]||"")).toString().toLowerCase();
      if (A < B) return dir==="asc"?-1:1;
      if (A > B) return dir==="asc"?1:-1;
      return 0;
    });
    currentPage = 1;
    render();
  });

  // actions (edit/delete)
  tbody.addEventListener("click", (e) => {
    const btn = e.target.closest("button");
    if (!btn) return;
    const action = btn.dataset.action;
    const idx = parseInt(btn.dataset.index,10);
    if (action === "delete"){
      if (!confirm("Delete this record?")) return;
      deleteRecordByIndex(idx);
      allRecords = readRecords();
      filtered = [...allRecords];
      render();
    } else if (action === "edit"){
      openEdit(idx);
    }
  });

  function openEdit(idx){
    editIndex = idx;
    const r = readRecords()[idx];
    document.getElementById("edit_fullname").value = r.fullname;
    document.getElementById("edit_age").value = r.age;
    document.getElementById("edit_email").value = r.email;
    document.getElementById("edit_phone").value = r.phone;
    document.getElementById("edit_gender").value = r.gender;
    document.getElementById("edit_location").value = r.location;
    editModal.classList.remove("hidden");
  }

  document.getElementById("cancelEdit").addEventListener("click", ()=>{ editModal.classList.add("hidden"); });

  editForm.addEventListener("submit", (e)=>{
    e.preventDefault();
    const updated = {
      fullname: document.getElementById("edit_fullname").value.trim(),
      age: document.getElementById("edit_age").value.trim(),
      email: document.getElementById("edit_email").value.trim(),
      phone: document.getElementById("edit_phone").value.trim(),
      gender: document.getElementById("edit_gender").value,
      location: document.getElementById("edit_location").value.trim(),
      updatedAt: new Date().toISOString()
    };
    upsertRecord(updated, editIndex);
    allRecords = readRecords();
    filtered = [...allRecords];
    editModal.classList.add("hidden");
    render();
  });

  // exports & print
  exportCsvBtn.addEventListener("click", ()=> exportCSV());
  exportXlsxBtn.addEventListener("click", ()=> exportXLSX());
  exportPdfBtn.addEventListener("click", ()=> exportPDF());
  printBtn.addEventListener("click", ()=> printRecords());

  // initial load
  function init(){
    allRecords = readRecords();
    filtered = [...allRecords];
    render();
  }
  init();
});
