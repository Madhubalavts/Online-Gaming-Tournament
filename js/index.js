//login and reg id

    function showOverlay() {
      document.getElementById('aaa').style.display = 'flex';
    }

    function hideOverlay() {
      document.getElementById('aaa').style.display = 'none';
    }

    const loginTab = document.getElementById("loginTab");
    const signupTab = document.getElementById("signupTab");
    const loginForm = document.getElementById("loginForm");
    const signupForm = document.getElementById("signupForm");
    const switchSignup = document.getElementById("switchSignup");
    const switchLogin = document.getElementById("switchLogin");

    // Switch to Login
    function showLogin() {
    loginForm.classList.add("active");
    signupForm.classList.remove("active");
    loginTab.classList.add("active");
    signupTab.classList.remove("active");
    }

    // Switch to Signup
    function showSignup() {
    signupForm.classList.add("active");
    loginForm.classList.remove("active");
    signupTab.classList.add("active");
    loginTab.classList.remove("active");
    }

    loginTab.addEventListener("click", showLogin);
    signupTab.addEventListener("click", showSignup);
    switchSignup.addEventListener("click", showSignup);
    switchLogin.addEventListener("click", showLogin);

    document.getElementById("regId").textContent = Math.floor(100000000 + Math.random() * 900000000);

    // about

    console.log("About Us page loaded successfully!");

    // profile

    document.getElementById("playerForm").addEventListener("submit", function(event) {
      event.preventDefault();

      const fullname = document.getElementById("fullname").value;
      const email = document.getElementById("email").value;
      const phone = document.getElementById("phone").value;
      const dob = document.getElementById("dob").value;
      const username = document.getElementById("username").value;
      const password = document.getElementById("password").value;

      if(fullname && email && phone && dob && username && password){
        alert("Profile Created Successfully!\n\n" +
              "Name: " + fullname + "\n" +
              "Email: " + email + "\n" +
              "Phone: " + phone + "\n" +
              "DOB: " + dob + "\n" +
              "Username: " + username);
      } else {
        alert("Please fill all fields.");
      }
    });

    // pricing

    function showOverlayp() {
      document.getElementById('bbb').style.display = 'flex';
    }

    function hideOverlayp() {
      document.getElementById('bbb').style.display = 'none';
    }

    //index

    document.querySelectorAll('.btnh').forEach(btn => {
      btn.addEventListener('click', e => {
        if(btn.textContent.includes("Register")){
          e.preventDefault();
          alert("Thanks for registering! We’ll notify you with updates.");
        }
      });
    });