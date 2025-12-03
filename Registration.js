// Password visibility toggle
function togglePassword() {
    const passwordField = document.getElementById('password');
    const type = passwordField.getAttribute('type') === 'password' ? 'text' : 'password';
    passwordField.setAttribute('type', type);
}

function toggleConfirmPassword() {
    const confirmPasswordField = document.getElementById('confirmPassword');
    const type = confirmPasswordField.getAttribute('type') === 'password' ? 'text' : 'password';
    confirmPasswordField.setAttribute('type', type);
}

// Password strength indicator
document.getElementById('password')?.addEventListener('input', function() {
    updatePasswordStrength(this.value);
});

function updatePasswordStrength(password) {
    const strengthBar = document.getElementById('strengthBar');
    const strengthText = document.getElementById('strengthText');
    let strength = 'weak';

    // Remove all classes
    strengthBar.classList.remove('weak', 'medium', 'strong');
    strengthText.classList.remove('weak', 'medium', 'strong');

    if (password.length >= 6) {
        if (password.length >= 8 && /[A-Z]/.test(password) && /[0-9]/.test(password) && /[!@#$%^&*]/.test(password)) {
            strength = 'strong';
            strengthText.textContent = 'Strong Password ✓';
        } else if (password.length >= 8 && (/[A-Z]/.test(password) || /[0-9]/.test(password))) {
            strength = 'medium';
            strengthText.textContent = 'Medium Password';
        } else {
            strength = 'weak';
            strengthText.textContent = 'Weak Password';
        }
    } else {
        strengthText.textContent = 'Password too short';
    }

    strengthBar.classList.add(strength);
    strengthText.classList.add(strength);
}

// Validation functions
function validateFirstName(value) {
    const nameRegex = /^[a-zA-Z\s]{2,}$/;
    return nameRegex.test(value);
}

function validateMiddleName(value) {
    if (value.trim() === '') return true; // Optional field
    const nameRegex = /^[a-zA-Z\s]{2,}$/;
    return nameRegex.test(value);
}

function validateLastName(value) {
    const nameRegex = /^[a-zA-Z\s]{2,}$/;
    return nameRegex.test(value);
}

function validateEmail(value) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(value);
}

function validateMobileNumber(value) {
    const mobileRegex = /^[0-9]{10}$/;
    return mobileRegex.test(value);
}

function validateUsername(value) {
    const usernameRegex = /^[a-zA-Z0-9@._-]{3,}$/;
    return usernameRegex.test(value);
}

function validatePassword(value) {
    return value.length >= 6;
}

function validatePasswordMatch(password, confirmPassword) {
    return password === confirmPassword;
}

// Show/Hide Error Messages
function showError(fieldId, message) {
    const errorElement = document.getElementById(fieldId + 'Error');
    const inputElement = document.getElementById(fieldId);
    
    if (errorElement) {
        errorElement.textContent = message;
        errorElement.classList.add('show');
    }
    if (inputElement) {
        inputElement.classList.add('error');
        inputElement.classList.remove('success');
    }
}

function hideError(fieldId) {
    const errorElement = document.getElementById(fieldId + 'Error');
    const inputElement = document.getElementById(fieldId);
    
    if (errorElement) {
        errorElement.classList.remove('show');
    }
    if (inputElement) {
        inputElement.classList.remove('error');
        inputElement.classList.add('success');
    }
}

// Real-time validation
document.getElementById('firstName')?.addEventListener('blur', function() {
    if (validateFirstName(this.value)) {
        hideError('firstName');
    } else {
        showError('firstName', 'First name must contain only alphabets (min 2 characters)');
    }
});

document.getElementById('middleName')?.addEventListener('blur', function() {
    if (validateMiddleName(this.value)) {
        hideError('middleName');
    } else {
        showError('middleName', 'Middle name must contain only alphabets');
    }
});

document.getElementById('lastName')?.addEventListener('blur', function() {
    if (validateLastName(this.value)) {
        hideError('lastName');
    } else {
        showError('lastName', 'Last name must contain only alphabets (min 2 characters)');
    }
});

document.getElementById('email')?.addEventListener('blur', function() {
    if (validateEmail(this.value)) {
        hideError('email');
    } else {
        showError('email', 'Please enter a valid email address');
    }
});

document.getElementById('mobile')?.addEventListener('blur', function() {
    if (validateMobileNumber(this.value)) {
        hideError('mobile');
    } else {
        showError('mobile', 'Mobile number must be exactly 10 digits');
    }
});

document.getElementById('username')?.addEventListener('blur', function() {
    if (validateUsername(this.value)) {
        hideError('username');
    } else {
        showError('username', 'Username must be 3+ characters (letters, numbers, @._-)');
    }
});

document.getElementById('password')?.addEventListener('blur', function() {
    if (validatePassword(this.value)) {
        hideError('password');
    } else {
        showError('password', 'Password must be at least 6 characters');
    }
});

document.getElementById('confirmPassword')?.addEventListener('blur', function() {
    const password = document.getElementById('password').value;
    if (validatePasswordMatch(password, this.value)) {
        hideError('confirmPassword');
    } else {
        showError('confirmPassword', 'Passwords do not match');
    }
});

// Form submission
function handleRegistration(event) {
    event.preventDefault();

    // Get form values
    const firstName = document.getElementById('firstName').value.trim();
    const middleName = document.getElementById('middleName').value.trim();
    const lastName = document.getElementById('lastName').value.trim();
    const gender = document.getElementById('gender').value;
    const email = document.getElementById('email').value.trim();
    const mobile = document.getElementById('mobile').value.trim();
    const username = document.getElementById('username').value.trim();
    const password = document.getElementById('password').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    const terms = document.getElementById('terms').checked;

    let isValid = true;

    // Validate all fields
    if (!validateFirstName(firstName)) {
        showError('firstName', 'First name must contain only alphabets (min 2 characters)');
        isValid = false;
    } else {
        hideError('firstName');
    }

    if (!validateMiddleName(middleName)) {
        showError('middleName', 'Middle name must contain only alphabets');
        isValid = false;
    } else {
        hideError('middleName');
    }

    if (!validateLastName(lastName)) {
        showError('lastName', 'Last name must contain only alphabets (min 2 characters)');
        isValid = false;
    } else {
        hideError('lastName');
    }

    if (!gender) {
        showError('gender', 'Please select a gender');
        isValid = false;
    } else {
        hideError('gender');
    }

    if (!validateEmail(email)) {
        showError('email', 'Please enter a valid email address');
        isValid = false;
    } else {
        hideError('email');
    }

    if (!validateMobileNumber(mobile)) {
        showError('mobile', 'Mobile number must be exactly 10 digits');
        isValid = false;
    } else {
        hideError('mobile');
    }

    if (!validateUsername(username)) {
        showError('username', 'Username must be 3+ characters (letters, numbers, @._-)');
        isValid = false;
    } else {
        hideError('username');
    }

    if (!validatePassword(password)) {
        showError('password', 'Password must be at least 6 characters');
        isValid = false;
    } else {
        hideError('password');
    }

    if (!validatePasswordMatch(password, confirmPassword)) {
        showError('confirmPassword', 'Passwords do not match');
        isValid = false;
    } else {
        hideError('confirmPassword');
    }

    if (!terms) {
        showError('terms', 'You must agree to the terms and conditions');
        isValid = false;
    } else {
        hideError('terms');
    }

    // If all validations pass
    if (isValid) {
        // Save to localStorage
        const userData = {
            firstName,
            middleName,
            lastName,
            gender,
            email,
            mobile,
            username,
            registeredAt: new Date().toLocaleString()
        };

        localStorage.setItem(username, JSON.stringify(userData));

        // Hide form and show success message
        document.getElementById('registrationForm').style.display = 'none';
        document.getElementById('successMessage').style.display = 'block';

        console.log('Registration Data:', userData);
        console.log('All registrations:', localStorage);
    }
}

// Reset form
function resetForm() {
    document.getElementById('registrationForm').style.display = 'flex';
    document.getElementById('successMessage').style.display = 'none';
    document.getElementById('registrationForm').reset();
    
    // Clear all error classes
    document.querySelectorAll('.form-group input, .form-group select').forEach(field => {
        field.classList.remove('error', 'success');
    });
}
