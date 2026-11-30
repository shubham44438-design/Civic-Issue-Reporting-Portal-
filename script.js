const form = document.querySelector(".card form");
const complaintList = document.querySelector(".reports tbody");
const storageKey = "civicPortalComplaints";

let complaints = [];

try {
  complaints = JSON.parse(localStorage.getItem(storageKey)) || [];
  if (!Array.isArray(complaints)) {
    complaints = [];
  }
} catch {
  complaints = [];
}

function addComplaintRow(complaint) {
  const row = document.createElement("tr");

  [complaint.id, complaint.issue, complaint.location, complaint.status]
    .forEach((value) => {
      const cell = document.createElement("td");
      cell.textContent = value;
      row.appendChild(cell);
    });

  complaintList.appendChild(row);
}

complaints.forEach(addComplaintRow);

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const complaint = {
    id: `CIV-${1004 + complaints.length}`,
    issue: document.getElementById("category").value,
    location: document.getElementById("location").value,
    status: "Submitted"
  };

  complaints.push(complaint);
  localStorage.setItem(storageKey, JSON.stringify(complaints));
  addComplaintRow(complaint);

  form.reset();
  alert(`Report submitted! Your complaint ID is ${complaint.id}`);
});