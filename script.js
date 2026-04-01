let studentNames = ['Isaac', 'Peter', 'Philip', 'Precious','Iyanu', 'Ibukun', 'Gold', 'solafunmi'];

    // console.log(studentNames[4]);
    // console.log(studentNames[studentNames.length -1]);

    // const display = document.getElementById('display');
    // display.innerHTML = studentNames;

    // for (let i = 0; i < studentNames.length; i++) {
    //     console.log(studentNames[i]);
    // }

    for (let i = studentNames.length-1; i >= 0; i--) {
        console.log(studentNames[i]);
    } 

    // second day

    const display = document.getElementById('display');
    const list = document.getElementById('list');

    for (let i = 0; i < studentNames.length; i++) {
        // display.innerHTML += `<p>${studentsNames[i]}</p>`;
        if (studentNames[i] != 'Philip' && studentNames[i] != 'Gold') {
            list.innerHTML +=  `<li>${studentNames[i]}</li>`
        }
    }
    
    //Create an array of products - indexing, length, length -1, looping through an array, reverse display.

    function deleteStudent() {
        alert('it is working')
    }
    const table = document.getElementById('table');

    function students () {

        for (let i = 0; i < studentNames.length; i++) {
            table.innerHTML += `<tr><td class='text-success bg-warning'>${i+1}</td><td class='text-warning bg-dark'>${studentNames[i]}</td>
            <td onclick="deleteStudent(${i})"><img src = "material-symbols--delete.svg"/></td>
            </tr>`
        }
    }

    students ();
    console.log(studentNames.length)

    function addStudents() {
        // console.log('Meeeee')
        let userInput = document.getElementById('userInput').value;
        
        // studentNames.push(userInput) //add new item to an existing array
        // console.log(studentNames.length);
        
        if (studentNames.indexOf(userInput) != -1) {
            alert("Student name already exists")
        } else {
            studentNames.push(userInput)
        table.innerHTML = ''
        students();
        }

        // table.innerHTML = ''
        // students();

        // for (let i = studentNames.length - 1; i < studentNames.length; i++) {
        //  table.innerHTML += `<tr>
        //  <td>${i + 1}</td>
        //  <td>${studentNames[i]}</td>
        //  </tr>`
        // }
    }

    // function deleteStudent(val) {
    //     //splice method
    //     //studentNames.splice(val, 1);
    //     studentNames = studentNames.slice(val, 1);
    //     console.log(studentNames);
    //     table.innerHTML = '';
    //     students();
    // }

    //slice method
    // let numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9];
    // numbers = [...numbers.slice(0, 8), ...numbers.slice(9)]
    // console.log(numbers);
    // studentNames.slice(0, val)
    let letters = ['b', 'y', 'g', 'c', 'o', 'm'];
    letters = [...letters.slice(0,3), ...letters.slice(4)];
    //to remove the last without index
    // letters = [...letters.slice(0, letters.length-1)];
    console.log(letters)
    
    function deleteStudent(val) {
        studentNames = [...studentNames.slice(0, val), ...studentNames.slice(val+1)]
        table.innerHTML = '';
        students();
        console.log(studentNames);
    }

    function removeLast() {
        studentNames.pop();
        console.log(studentNames);
        table.innerHTML='';
        students();
    }
 
    // OTP generator. Ticket number generator. Math.random()
    //Assignment
    //Design a random student matric number
    //A recharge card generator