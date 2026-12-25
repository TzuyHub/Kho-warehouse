// Thêm vào index.html: <script src="kho-api.js"></script>
const KHO_API = "https://kho-account.duy889652.workers.dev";

async function khoGoi(path, body = {}) {
  const r = await fetch(KHO_API + path, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: "Bearer " + (localStorage.getItem("kho_token") || ""),
    },
    body: JSON.stringify(body),
  });
  const data = await r.json();
  if (!r.ok) throw new Error(data.error);
  return data;
}

async function khoDangNhap(login, password) {
  const { token } = await khoGoi("/login", { login, password });
  localStorage.setItem("kho_token", token); // account.html đọc token này
}

async function khoDangXuat() {
  await khoGoi("/logout").catch(() => {});
  localStorage.removeItem("kho_token");
}

// Đăng ký:  await khoGoi("/register", { display_name, username, email, password, password2 });
//           await khoDangNhap(username, password);
// Đổi tên:  await khoGoi("/profile", { display_name });
// Đổi MK:   await khoGoi("/password", { old_password, password, password2 });
