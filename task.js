var form = document.getElementById("registrationForm");
var genderError = document.getElementById("genderError");
var languageError = document.getElementById("languageError");

function validateUserName(){
    const userName = document.getElementById("username").value;
    const usernamePattern = /^[a-zA-Z0-9]{3,15}$/;
    if (!userName) return "username is required"
        
    if (!usernamePattern.test(userName)) return"username is invalid.must be between 3 and 15 characters long";
    return null;
}
function validateEmail()
{
    const email = document.getElementById("email").value;
    const emailPattern = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]{2,}\.[a-zA-Z]{2,3}$/;
    if (!email) return "email is required";
    if( !emailPattern.test(email)) return "email is invalid";
    return null;
}
function validatePassword(){
    const pass = document.getElementById("password").value;
    const passPattern = /^[a-zA-Z0-9!@#$%^&*]{6,}$/
    if(!pass) return "password is required";
    if(!passPattern.test(pass)) return "password is invalid it must be at least 6 characters long";
    return null;
}
function validateGender()
{
    const gender = document.getElementsByName("gender");
    for (const selected of gender)
         {
    if (selected.checked) return null; 
         }
return "Please select a gender"; 
}
function validateLanguage(){
    const language = document.getElementsByName("language");
    let count = 0;
    for (const lang of language) {
        if (lang.checked) {count++};
    }
    if (count === 0) return "Please select language"; 
    if (count < 2) return "Please select at least two languages"; 
    return null;
}
function validatePhone(){
    const phone = document.getElementById("phone").value;
    const phonePattern = /^(011|012|010|015)\d{8}$/;
    if(!phone) return "phone is required";
    if(!phonePattern.test(phone)) return "phone is invalid";
    return null;
}
function setInputStatus(inputId, message) {
    const input = document.getElementById(inputId);  
    const errorSpan = document.getElementById(inputId + "Error");
    
    if (!message) { 
        input.classList.add("valid");
        input.classList.remove("invalid");
        errorSpan.style.color = "green";
        errorSpan.textContent = "";
    } else { 
        input.classList.add("invalid");
        input.classList.remove("valid");
        errorSpan.textContent = message; 
        errorSpan.style.color = "red";
    }
}
form.addEventListener("submit",function(e){
        e.preventDefault();
        const usernameMessage = validateUserName();
        const emailMessage = validateEmail();
        const passwordMessage = validatePassword();
        const phoneMessage = validatePhone();
        const genderMessage = validateGender();
        const languageMessage = validateLanguage();
        setInputStatus("username", usernameMessage);
        setInputStatus("email", emailMessage);
        setInputStatus("password", passwordMessage);
        setInputStatus("phone", phoneMessage);
            if (genderMessage) {
            genderError.textContent = genderMessage;
            genderError.style.color = "red";
            } else {
                genderError.textContent = "";
            }
        if(languageMessage)
        {
            languageError.textContent = languageMessage;
            languageError.style.color = "red";
        }
        else {
            languageError.textContent = "";
        }
        if (!usernameMessage && !emailMessage && !passwordMessage && !phoneMessage && !genderMessage && !languageMessage) {
            alert("Form submitted successfully!");
            form.submit();
            window.location.href = "success.html";
        }

    })
document.getElementById("username").addEventListener("input", function() {
    setInputStatus("username", validateUserName());
});
document.getElementById("email").addEventListener("input", function() {
    setInputStatus("email", validateEmail());
});
document.getElementById("password").addEventListener("input", function() {
    setInputStatus("password", validatePassword());
});
document.getElementById("phone").addEventListener("input", function() {
    setInputStatus("phone", validatePhone());
});
var genders = document.getElementsByName("gender");

for (var i = 0; i < genders.length; i++) {
    genders[i].addEventListener("change", function () {
        var genderr = validateGender();

        if (genderr) {
            genderError.textContent = genderr;
            genderError.style.color = "red";
        } else {
            genderError.textContent = "";
        }
    });
}

var languages = document.getElementsByName("language");
for (var i = 0; i < languages.length; i++) {
    languages[i].addEventListener("change", function () {
        var languagee = validateLanguage();
        if (languagee) {
            languageError.textContent = languagee;
            languageError.style.color = "red";
        } else {
            languageError.textContent = "";
        }
    });
}