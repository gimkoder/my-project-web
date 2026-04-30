// Firebase auth
const auth = firebase.auth();

// 요소
const mainCloud = document.getElementById("mainCloud");
const mainText = document.getElementById("mainText");

const leftCloud = document.querySelector(".cloud-left");
const rightCloud = document.querySelector(".cloud-right");
const textBox = document.querySelector(".text-box");
const headline = document.querySelector(".headline");

let isOpened = false;
let currentState = "init"; 
// init → login → logout


// 🔹 중앙 구름 클릭
mainCloud.addEventListener("click", () => {

  // ✅ 1. 처음 클릭 → UI 펼치기
  if (!isOpened) {
    isOpened = true;
    currentState = "login";

    headline.classList.add("hide");

    leftCloud.classList.remove("hidden");
    rightCloud.classList.remove("hidden");

    void leftCloud.offsetWidth;

    leftCloud.classList.add("show");
    rightCloud.classList.add("show");

    setTimeout(() => {
      textBox.classList.remove("hidden");
      textBox.classList.add("show");
    }, 250);

    mainText.textContent = "Login";
    return;
  }


  // ✅ 2. Login 상태
  if (currentState === "login") {
    const user = auth.currentUser;

    if (user) {
      alert("로그인 상태입니다.");

      // 👉 Logout으로 변경
      mainText.textContent = "Logout";
      currentState = "logout";

    } else {
      location.href = "http://127.0.0.1:5000/login";
    }

    return;
  }


  // ✅ 3. Logout 상태
  if (currentState === "logout") {

    // 🔥 로그아웃 실행
    auth.signOut().then(() => {

      // 👉 UI 초기화
      resetUI();

    }).catch((error) => {
      console.error("로그아웃 오류:", error);
    });

  }

});


// 🔥 UI 초기화 함수 (핵심)
function resetUI() {

  isOpened = false;
  currentState = "init";

  // 텍스트 복구
  mainText.textContent = "Click!";

  // 헤드라인 복구
  headline.classList.remove("hide");

  // 구름 숨김
  leftCloud.classList.remove("show");
  rightCloud.classList.remove("show");

  leftCloud.classList.add("hidden");
  rightCloud.classList.add("hidden");

  // 텍스트 박스 숨김
  textBox.classList.remove("show");
  textBox.classList.add("hidden");
}


// 🔹 왼쪽 구름
leftCloud.addEventListener("click", () => {
  handleNavigation("http://127.0.0.1:5000/chat-page");
});

// 🔹 오른쪽 구름
rightCloud.addEventListener("click", () => {
  handleNavigation("http://127.0.0.1:5000");
});


// 🔥 로그인 체크 이동
function handleNavigation(targetPage) {
  const user = auth.currentUser;

  if (!user) {
    localStorage.setItem("redirectAfterLogin", targetPage);
    location.href = "http://127.0.0.1:5000/login";
    return;
  }

  location.href = targetPage;
}


// 🔥 상태 확인
auth.onAuthStateChanged(user => {
  if (user) {
    console.log("로그인 유지됨:", user.email);

    // 👉 예: 중앙 구름 텍스트 변경
    document.querySelector(".cloud-text.main").textContent = "My Page";
  } else {
    console.log("로그아웃 상태");
  }
});