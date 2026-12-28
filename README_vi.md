<h1 align="center">
  <img src="assets/logo.png" alt="Verso Logo" width="128" height="128"><br>
  Verso Translate
</h1>

<p align="center">
  <strong>Ứng dụng dịch nhỏ gọn cho văn bản đã chọn hoặc tự nhập, trên macOS và Windows.</strong><br>
  Chọn, nhấn phím tắt, đọc. Không tài khoản. Không telemetry.
</p>

<p align="center">
  <a href="https://github.com/lbngoc/verso-translate/releases/latest"><img src="https://img.shields.io/github/v/release/lbngoc/verso-translate?label=Version&color=2f7bbf" alt="Version"></a>
  <a href="https://github.com/lbngoc/verso-translate/releases"><img src="https://img.shields.io/github/downloads/lbngoc/verso-translate/total?label=Downloads&color=2f7bbf" alt="Downloads"></a>
  <a href="#-homebrew-macos"><img src="https://img.shields.io/badge/Homebrew%20Cask-lbngoc%2Ftap%2Fverso-2f7bbf" alt="Homebrew Cask"></a>
  <a href="#-winget-windows"><img src="https://img.shields.io/badge/WinGet-lbngoc.Verso-2f7bbf" alt="WinGet"></a>
  <img src="https://img.shields.io/badge/macOS-13.0%2B-5ba02e" alt="macOS 13.0+">
  <img src="https://img.shields.io/badge/Windows-10%20%7C%2011-5ba02e" alt="Windows 10 | 11">
</p>

---

### (Chọn ngôn ngữ dưới đây / Choose your language below)

<a href="README_vi.md"><img src="https://img.shields.io/badge/Language-Ti%E1%BA%BFng%20Vi%E1%BB%87t-c4473d" alt="Language: Tiếng Việt"></a>
<a href="README.md"><img src="https://img.shields.io/badge/Language-English-5ba02e" alt="Language: English"></a>

---

<p align="center">
  <img src="assets/screenshot.png" alt="Cài đặt Verso, tab Engines" width="100%">
</p>

---

## 📥 Tải về & Cài đặt

### 🍺 Homebrew (macOS)

```bash
brew install --cask lbngoc/tap/verso
```

> **Cập nhật:** Verso tự cập nhật sau khi bạn đồng ý kiểm tra tự động nên không cần `brew upgrade`
> (cask đặt `auto_updates`).

### 🪟 winget (Windows)

> **Đang chờ duyệt:** gói winget đang [chờ moderator của winget-pkgs duyệt](https://github.com/microsoft/winget-pkgs/pull/484566), nên lệnh này
> chưa tìm thấy gói. Trong lúc chờ, dùng bộ cài trong mục **Tải thủ công** bên dưới.

```powershell
winget install lbngoc.Verso
```

> **Cập nhật:** Verso tự cập nhật sau khi bạn đồng ý kiểm tra tự động nên không cần `winget upgrade`.
> SmartScreen vẫn hỏi xác nhận một lần vì bộ cài chưa được ký số.

### 📦 Tải thủ công

|  Hệ điều hành  | Trạng thái |                                         Tải xuống                                          | Hướng dẫn                         |
| :------------: | :--------: | :----------------------------------------------------------------------------------------: | :-------------------------------- |
| **macOS** (Apple Silicon) | ✅ Sẵn sàng | [📥 Verso_aarch64.dmg](https://github.com/lbngoc/verso-translate/releases/latest/download/Verso_aarch64.dmg) | [Xem hướng dẫn](INSTALL.md#macos) |
| **macOS** (Intel) | ✅ Sẵn sàng | [📥 Verso_x64.dmg](https://github.com/lbngoc/verso-translate/releases/latest/download/Verso_x64.dmg) | [Xem hướng dẫn](INSTALL.md#macos) |
| **Windows** (64-bit) | ✅ Sẵn sàng | [📥 Verso_x64-setup.exe](https://github.com/lbngoc/verso-translate/releases/latest/download/Verso_x64-setup.exe) | [Xem hướng dẫn](INSTALL.md#windows) |

Mỗi bản phát hành kèm [`SHA256SUMS.txt`](https://github.com/lbngoc/verso-translate/releases/latest/download/SHA256SUMS.txt); lệnh kiểm tra nằm trong
[INSTALL.md](INSTALL.md).

<details>
<summary><strong>⚠️ macOS: app không mở được?</strong></summary>

Bản cài được ký bằng chứng chỉ riêng của Verso nhưng chưa notarize, nên macOS chặn một lần với thông báo "Apple could not verify
'Verso' is free of malware".

1. Bấm **Done** (không chọn **Move to Trash**).
2. Mở **System Settings › Privacy & Security**, cuộn xuống **Security**, bấm **Open Anyway** cạnh Verso rồi
   nhập mật khẩu. Nút chỉ hiện khoảng một giờ sau lần mở bị chặn.
3. Trên macOS 13 và 14 có thể chuột phải `Verso` trong `Applications` rồi chọn **Open**.
4. Bật Verso trong **Privacy & Security › Accessibility** (macOS 27: **Device Control and Data Access** / **Điều khiển thiết bị và truy cập dữ liệu**; từ 27.3: **System & App Protection Override** / **Ghi đè biện pháp bảo vệ hệ thống & ứng dụng**, ở đó bạn thêm Verso bằng nút **+** rồi chọn **Override System Protections** / **Ghi đè biện pháp bảo vệ hệ thống**) để app đọc được văn bản đã chọn.

Cách dùng Terminal nằm trong [INSTALL.md](INSTALL.md).

</details>

<details>
<summary><strong>⚠️ Windows: SmartScreen chặn bộ cài?</strong></summary>

Bản Windows chưa được ký số. Ở màn hình "Windows protected your PC", chọn **More info** rồi **Run anyway**.
Bộ cài không cần quyền quản trị.

</details>

## ✨ Tính năng

### 🔥 Nổi bật

- ⌨️ **Chọn, nhấn, đọc** — `Alt+Shift+Z` hiện tooltip nhỏ cạnh vùng chọn rồi lớn dần thành bản dịch. Khi chưa chọn gì, một bong bóng nhỏ **Chưa chọn văn bản · Gõ để dịch** mời bạn mở bảng dịch
- 🔊 **Nghe** — `Alt+Shift+S` đọc văn bản đã chọn mà không mở cửa sổ
- 🧰 **Thanh công cụ khi chọn chữ** (đang thử nghiệm; macOS mặc định bật, Windows mặc định tắt) — chọn chữ bằng chuột, một thanh nhỏ có **Dịch** và **Nghe** hiện cạnh vùng chọn. Bật hoặc tắt ở **Cài đặt › Chung**
- 🖼️ **Dịch một vùng màn hình** (tuỳ chọn) — `Alt+Shift+X` làm tối màn hình; kéo quanh chữ trong ảnh, video hay ứng dụng không chọn được chữ, chữ đọc được mở trong bảng dịch ngay cạnh để bạn sửa trước khi dịch. Mặc định tắt, bật ở **Cài đặt › Chung › Dịch màn hình**; ảnh chỉ nằm trong bộ nhớ
  Thỉnh thoảng macOS sẽ nhắc rằng Verso có thể đọc màn hình. Verso chỉ đọc khi bạn dùng Dịch màn hình, và hình ảnh không rời khỏi máy.
- 🪟 **Bảng dịch** — bấm biểu tượng Dock, nhấn `Alt+Shift+T`, hoặc chọn trong menu trên thanh menu / khay để dịch văn bản bạn tự nhập; `Tab` đổi ngôn ngữ. Nút bánh răng trong bảng và popup mở Cài đặt
- 🧭 **Dễ tìm** — biểu tượng Dock trên macOS (tuỳ chọn), biểu tượng thanh menu hoặc khay mở menu khi bấm, và phần Thiết lập hướng dẫn từng bước đầu tiên cùng quyền trên macOS
- 🕘 **Lịch sử, mặc định tắt** — lưu các bản dịch chỉ trên máy này, tìm lại, gắn sao yêu thích; văn bản đã dịch được trả lời ngay, từ đơn hiện nghĩa và ví dụ, văn bản đến 5.000 ký tự được dịch theo từng đoạn. Bật Lịch sử trong **Cài đặt › Chung**
- 🔁 **Hai engine, tự chuyển khi lỗi** — Google Translate và Microsoft Translator (Bing); không cần tài khoản hay API key
- 🎯 **Phím chuẩn trong popup và bảng dịch** — `Esc` để đóng, `⌘C` (Windows `Ctrl+C`) chép bản dịch khi không bôi đen chữ nào, `⌘−` `⌘=` `⌘0` đổi cỡ chữ
- 🔄 **Tự cập nhật** — bản tải về được ký và xác minh, sau khi bạn đồng ý kiểm tra tự động

### 📋 Đầy đủ

- 🌐 **Tự nhận diện ngôn ngữ nguồn**, hàng chục ngôn ngữ đích
- 🗣️ **Giao diện tiếng Anh hoặc tiếng Việt**
- 🎨 **Chủ đề sáng/tối**, màu nhấn teal của Verso hoặc màu hệ thống
- ⚙️ **Ghi phím tắt** — đổi mọi phím trong **Cài đặt › Phím tắt**; bản cập nhật không đổi phím bạn đã lưu
- 📋 **Điền sẵn từ clipboard** — bật sẵn cho bản cài mới: mỗi lần mở bảng dịch, chữ mới trong clipboard được dán vào; tắt ở bước cuối của Setup hoặc **Cài đặt › Phím tắt**. Chữ mà trình quản lý mật khẩu đánh dấu riêng tư không bao giờ được dán
- 🐞 **Báo lỗi** từ khay hoặc Cài đặt, phần cuối log được điền sẵn vào form issue

### 🛡️ Quyền riêng tư

- 🚫 **Không telemetry** — không thu thập gì về bạn
- 🚫 **Không tài khoản** — không đăng nhập, không API key
- 🔎 **Rõ văn bản đi đâu** — chỉ engine bạn dùng nhận văn bản; xem [PRIVACY.md](PRIVACY.md)

---

## 📚 Tài liệu

Các tài liệu chi tiết hiện bằng tiếng Anh:

- [INSTALL.md](INSTALL.md) — cài trên macOS và Windows, checksum, quyền, cập nhật
- [TROUBLESHOOTING.md](TROUBLESHOOTING.md) — engine bị chặn, phím tắt, log, cập nhật, báo lỗi
- [PRIVACY.md](PRIVACY.md) — engine nào nhận văn bản của bạn
- [TERMS.md](TERMS.md) — điều khoản cho bản binary
- [CHANGELOG.md](CHANGELOG.md) — thay đổi từng bản
- [THIRD_PARTY.md](THIRD_PARTY.md) — thông báo bên thứ ba
- [SECURITY.md](SECURITY.md) — báo lỗi bảo mật riêng tư

---

## 💬 Báo lỗi, góp ý tính năng

- 🐞 [Báo lỗi](https://github.com/lbngoc/verso-translate/issues/new?template=bug_report.yml) (Verso › Giới thiệu › Báo lỗi… điền sẵn biểu mẫu)
- 💡 [Gợi ý ý tưởng hoặc tính năng mới](https://github.com/lbngoc/verso-translate/issues/new?template=feature_request.yml)

Viết bằng tiếng Việt hay tiếng Anh đều được. Cần có tài khoản GitHub (miễn phí).

---

## 📄 Giấy phép

Kho này chứa tài liệu công khai và bản tải về. Điều khoản áp dụng cho bản binary nằm ở [TERMS.md](TERMS.md).

Copyright © 2026 Ngoc Luong.

