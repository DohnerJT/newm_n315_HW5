

const user = {
    email: "jdoe@iu.edu",
    password: "123456",
    name: "Joh Doe",

}

export function SignIn() {
    console.log("Sign in to Acount")

    let userEmail = $("input[name='login_email']").val();
    let userPword = $("input[name='login_pword']").val();

    if(ValidateUserSignin(userEmail, userPword)){
        return true
    }else{
        $("#login_Fail").css("display", "block");
    }
}

export function SignUp(){
    console.log("Sign up for New Acount")
    
    let userFname = $("input[name='signUp_fName']").val();
    let userLname = $("input[name='signUp_lName']").val();
    let userEmail = $("input[name='signUp_email']").val();
    let userPword = $("input[name='signUp_pword']").val();

    $("#field_fail").empty();    

    let validateName = ValidateName(userFname, userLname)
    let validateEmail = ValidateEmail(userEmail)
    let validatePword = ValidatePword(userPword)

    if(!validateEmail || !validatePword || !validateName){
        $("#field_fail").css("display", "block");
        return false
    }

    return true

    console.log(userFname)
    console.log(userLname)
    console.log(userEmail)
    console.log(userPword)
}

//Signe in validation
function ValidateUserSignin(email, pWord){

    if(user.email === email){
        if(user.password === pWord){
            return true
        }
    }

    return false
}

//Signe up Validation
function ValidateName(fName, lName) {
    if(!fName || !lName){
        AddAlert("Name Fields Are Required")
        return false
    }
    return true
}

function ValidateEmail(email) {
    if(email.includes("@")){
        if(email.includes(".")){
            return true
        }
    }

    AddAlert("A Valid E-mail is Required")
    
}

function ValidatePword(pWord) {
    
    if(pWord.length >= 6){
        return true
    }

    AddAlert("Password must be 6 charaters or more")
}

function AddAlert(msg){
    $("#field_fail").append(`<p>${msg}</p>`);
}