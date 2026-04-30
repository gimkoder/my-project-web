// 🔥 Firebase는 config에서 이미 초기화됨
const auth = firebase.auth();

document.addEventListener("DOMContentLoaded", () => {

  const msg = document.getElementById("welcome-msg");
  const logoutBtn = document.getElementById("logoutBtn");

  console.log("🔥 page2 로드됨");

  // 🔥 로그인 상태 체크
  auth.onAuthStateChanged(user => {
  if (user) {
    document.getElementById('welcome-msg').textContent =
      user.email + ' 님, 환영합니다!';
  } else {
    // 🔥 로그인 안 되어 있으면 다시 로그인 페이지로
    alert("로그인이 필요합니다.");
    location.href = "/login";
  }
});

  // 🔥 로그아웃 버튼 (이벤트 방식으로 변경)
  logoutBtn.addEventListener("click", () => {
    console.log("🔥 로그아웃 클릭");

    auth.signOut()
      .then(() => {
        alert("로그아웃되었습니다.");
        location.href = "http://127.0.0.1:5502/index.html";  // 🔥 핵심 수정
      })
      .catch(err => {
        console.error(err);
        alert("로그아웃 실패");
      });
  });

});


// 🔥 채팅 함수
async function sendMessage() {

  const input = document.getElementById("userInput");
  const chatBox = document.getElementById("chatBox");

  const message = input.value.trim();
  if (!message) return;

  appendMessage("user", message);
  input.value = "";

  const loadingEl = appendMessage("ai", "입력 중...");

  try {
    const response = await fetch("/chat", {  // 🔥 수정
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message })
    });

    if (!response.ok) throw new Error();

    const data = await response.json();

    loadingEl.remove();
    appendMessage("ai", data.reply || "응답 없음");

  } catch (e) {
    loadingEl.remove();
    appendMessage("ai", "서버 연결 실패");
  }

  chatBox.scrollTop = chatBox.scrollHeight;
}


// 🔥 메시지 추가
function appendMessage(role, text) {
  const chatBox = document.getElementById("chatBox");

  const div = document.createElement("div");
  div.className = `message ${role}`;
  div.textContent = text;

  chatBox.appendChild(div);
  chatBox.scrollTop = chatBox.scrollHeight;

  return div;
}