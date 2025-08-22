//alert
function showWelcome() {
    alert("Welcome to JavaScript!");
}
function goodMorning() {
    alert("Good Morning!");
}
function goodAfternoon() {
    alert("Good Afternoon!");
}
function goodNight() {
    alert("Sleep Well.");
}
function specialMessage() {
    alert("Special Message for You!");
}
//User Info
//Get My Name
function getName(){
    let name= prompt("Enter Your Name: ")
    if (name) {
        document.getElementById("displayName").innerText = "Hello" + name + "!";
    }
}
//Calculate Age
function calculateAge() {
    let input = prompt("Enter your Birthday: ");
    if (input) {
        let age; 

        if(/^\{4}$/.test(input)) {
            age = new Date().getFullYear() - parseInt(input);
        }
        //If user types only a year.
     } else {
            let birthDate = new Date(input);
            if(!isNaN(birthDate)) {
                let today = new Date();
                age = today.getFullYear() - birthDate.getFullYear();
                //Adjust of Birthday has not occured yet this Year.
                if (
                    today.getMonth() < birthDate.getMonth() ||
                    (today.getMonth === birthDate.getMonth() &&
                    today.getDate() < birthDate.getDate())
                ) {
                    age--;
                }
            }
        }
        if (age) {
            document.getElementById("ageResult").innerText =
            "You are " + age + " years old.";
        } else {
            document.getElementById("ageResult").innerText =
            "Invalid input. Use YYY or MM/DD/YYYY";
        }
    }
//GET PROFILE
function getProfile() {
    let fname = prompt("First Name: ");
    let lname = prompt("Last Name: ");
    let hobby = prompt("Favorite Hobby: ");
    let food = prompt("Favorite Food: ");
    document.getElementById("profile").innerText =
    "Name: " + fname + "" + lname + "" + "| Hobby: " + hobby + "" + "| Food: " + food; 
}
//Ask Permission
function askPermission() {
    if(confirm("May I change the bg-color?")) {
        document.body.style.backgroundColor = "lightblue";
    } else {
        alert("K")
        document.body.style.backgroundColor = "white";
    }
}

