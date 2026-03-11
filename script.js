let students = JSON.parse(localStorage.getItem('students')) || [];

displayStudents();

function addStudent() {
    let name = document.getElementById('name').value.trim();
    let s1 = Number(document.getElementById('s1').value);
    let s2 = Number(document.getElementById('s2').value);
    let s3 = Number(document.getElementById('s3').value);

    if(!name || isNaN(s1) || isNaN(s2) || isNaN(s3)) {
        alert("Please enter valid data");
        return;
    }

    let total = s1 + s2 + s3;
    let percentage = ((total / 300) * 100).toFixed(2); // assuming max 100 per subject
    let result = percentage >= 50 ? "Pass" : "Fail";

    students.push({name, s1, s2, s3, total, percentage, result});
    localStorage.setItem('students', JSON.stringify(students));

    clearForm();
    displayStudents();
}

function clearForm() {
    document.getElementById('name').value = '';
    document.getElementById('s1').value = '';
    document.getElementById('s2').value = '';
    document.getElementById('s3').value = '';
}

function displayStudents() {
    let table = document.getElementById('studentsTable');
    let filter = document.getElementById('filter').value;
    let sort = document.getElementById('sort').value;


    let filteredStudents = students.filter(s => {
        if(filter === "all") return true;
        return s.result.toLowerCase() === filter;
    });


    if(sort === "name") {
        filteredStudents.sort((a,b) => a.name.localeCompare(b.name));
    } else if(sort === "percentage") {
        filteredStudents.sort((a,b) => b.percentage - a.percentage);
    }

    table.innerHTML = `
        <tr>
            <th>Name</th>
            <th>Subject 1</th>
            <th>Subject 2</th>
            <th>Subject 3</th>
            <th>Total</th>
            <th>Percentage</th>
            <th>Result</th>
            <th>Actions</th>
        </tr>
    `;

    filteredStudents.forEach((s, index) => {
        let row = table.insertRow();
        row.style.backgroundColor = s.result === "Pass" ? "#d4edda" : "#f8d7da";

        row.insertCell(0).innerText = s.name;
        row.insertCell(1).innerText = s.s1;
        row.insertCell(2).innerText = s.s2;
        row.insertCell(3).innerText = s.s3;
        row.insertCell(4).innerText = s.total;
        row.insertCell(5).innerText = s.percentage + "%";
        row.insertCell(6).innerText = s.result;

        let actions = row.insertCell(7);
        actions.innerHTML = `<button onclick="editStudent(${index})">Edit</button>
                             <button onclick="deleteStudent(${index})">Delete</button>`;
    });
}

function editStudent(index) {
    let s = students[index];
    document.getElementById('name').value = s.name;
    document.getElementById('s1').value = s.s1;
    document.getElementById('s2').value = s.s2;
    document.getElementById('s3').value = s.s3;

    students.splice(index, 1);
    localStorage.setItem('students', JSON.stringify(students));
    displayStudents();
}

function deleteStudent(index) {
    if(confirm("Are you sure you want to delete this student?")) {
        students.splice(index, 1);
        localStorage.setItem('students', JSON.stringify(students));
        displayStudents();
    }
}

function downloadCSV() {
    if(students.length === 0) {
        alert("No students to download!");
        return;
    }

    let csv = "Name,Subject1,Subject2,Subject3,Total,Percentage,Result\n";

    students.forEach(s => {
        csv += `${s.name},${s.s1},${s.s2},${s.s3},${s.total},${s.percentage}%,${s.result}\n`;
    });

    let blob = new Blob([csv], { type: 'text/csv' });
    let url = URL.createObjectURL(blob);
    let a = document.createElement('a');
    a.href = url;
    a.download = 'students.csv';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
}

