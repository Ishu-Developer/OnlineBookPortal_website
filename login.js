function validateLogin() {
            var username = document.getElementById('username').value;
            var password = document.getElementById('password').value;
            
            // Basic validation
            if (username === "" || password === "") {
                alert("Please fill in all fields!");
                return false;
            }
            
            // Simple authentication check (for static demo)
            if (username === "admin" && password === "admin123") {
                alert("Login Successful! Welcome " + username);
                // Redirect to home page or catalogue
                window.location.href = "catalogue.html";
                return false;
            } else {
                alert("Invalid username or password!");
                return false;
            }
}