/*const API = "http://localhost:5000/api";
function go(page) {
    window.location.href = page;
}

/* DASHBOARD 
function loadDashboard(){

    fetch(API + "/stats")
    .then(res => res.json())
    .then(d => {
        document.getElementById("total").innerText = d.total;
        document.getElementById("notSafe").innerText = d.notSafe;
    });

    fetch(API + "/data")
    .then(res => res.json())
    .then(data => {
        let last = data[data.length - 1];

        document.querySelectorAll(".row span:nth-child(2)")[0].innerText = last.pH;
        document.querySelectorAll(".row span:nth-child(2)")[1].innerText = last.Temperature_C;
        document.querySelectorAll(".row span:nth-child(2)")[2].innerText = last.H2S_mg_L;
        document.getElementById("result").innerText = last.Result;
    });
}

/* TABLE RENDER 
function renderTable(data) {
    let table = document.getElementById("table");

    table.innerHTML = `
    <tr>
        <th>Location</th>
        <th>pH</th>
        <th>Temp</th>
        <th>Result</th>
    </tr>`;

    data.forEach(d => {
        let cls = d.Result.toLowerCase().replace(" ", "-");
        table.innerHTML += `
        <tr>
            <td>${d.Location}</td>
            <td>${d.pH}</td>
            <td>${d.Temperature_C}</td>
            <td class="${cls}">${d.Result}</td>
        </tr>`;
    });
}

/* HISTORICAL 
function loadHistorical() {
    fetch(API + "/data")
    .then(res => res.json())
    .then(data => {
        window.fullData = data;
        renderTable(data);
    });
}

function filterData() {
    let loc = document.getElementById("search").value.toLowerCase();
    let filtered = window.fullData.filter(d =>
        d.Location.toLowerCase().includes(loc)
    );
    renderTable(filtered);
}

/* RECENT 
function loadRecent() {
    fetch(API + "/data")
    .then(res => res.json())
    .then(data => {
        renderTable(data.slice(-5));
    });
}
function loadParameters() {
    fetch(API + "/parameters")
    .then(res => res.json())
    .then(data => {
        let rows = "";

        data.forEach(d => {
            rows += `
            <tr>
                <td>${d.Parameter}</td>
                <td>${d["Safe Range"]}</td>
                <td>${d["Moderate Range"]}</td>
                <td>${d["Unsafe Range"]}</td>
            </tr>`;
        });

        document.getElementById("paramTable").innerHTML = rows;
    });
}
function loadMicroorganisms() {
    fetch(API + "/microorganisms")
    .then(res => res.json())
    .then(data => {
        let rows = "";

        data.forEach(d => {
            rows += `
            <tr>
                <td>${d.Name}</td>
                <td>${d.Type}</td>
                <td>${d.Role}</td>
                <td>${d.Impact}</td>
            </tr>`;
        });

        document.getElementById("microTable").innerHTML = rows;
    });
}*/
const API = "http://localhost:5000/api";

function go(page) {
    window.location.href = page;
}

/* ================= DASHBOARD ================= */
function loadDashboard(){

    fetch(API + "/stats")
    .then(res => res.json())
    .then(d => {
        document.getElementById("total").innerText = d.total || 0;
        document.getElementById("notSafe").innerText = d.notSafe || 0;
    });

    fetch(API + "/data")
    .then(res => res.json())
    .then(data => {
        let last = data[data.length - 1];

        document.querySelectorAll(".row span:nth-child(2)")[0].innerText = last.pH;
        document.querySelectorAll(".row span:nth-child(2)")[1].innerText = last.Temperature_C;
        document.querySelectorAll(".row span:nth-child(2)")[2].innerText = last.H2S_mg_L;
        document.getElementById("result").innerText = last.Result;
    });
}

/* ================= TABLE RENDER ================= */
function renderTable(data) {
    let table = document.getElementById("table");

    table.innerHTML = `
    <tr>
        <th>Location</th>
        <th>pH</th>
        <th>Temp</th>
        <th>Result</th>
    </tr>`;

    data.forEach(d => {
        let cls = d.Result.toLowerCase().replace(" ", "-");

        table.innerHTML += `
        <tr>
            <td>${d.Location}</td>
            <td>${d.pH}</td>
            <td>${d.Temperature_C}</td>
            <td class="${cls}">${d.Result}</td>
        </tr>`;
    });
}

/* ================= HISTORICAL ================= */
function loadHistorical() {
    fetch(API + "/data")
    .then(res => res.json())
    .then(data => {
        window.fullData = data;
        renderTable(data);
    });
}

function filterData() {
    let loc = document.getElementById("search").value.toLowerCase();

    let filtered = window.fullData.filter(d =>
        d.Location.toLowerCase().includes(loc)
    );

    renderTable(filtered);
}

/* ================= RECENT ================= */
function loadRecent() {
    fetch(API + "/data")
    .then(res => res.json())
    .then(data => {
        renderTable(data.slice(-5));
    });
}

/* ================= PARAMETERS ================= */
function loadParameters() {
    fetch(API + "/parameters")
    .then(res => res.json())
    .then(data => {
        let rows = "";

        data.forEach(d => {
            rows += `
            <tr>
                <td>${d.Parameter}</td>
                <td>${d["Safe Range"]}</td>
                <td>${d["Moderate Range"]}</td>
                <td>${d["Unsafe Range"]}</td>
            </tr>`;
        });

        document.getElementById("paramTable").innerHTML = rows;
    })
    .catch(err => console.log("Parameters Error:", err));
}

/* ================= MICROORGANISMS ================= */
function loadMicroorganisms() {
    fetch(API + "/microorganisms")
    .then(res => res.json())
    .then(data => {
        let rows = "";

        data.forEach(d => {
            rows += `
            <tr>
                <td>${d.Name}</td>
                <td>${d.Type}</td>
                <td>${d.Role}</td>
                <td>${d.Impact}</td>
            </tr>`;
        });

        document.getElementById("microTable").innerHTML = rows;
    })
    .catch(err => console.log("Microorganisms Error:", err));
}

/* ================= DISEASES ================= */
function loadDiseases() {
    fetch(API + "/diseases")
    .then(res => res.json())
    .then(data => {
        let rows = "";

        data.forEach(d => {
            rows += `
            <tr>
                <td>${d.Disease}</td>
                <td>${d.Symptoms}</td>
                <td>${d.Severity}</td>
                <td>${d.Treatment}</td>
            </tr>`;
        });

        document.getElementById("diseaseTable").innerHTML = rows;
    })
    .catch(err => console.log("Diseases Error:", err));
}

/* ================= TREATMENTS ================= */
function loadTreatments() {
    fetch(API + "/treatments")
    .then(res => res.json())
    .then(data => {
        let rows = "";

        data.forEach(d => {
            rows += `
            <tr>
                <td>${d.Issue}</td>
                <td>${d.Method}</td>
                <td>${d.Effectiveness}</td>
            </tr>`;
        });

        document.getElementById("treatmentTable").innerHTML = rows;
    })
    .catch(err => console.log("Treatments Error:", err));
}