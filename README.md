# SVFIT GYM — Redesigned Homepage UI/UX

Bản thiết kế và triển khai giao diện trang chủ cải tiến cho [svfitshop.com](https://svfitshop.com/), tham khảo các chuẩn mực thiết kế thương mại điện tử hiện đại từ **Gymshark**, **Myprotein**, **iHerb**, **Coolmate** và **Apple**.

## Các cải tiến chính đã triển khai

### 1. Sửa lỗi chuyển đổi & trải nghiệm từ bản gốc
- **Hero CTA & Mã giảm giá:** Sửa nút `MUA NGAY` dẫn thẳng tới khu vực sản phẩm (thay vì tải lại `/`), đồng nhất mã giảm giá `SVFIT` kèm phản hồi *"Đã sao chép!"* và toast thông báo.
- **Vị trí nhãn sản phẩm (Badge):** Chuyển nhãn `-11%`, `-33%`, `BÁN CHẠY` xuống góc dưới trái để **không đè lên logo V1 Nutrition** ở góc trên trái ảnh sản phẩm.
- **Cân đối lưới sản phẩm & xử lý hàng hết:** Tất cả các mục trên trang chủ đều hiển thị đủ hàng 4 cột sản phẩm còn hàng; sản phẩm `HẾT HÀNG` ở mục Sữa Tăng Cân được ẩn mặc định kèm công tắc bật/tắt tùy chọn.
- **Ảnh bài viết Blog:** Khắc phục tình trạng 2 bài viết mới bị vỡ/trống ảnh thumbnail.
- **Responsive mượt mà:** Khắc phục lỗi menu rớt 2 dòng và thanh cuộn ngang mặc định ở màn hình `955px–1024px`, đồng thời thêm viền mảnh cho cờ Nhật Bản trên header trắng.

### 2. Nâng cấp UI/UX chuẩn TMĐT hiện đại
- **Hero Studio tương phản cao** (Gymshark / Nike) kết hợp thông số nổi bật (`99% Giảm Lactose`, `Made in Japan`) và đánh giá cộng đồng.
- **Thanh cam kết (Trust Bar)** ngay dưới Hero.
- **Khối "Chọn theo mục tiêu tập luyện"** (Myprotein / Bulk): *Tăng cơ nạc · Tăng cân nhanh · Combo tiết kiệm · Phục hồi & Phụ kiện*.
- **Thẻ sản phẩm thông minh** (Myprotein / iHerb): Hiển thị đánh giá sao, số lần dùng (servings), chọn nhanh hương vị (Dưa lưới, Trà sữa, Sữa chua, Socola), nút yêu thích và thêm nhanh vào giỏ.
- **Giỏ hàng trượt (Slide-over Cart Drawer)** hoạt động hoàn chỉnh: tăng/giảm số lượng, áp dụng mã `SVFIT` (-10%), tính tổng tự động.
- **Chuyển đổi Store Nhật Bản (¥) / Việt Nam (₫)** động, lưu lựa chọn bằng `localStorage`.
- **Mục Đánh giá khách hàng (Social Proof)** và **3 khối giá trị V1 Nutrition** viết bằng HTML/CSS chuẩn SEO thay cho ảnh nhồi nhiều chữ.

## Cấu trúc dự án
- `index.html` — Cấu trúc HTML ngữ nghĩa trang chủ cải tiến
- `styles.css` — Hệ thống thiết kế CSS hiện đại, responsive từ Desktop (`1440px`), Tablet (`980px`) tới Mobile (`390px`)
- `app.js` — Dữ liệu sản phẩm thật từ `svfitshop.com` và toàn bộ tương tác (giỏ hàng, tìm kiếm trực tiếp, bộ chọn Store, hương vị, mã giảm giá)

## Chạy xem trước cục bộ
Mở trực tiếp `index.html` trên trình duyệt hoặc chạy server tĩnh:

```bash
npx serve .
```
