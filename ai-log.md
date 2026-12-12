# lập bảng số lịch đúng của ba phòng trong ngày 14/12 và 15/12 từ npm run show:bookings
| Room ID | Ngày 14/12/2026 (2026-12-14) | Ngày 15/12/2026 (2026-12-15) |
|---|---|---|
|Phòng 1 (room_id: 1) |	1 (Họp nhóm tuần) |	0
|Phòng 2 (room_id: 2) |	1 (Phỏng vấn) |	0
|Phòng 3 (room_id: 3) |	0 | 1 (Demo cho khách)

# Nhật ký giao việc

## 1. Lời giao đã dùng

| Lần | Lời giao (chép nguyên văn) | Agent trả về gì | Bạn kiểm thế nào |
|---|---|---|---|
| 1 | Mục tiêu: Bổ sung tính năng chọn ngày và hiển thị số lượng lịch đặt chưa bị hủy theo từng phòng trên màn hình danh sách "Phòng họp" của dự án starter-booking-app. 1. Phạm vi công việc & Quy tắc nghiệp vụ: Bộ chọn ngày (Date Picker): Thêm một ô chọn ngày trên giao diện màn "Phòng họp", giá trị mặc định là 14/12/2026 (2026-12-14). Hiển thị số lượng: Trên mỗi thẻ phòng (room card), hiển thị nhãn số lịch đã đặt của ngày đang chọn (ví dụ: "1 lịch hôm nay" hoặc "0 lịch" tùy theo cách đặt nhãn chung, đảm bảo hiện cả khi bằng 0). Logic tính toán: Chỉ đếm các bản ghi booking thuộc room_id đó, khớp với date đang chọn và có trường cancelled_at là null (chưa hủy). Nguồn dữ liệu: Lấy dữ liệu thật từ API/database hiện có của hệ thống (tương ứng với dữ liệu trong bảng bookings của starter-booking-app). Không dùng dữ liệu giả (mock/hardcode). 2. Phần KHÔNG được đụng tới: Không thêm hình ảnh, icon trang trí mới, thanh tìm kiếm, bộ lọc trạng thái (trống/bận) hay bất kỳ tính năng phụ nào khác ngoài ô chọn ngày và nhãn đếm số lịch. Không thay đổi cấu trúc layout tổng thể, màu sắc thương hiệu hoặc các chức năng đặt/hủy lịch đang hoạt động ở các màn khác. Không tự ý sửa đổi schema database hoặc xóa/sửa dữ liệu mẫu hiện có. 3. Quy trình thực hiện (Bắt buộc): Chưa sửa code ngay. Trước tiên, hãy kiểm tra cấu trúc thư mục hiện tại (frontend và backend/API) và trình bày ngắn gọn kế hoạch triển khai của bạn: Sẽ dùng API nào (hoặc cần bổ sung endpoint/query nào) để lấy số liệu? Sẽ sửa những file nào? Cách xử lý định dạng ngày (YYYY-MM-DD vs DD/MM/YYYY) để tránh lệch múi giờ. Chờ tôi xác nhận phương án rồi mới tiến hành viết code. | index.js, Rooms.jsx, styles.css | So kết quả với bảng; hủy một lịch và đặt thêm một lịch để kiểm lại. |