let patientId = 1;

document.getElementById("patientForm").addEventListener("submit", function(event) {
    event.preventDefault();

    let name = document.getElementById("name").value;
    let age = document.getElementById("age").value;
    let dob = document.getElementById("dob").value;
    let gender = document.getElementById("gender").value;

    let tableBody = document.getElementById("patientsTable").querySelector("tbody");

    let newRow = document.createElement("tr");
    newRow.innerHTML = `
        <td>${patientId}</td>
        <td>${name}</td>
        <td>${age}</td>
        <td>${dob}</td>
        <td>${gender}</td>
    `;

    tableBody.appendChild(newRow);

    patientId++;
    document.getElementById("patientForm").reset();
});
