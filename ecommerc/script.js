addStd = []

const addList = () => { 
    const user = document.getElementById('userInput').value;
    if (user === '') {
        alert('Input Something, Odeh');
    } else {
        addStd.push(user);
        console.log(addStd);
        // display.innerHTML = addStd;
        display.innerHTML = ''
        showItems();
    }
}

        function showItems() {
        display.innerHTML = ''

        // for (let i = 0; i < addStd.length; i++) {
        //     console.log(addStd[i])
            
        //     document.getElementById('display').innerHTML += `<p>${i+1}. ${addStd[i]}</p>
        //     <button onclick="deleteItem(${i})">Delete</button>
        //     <button onclick="editItem()">Edit</button>`

        //     document.getElementById('userInput').value = '';
        // }

        addStd.map((info, i) => {
            display.innerHTML += `<p>${i+1}. ${info}</p>
           <button onclick="deleteItem(${i})">Delete</button>
           <button onclick="editItem()">Edit</button>`
        })
        }

const deleteItem = (index) => {
    const confarm = confirm('are you sure');
    console.log(confarm)
    if (confarm) {
        addStd.splice(index, 1)
        console.log(addStd);
        showItems();
    } else {
        showItems();
    }
}