
function check_data(){

var User = document.getElementById("User").value;
var Email = document.getElementById("Email").value;
var Pass = document.getElementById("password").value;
var Confirm = document.getElementById("Confirm").value;
var result = document.getElementById("result");
var submit = document.getElementById("submitForm");


result.setAttribute("class","alert alert-danger text-center p-3  ");
submit.setAttribute("class", "btn btn-danger btn-block")

if (User=="" && Email=="" && Pass=="" && Confirm=="") {

result.innerHTML = "Enter Valid Data";
return false ;

}else if (User.length <5 || User.length >15 ) {

    result.innerHTML = "Enter 5-15 character in Username ";
    return false;
} else if (Email.indexOf("@") == -1 || Email.indexOf(".com")== -1 ){

    result.innerHTML = "Enter Valid name";
    return false;
} else if (Pass.length< 8){
result.innerHTML ="Enter Strong password";
return false;

} else if  (Confirm!= Pass) {

    result.innerHTML ="Matched Password";
    return false;

}else {

    return true;
}



}