// 1. Load Data
let logs = JSON.parse(localStorage.getItem('transformerData')) || [];
console.log("Current logs in memory:", logs);

const form = document.getElementById('transformerForm');
const tableBody = document.getElementById('tableBody');

// 2. Render Function
function renderTable() {
    if (!tableBody) return; // Safety check
    tableBody.innerHTML = "";
    logs.forEach((item) => {
        const row = `<tr>
                        <td>${item.serial}</td>
                        <td>${item.make}</td>
                        <td>${item.fault}</td>
                     </tr>`;
        tableBody.innerHTML += row;
    });
}

// 3. Form Listener
form.addEventListener('submit', function (event) {
    event.preventDefault();
    console.log("Button clicked! Stopping refresh...");

    const newEntry = {
        make: document.getElementById('make').value,
        serial: document.getElementById('serialNo').value,
        fault: document.getElementById('fault').value
    };

    logs.push(newEntry);
    localStorage.setItem('transformerData', JSON.stringify(logs));

    renderTable();
    form.reset();
    console.log("Entry added and saved.");
});

// Initial load
renderTable();