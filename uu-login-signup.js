const loginBtn = document.getElementById('form-login-btn');
const signupBtn = document.getElementById('form-signup-btn');
const formsWrapper = document.querySelector('.forms-wrapper');
const toggleLinks = document.querySelectorAll('.toggle-link');

function showLogin() {
    formsWrapper.style.transform = 'translateX(0%)';
    loginBtn.classList.add('active');
    signupBtn.classList.remove('active');
}

function showSignup() {
    formsWrapper.style.transform = 'translateX(-50%)';
    signupBtn.classList.add('active');
    loginBtn.classList.remove('active');
}

loginBtn.addEventListener('click', showLogin);
signupBtn.addEventListener('click', showSignup);

toggleLinks.forEach(link => {
    link.addEventListener('click', () => {
        if (loginBtn.classList.contains('active')) {
            showSignup();
        } else {
            showLogin();
        }
    });
});