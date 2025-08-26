const validPin = 1234;
const transactionData = []

function getInputValueNumber(id) {
    const inputValueNumber = parseInt(document.getElementById(id).value)
    return inputValueNumber
}
function getInputValue(id) {
    const inputValue = document.getElementById(id).value
    return inputValue
}
function getInnerText(id) {
    const innerText = parseInt(document.getElementById(id).innerText)
    return innerText
}
function setInnerText(value) {
    document.getElementById("available-balance").innerText = value;
}

// function to toggle
function handleToggle(id) {
    const forms = document.getElementsByClassName("form")

    for (const form of forms) {
        form.style.display = "none"
    }
    document.getElementById(id).style.display = "block"
}

// add money
document.getElementById("add-money-btn").addEventListener("click", function (e) {
    e.preventDefault();
    const bank = getInputValue("bank")
    const accountNumber = getInputValue("account-number")
    const addAmount = getInputValueNumber("add-amount")
    const addPin = getInputValueNumber("add-pin")
    const availableBalance = getInnerText("available-balance")

    if (accountNumber.length !== 11) {
        alert("Please provide valid account number")
        return
    }
    if (addAmount <= 0 || isNaN(addAmount)) {
        alert("please provide valid amount")
        return
    }
    if (addPin !== validPin) {
        alert("Please provide valid pin number")
        return
    }

    const totalAvailableBalance = addAmount + availableBalance
    setInnerText(totalAvailableBalance)

    const data = {
        name: "Add Money",
        date: new Date().toLocaleTimeString()
    }
    transactionData.unshift(data)
    
})

document.getElementById("transaction-button").addEventListener("click", function () {
    const container = document.getElementById("container")
    container.innerText = ""
    for (const data of transactionData) {
        // console.log(data);
        const div = document.createElement("div")
        div.innerHTML = `<div
                    class="px-4 py-3 mb-3 flex justify-between items-center rounded-2xl bg-white mx-4 border border-gray-200 ">
                    <div class="flex items-center gap-3">
                        <img class="bg-[#f4f5f7] p-3 rounded-full" src="./assets/wallet1.png" alt="">
                        <div>
                            <h2>${data.name}</h2>
                            <p>${data.date}</p>
                        </div>
                    </div>
                    <i class="fa-solid fa-ellipsis-vertical"></i>
                </div>`
        container.appendChild(div);

    }

})
// cash out
document.getElementById("cash-out-btn").addEventListener("click", function (e) {
    e.preventDefault();
    const agentNumber = getInputValue("agent-number")
    const withdrawAmount = getInputValueNumber("cash-out-amount")
    const cashOutPin = getInputValueNumber("cash-out-pin")
    const availableBalance = getInnerText("available-balance")
    if (agentNumber.length !== 11) {
        alert("Please provide valid account number")
        return
    }
    if (withdrawAmount <= 0 || isNaN(withdrawAmount)) {
        alert("please provide valid amount")
        return
    }
    if (cashOutPin !== validPin) {
        alert("Please provide valid pin number")
        return
    }

    const totalAvailableBalance = availableBalance - withdrawAmount
    setInnerText(totalAvailableBalance)

    const data = {
        name: "Cash Out",
        date: new Date().toLocaleTimeString()
    }
    transactionData.unshift(data)
})
// Transfer Money
document.getElementById("transfer-btn").addEventListener("click", function (e) {
    e.preventDefault();
    const userNumber = getInputValue("user-number")
    const userAmount = getInputValueNumber("user-amount")
    const userPin = getInputValueNumber("user-pin")
    const availableBalance = getInnerText("available-balance")
    if (userNumber.length !== 11) {
        alert("Please provide valid account number")
        return
    }
    if (userAmount <= 0 || isNaN(userAmount)) {
        alert("please provide valid amount")
        return
    }
    if (userPin !== validPin) {
        alert("Please provide valid pin number")
        return
    }

    const totalAvailableBalance = availableBalance - userAmount
    setInnerText(totalAvailableBalance)

    const data = {
        name: "Transfer Money",
        date: new Date().toLocaleTimeString()
    }
    transactionData.unshift(data)
})
// Get Bonus
document.getElementById("bonus-btn").addEventListener("click", function (e) {
    e.preventDefault();
    const bonusCoupon = getInputValue("bonus-coupon")
    const availableBalance = getInnerText("available-balance")

    if (bonusCoupon ==="BONUS500") {
        const totalAvailableBalance = availableBalance + 500
    setInnerText(totalAvailableBalance)
        
    }
    else if (bonusCoupon ==="BONUS1000") {
        const totalAvailableBalance = availableBalance + 1000
    setInnerText(totalAvailableBalance)
        
    }
    else {
        alert("please provide valid coupon")
        return
    }

    const data = {
        name: "Get Bonus",
        date: new Date().toLocaleTimeString()
    }
    transactionData.unshift(data)
})
// pay bill
document.getElementById("pay-btn").addEventListener("click", function (e) {
    e.preventDefault();
    const selectBank = getInputValue("select-bank")
    const billerNumber = getInputValue("biller-number")
    const payAmount = getInputValueNumber("pay-amount")
    const payPin = getInputValueNumber("pay-pin")
    const availableBalance = getInnerText("available-balance")

    if (billerNumber.length !== 11) {
        alert("Please provide valid Biller Account Number")
        return
    }
    if (payAmount <= 0 || isNaN(payAmount)) {
        alert("please provide valid amount")
        return
    }
    if (payPin !== validPin) {
        alert("Please provide valid pin number")
        return
    }

    const totalAvailableBalance = availableBalance - payAmount
    setInnerText(totalAvailableBalance)
    const data = {
        name: "pay bill",
        date: new Date().toLocaleTimeString()
    }
    transactionData.unshift(data)
})
// transaction


// Toggle button
document.getElementById("add-button").addEventListener("click", function () {
    handleToggle("add-money-parent")
})

document.getElementById("cash-button").addEventListener("click", function () {
    handleToggle("cash-out-parent")
})
document.getElementById("transfer-money-button").addEventListener("click", function () {
    handleToggle("transfer-money-parent")
})
document.getElementById("get-bonus-button").addEventListener("click", function () {
    handleToggle("get-bonus-parent")
})
document.getElementById("pay-bill-button").addEventListener("click", function () {
    handleToggle("pay-bill-parent")
})
document.getElementById("transaction-button").addEventListener("click", function () {
    handleToggle("transaction-parent")
})


document.getElementById("logout-btn").addEventListener("click", function (e) {
    e.preventDefault();
    window.location.href = "./index.html"

})