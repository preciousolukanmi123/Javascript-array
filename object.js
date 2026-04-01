//Complex elements/variables - arrays and object

//Array - [] | Objects - {}
//Objects are a group of related items

const students = ['Taiwo', 'Temi', 'Emmanuel'];

let student_details = {
    name: 'Taiwo', age: 23, department: 'SE', courses: ['Javascript', 'VCS', 'Tailwind']
}
// console.log(student_details.courses[1]);
console.log(student_details);

//key-value pair - name: -> key 'Taiwo'-> value

//Improper
// student_details.age += 5
// student_details.name = 'TayeTaiwo'
// console.log(student_details);

//Proper using spread operator
student_details = {...student_details, name: 'Kenny', department: 'Nursing', courses: ['Java', 'English', 'Physics']};
student_details = {...student_details, age: student_details.age + 1}
console.log(student_details);
 
const student_table = document.getElementById('student-table');

student_table.innerHTML += `<tr>
<td>${student_details.name}</td>
<td>${student_details.age}</td>
<td>${student_details.department}</td>
<td>${student_details.courses}</td>
</tr>`
console.log(student_details);

//Assignment
const matric_numbers = [];

function generateMatric() {
    const matric_no = `2026${Math.floor(Math.random() * 1000000)}`;
    
    matric_numbers.push(matric_no);
    console.log(matric_numbers);

    const display = document.getElementById('display')

    display.innerHTML = ''
    for (let i = 0; i < matric_numbers.length; i++) {
        display.innerHTML += `<div class='card col-3 my-1 d-flex justify-content-between'>
        <span> ${matric_numbers[i]}</span>
        <span class='ms-auto fw-bold' onclick="showOptions(${i})">X</span>
        </div>`
    }
}
    function showOptions(matId) {
        const options = document.getElementById('options');

        options.innerHTML = `
        <span>Are you sure you want to delete this item?</span>
        <div>
        <button class="btn btn-success" onclick='deleteMatric(${matId})'>Yes</button>
        <button class="btn btn-danger" onclick="decline()">No</button>
        </div>`

        options.style.display = 'block';
        
    }

    function decline() {
        options.style.display = 'none';
    }

    function deleteMatric(matId) {
        matric_numbers.splice(matId, 1);
        
        display.innerHTML = ''
        for (let i = 0; i < matric_numbers.length; i++) {
            display.innerHTML += `<div class='card col-3 my-1 d-flex justify-content-between'>
            <span>${matric_numbers[i]}</span>
            <span class='ms-auto fw-bold'onclick='showOptions(${i})'>X</span>
            </div>`
        }

        options.style.display = 'none';
    }


    