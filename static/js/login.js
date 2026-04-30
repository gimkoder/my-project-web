const auth = firebase.auth();

// 🔥 로그인 유지 설정
auth.setPersistence(firebase.auth.Auth.Persistence.LOCAL);

function login() {
  const email = document.getElementById('login-email').value;
  const password = document.getElementById('login-password').value;

  auth.signInWithEmailAndPassword(email, password)
    .then(() => {
      alert("로그인 성공!");

      const redirect = localStorage.getItem("redirectAfterLogin");

      if (redirect) {
        localStorage.removeItem("redirectAfterLogin");
        location.href = redirect;
      } else {
        location.href = "/chat-page";
      }
    })
    .catch(error => {
      alert(error.message);
    });
}