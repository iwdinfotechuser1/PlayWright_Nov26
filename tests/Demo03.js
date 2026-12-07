function login(username, password){

    if(username === "student" && password ==="Password123"){
        console.log("Login Succesfull")
    } else {
        console.log("Invalid Username or Password");
    }
}

// Test Case 1
login("student","Password123");

// Test Case 2
login("sdhgfjs","Password123");

// Test Case 3
login("student","");