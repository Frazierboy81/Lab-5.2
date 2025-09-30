const userContainer = document.getElementsByClassName('container');
const userName = document.getElementById('username')
const registerForm = document.getElementById('registrationForm');
const email = document.getElementById('email');
const userPassword = document.getElementById('password');
const confirmPass = document.getElementById('confirmPassword');
const submitBtn = document.getElementById('submit');
const nameError = document.getElementById('usernameError');
const userEmailError = document.getElementById('emailError');
const userPasswordError = document.getElementById('passwordError');



document.addEventListener('DOMContentLoaded', function(){
    const userLocalStorage = localStorage.getItem('username');

    if(userLocalStorage) {
        userName.value = userLocalStorage
    }
})

userName.addEventListener('input', function(event){
    // console.log(event.target.validity);
    if(event.target.validity.tooShort){
        userName.setCustomValidity("Please enter at least 8 characters!")
    } else {
        userName.setCustomValidity('');
    }
    nameError.textContent = userName.validationMessage
})

email.addEventListener('input', function(){
    let emailInput = email.textContent;
    
    if (emailInput.includes("@")) {
        email.setCustomValidity("Please include the @ symbol!")
    } 
    userEmailError.textContent = email.validationMessage
})

userPassword.addEventListener('input', function(){
    if(userPassword.validity.patternMismatch){
        userPassword.setCustomValidity("Please enter at least 8 characters!")
    } else {
        userPassword.setCustomValidity('');
    }

    userPasswordError.textContent = userPassword.validationMessage
})

confirmPass.addEventListener('input', function(){
    if(userPassword !== confirmPass){
        confirmPass.setCustomValidity("Please enter matching passwords!")
    }

})

submitBtn.addEventListener('submit', function(event){
    event.preventDefault();
    registerForm = true

    if(registerForm == true){
        alert("Form submitted successfully")
    } else {
        alert('Please complete form')
    }

});