let form = document.forms[0];

let book = document.querySelector(".btnBook")
let check = document.querySelector(".checkBtn")
let resultOutput = document.getElementById("totalPrice")
let ticketsTable = document.querySelector(".tableForTickets")
let price = 100;
let tickets = [];

function calculatePrice() {
    let checkArr = document.querySelectorAll('input[name="seat"]:checked');
    let result = checkArr.length * price;
    resultOutput.textContent = result;
}
let allSeats = document.querySelectorAll('input[name="seat"]');
allSeats.forEach(seat => {
    seat.addEventListener("change", calculatePrice)
})

function bookTickets() {
    let direction = form.elements.direction.value;
    let date = form.elements.inputDate.value;
    let checkedSeats = document.querySelectorAll('input[name="seat"]:checked');

    if (!date) {
        alert('Please select a date');
        return;
    }

    if (checkedSeats.length === 0) {
        alert('Please select at least one seat');
        return;
    }

    checkedSeats.forEach(seat => {
        tickets.push({
            direction: direction,
            date: date,
            seat: seat.value
        })
    })

    checkedSeats.forEach(seat => seat.checked = false);
    calculatePrice();
}

function updateTable() {
    let html = '<table><tr><th>Direction</th><th>Date</th><th>Seat</th></tr>';

    tickets.forEach(ticket => {
        html += `<tr>
                    <td>${ticket.direction}</td>
                    <td>${ticket.date}</td>
                    <td>${ticket.seat}</td>
                </tr>`;
    });

    html += '</table>';
    ticketsTable.innerHTML = html;
}

check.addEventListener("click", updateTable);
book.addEventListener("click", bookTickets);
