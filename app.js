/* app.js - shared utilities */

// storage key
const STORAGE_KEY = "dc_records_v1";

// read all records
function readRecords(){
  return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
}

// write records
function writeRecords(arr){
  localStorage.setItem(STORAGE_KEY, JSON.stringify(arr || []));
}

// add or update record
function upsertRecord(record, idx=null){
  const arr = readRecords();
  if (idx === null) arr.push(record);
  else arr[idx] = record;
  writeRecords(arr);
}

// delete record
function deleteRecordByIndex(i){
  const arr = readRecords();
  arr.splice(i,1);
  writeRecords(arr);
}

// export CSV
function exportCSV(filename="records.csv"){
  const arr = readRecords();
  const header = ["Full name","Age","Email","Phone","Gender","Location"];
  const rows = arr.map(r => [r.fullname,r.age,r.email,r.phone,r.gender,r.location]);
  let csv = header.join(",") + "\n";
  rows.forEach(r => {
    const escaped = r.map(cell => {
      if (cell===null || cell===undefined) return "";
      const s = String(cell).replace(/"/g,'""');
      return `"${s}"`;
    });
    csv += escaped.join(",") + "\n";
  });
  const blob = new Blob([csv], {type:"text/csv;charset=utf-8;"});
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = filename;
  link.click();
}

// export XLSX using SheetJS
function exportXLSX(filename="records.xlsx"){
  const arr = readRecords();
  const ws_data = [["Full name","Age","Email","Phone","Gender","Location"], ...arr.map(r=>[r.fullname,r.age,r.email,r.phone,r.gender,r.location])];
  const wb = XLSX.utils.book_new();
  const ws = XLSX.utils.aoa_to_sheet(ws_data);
  XLSX.utils.book_append_sheet(wb, ws, "Records");
  XLSX.writeFile(wb, filename);
}

// export PDF using jsPDF + autotable
function exportPDF(filename="records.pdf"){
  const arr = readRecords();
  const headers = [["Full name","Age","Email","Phone","Gender","Location"]];
  const body = arr.map(r => [r.fullname,r.age,r.email,r.phone,r.gender,r.location]);
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF();
  doc.setFontSize(12);
  doc.text("DataCapture Pro — Records", 14, 16);
  doc.autoTable({
    startY: 22,
    head: headers,
    body,
    styles: { fontSize: 9 },
    headStyles: { fillColor: [37,99,235] }
  });
  doc.save(filename);
}

// print table (open new window for print)
function printRecords(){
  const arr = readRecords();
  let html = `<html><head><title>Records</title><style>table{width:100%;border-collapse:collapse}td,th{padding:8px;border:1px solid #ddd}</style></head><body>`;
  html += `<h2>Records</h2><table><thead><tr><th>Full name</th><th>Age</th><th>Email</th><th>Phone</th><th>Gender</th><th>Location</th></tr></thead><tbody>`;
  arr.forEach(r => {
    html += `<tr><td>${escapeHtml(r.fullname)}</td><td>${escapeHtml(r.age)}</td><td>${escapeHtml(r.email)}</td><td>${escapeHtml(r.phone)}</td><td>${escapeHtml(r.gender)}</td><td>${escapeHtml(r.location)}</td></tr>`;
  });
  html += `</tbody></table></body></html>`;
  const w = window.open("","_blank");
  w.document.write(html);
  w.document.close();
  w.focus();
  w.print();
}

// small helper
function escapeHtml(s){ if (s===null||s===undefined) return ""; return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;"); }

/* Theme (dark mode) */
const THEME_KEY = "dc_theme";
function applyTheme(){
  const t = localStorage.getItem(THEME_KEY) || "light";
  if (t === "dark") document.documentElement.setAttribute("data-theme","dark");
  else document.documentElement.removeAttribute("data-theme");
}
function toggleTheme(){
  const current = localStorage.getItem(THEME_KEY) || "light";
  const next = current === "dark" ? "light" : "dark";
  localStorage.setItem(THEME_KEY, next);
  applyTheme();
}
applyTheme();

// attach theme toggles
document.querySelectorAll("#themeToggle").forEach(btn => {
  btn?.addEventListener("click", () => { toggleTheme(); });
});
