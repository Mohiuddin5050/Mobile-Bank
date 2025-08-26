document.getElementById("Login-btn").addEventListener("click", function (e) {
    e.preventDefault();
    const validMobileNumber = 12345678910;
    const validPinNumber = 1234;

    const mobileNumberValue = parseInt(document.getElementById("mobile-number").value);
    const pinNumberValue = parseInt(document.getElementById("pin-number").value);

    if (mobileNumberValue === validMobileNumber && pinNumberValue === validPinNumber) {
        window.location.href = "./payoo.html"
    } else if(mobileNumberValue !== validMobileNumber){
        alert("Invalid Mobile number")
    }else{
        alert("Invalid Pin number")
    }
        
    
})
