addList = []

const addStd = () => {
    const user = document.getElementById('userInput').value;
    if (user == '') {
        alert('Enter Something na')
    } else {
        addList.push(user)

        display.innerHTML = ''

        for (let i = 0; i < addList.length; i++) {
          display.innerHTML += `<p>${i+1}. ${addList[i]}</p>`
        }
        document.getElementById('userInput').value = ''
    }
}