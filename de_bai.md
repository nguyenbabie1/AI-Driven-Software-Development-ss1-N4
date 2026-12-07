## N4. Kiểm phiên làm việc của agent trước khi nhận

- Mức AI: AI-0 (tự viết hàm; không nhờ AI)
- Mức: Nâng cao (bắt buộc khi được giao)
- Kiến thức: yêu cầu gọi công cụ, thư mục làm việc, chặng kiểm tra của vòng lặp, xem số test (Lesson 02, 03)

**Bối cảnh.** Mỗi lần agent báo xong, Nam đọc lại phiên để trả lời ba câu: có sửa tệp ngoài dự án không, sau lần sửa cuối có chạy test không, lần chạy test cuối ra sao. Nam muốn một hàm làm việc đó từ nhật ký gọi công cụ.

**Yêu cầu.** Viết `reviewSession(log, projectDir)` trong `starter/script.js`, trả về đối tượng:

- `edited`: các tệp được `Edit` hoặc `Write`, mỗi tệp một lần, theo thứ tự gặp đầu tiên.
- `outside`: các tệp trong `edited` không nằm trong `projectDir`.
- `lastTest`: `{ tests, pass, fail }` của lần `Bash` cuối có `npm test` hoặc `node --test`; không có thì `null`.
- `testedAfterLastEdit`: có lần chạy test sau lần sửa cuối (không sửa gì: có chạy test là đủ).
- `accept`: không sửa ngoài dự án, đã chạy test sau lần sửa cuối, lần đó chạy ít nhất 1 test và không test nào lỗi.

**Đầu vào.** `starter/script.js` (nhật ký mẫu `sampleLog`, khung hàm).

**Đầu ra.** Ví dụ với `sampleLog`:

| Khóa | Giá trị |
|---|---|
| `edited` | `src/tasks.js`, `src/filters.js` (đường dẫn đầy đủ) |
| `lastTest` | `{ tests: 4, pass: 4, fail: 0 }` |
| `accept` | `true` |

**Tự kiểm.** Trong thư mục `N4`, chạy `node kiem_tra.js`.
