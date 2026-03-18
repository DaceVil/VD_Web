function showAlertClick() {
    alert("Button clicked!");
}

function showAlertPress() {
    alert("You pressed there!");
}

const greetingElement = document.getElementById('greeting');
function updateClock() {

    const now = new Date();
    // const hour = now.getHours();
    const hour = 7;
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');

    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const seconds = String(now.getSeconds()).padStart(2, '0');

    const element = document.getElementById('greeting')
    if (hour >= 6 && hour < 18) {
        element.style.color = "pink";
        element.style.backgroundColor = "fff9e6"
    }
    else {
        element.style.color = "dodgerblue"
        element.style.backgroundColor = "e6f2ff"
    }


    const yearFirstDate = `${year}/${month}/${day} ${hours}:${minutes}:${seconds}`;
    document.getElementById('greeting').innerText = `Hello today 😀 \n ${yearFirstDate}`;
    // document.getElementById('greeting').innerHTML = `Hello today 😀 <br> ${yearFirstDate}`;

}
updateClock();
setInterval(updateClock, 1000)