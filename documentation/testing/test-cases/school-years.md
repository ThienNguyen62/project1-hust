# F2.1 · Test Case năm học

[Quy tắc](../../design/school-years.md). Mặc định dùng Admin trên MySQL thử cô lập, trừ ca ghi rõ vai trò khác. Ngày theo giờ Việt Nam. Xem [kết quả và môi trường](../test-results/school-years.md).

| ID | Quy tắc | Tên | Tiền đề | Đầu vào | Các bước | Mong đợi | Ưu tiên | Trạng thái |
|---|---|---|---|---|---|---|---|---|
| SY-TC-001 | SY-BR-002 | Thống kê | Có ba năm | Một năm mỗi trạng thái | Mở trang | Bốn thẻ đúng tổng và mã đang diễn ra | P1 | NOT RUN |
| SY-TC-002 | SY-BR-002 | Tìm và lọc | Hai năm đang diễn ra | Một mã hiện hành | Nhập một phần mã, chọn đang diễn ra và hiện hành | Chỉ còn năm phù hợp | P1 | NOT RUN |
| SY-TC-003 | SY-BR-002 | Phân trang | Có 11 năm | Trang 2 | Chuyển trang rồi lọc | STT 11, lọc về trang 1 | P1 | NOT RUN |
| SY-TC-004 | SY-BR-002 | Danh sách rỗng | Chưa có năm | Danh sách trống | Mở trang | Thông báo chưa có năm, vẫn thêm được | P1 | NOT RUN |
| SY-TC-005 | SY-BR-016 | Lỗi tải | API lỗi lần đầu | HTTP 500 rồi 200 | Mở trang và tải lại | Báo lỗi rồi hiển thị bảng | P0 | NOT RUN |
| SY-TC-006 | SY-BR-004 | Gợi ý | Form thêm | 2030 | Nhập năm đầu | 2030-2031, 01/09/2030 đến 31/05/2031 | P1 | NOT RUN |
| SY-TC-007 | SY-BR-006 | Thêm mặc định | Chưa có mã | 2030-2031 | POST không truyền tùy chọn kỳ | 201, hai kỳ liên tiếp phủ đủ năm | P0 | NOT RUN |
| SY-TC-008 | SY-BR-006 | Bỏ tạo kỳ | Chưa có mã | createSemesters=false | Thêm năm | Không có kỳ | P0 | NOT RUN |
| SY-TC-009 | SY-BR-003 | Trùng mã | Đã có năm | Cùng mã | POST lại | 409, không tăng số năm | P0 | NOT RUN |
| SY-TC-010 | SY-BR-003 | Mã sai | Admin | 2026-2028, 2026-2026, abc | Gửi từng mã | 400 | P0 | NOT RUN |
| SY-TC-011 | SY-BR-004 | Ngày sai năm | Admin | 2026-2027, bắt đầu 2025 hoặc kết thúc 2028 | Gửi từng bộ | 400 | P0 | NOT RUN |
| SY-TC-012 | SY-BR-004 | Ngày không tồn tại | Admin | 29/02/2026 | Gửi ngày bắt đầu | 400 | P0 | NOT RUN |
| SY-TC-013 | SY-BR-003 | Biên ghi chú | Mã mới | 500 và 501 ký tự | Thử lần lượt | Chấp nhận 500, từ chối 501 | P0 | NOT RUN |
| SY-TC-014 | SY-BR-003 | Biên năm | Form thêm | 999,1000,9998,9999 | Nhập từng giá trị | Chỉ 1000 và 9998 sinh mã | P0 | NOT RUN |
| SY-TC-015 | SY-BR-004 | Đảo ngày | Mã mới | 2027-01-01 đến 2026-12-31 | Gửi API | 400 | P0 | NOT RUN |
| SY-TC-016 | SY-BR-005 | Giao ngày biên | Năm trước kết thúc 01/09 | Năm mới bắt đầu 01/09 | Gửi chưa xác nhận | 409, không lưu | P0 | NOT RUN |
| SY-TC-017 | SY-BR-005 | Hủy giao nhau | Có năm giao | Năm liền kề | Bấm lưu rồi hủy cảnh báo | Giữ form, không gửi ghi | P0 | NOT RUN |
| SY-TC-018 | SY-BR-005 | Chấp nhận giao nhau | Có năm giao | Đúng mã giao nhau | Xác nhận lưu | Tạo được cả hai năm | P0 | NOT RUN |
| SY-TC-019 | SY-BR-008 | Sửa ngày tự do | Năm không lớp và kỳ | Ngày mới cùng năm | PUT | Ngày mới được lưu | P0 | NOT RUN |
| SY-TC-020 | SY-BR-008 | Khóa do kỳ | Năm có hai kỳ | Ngày mới | PUT | 409, giữ nguyên kỳ | P0 | NOT RUN |
| SY-TC-021 | SY-BR-008 | Khóa do lớp | Năm có lớp không kỳ | Ngày mới | PUT | 409 | P0 | NOT RUN |
| SY-TC-022 | SY-BR-008 | Sửa ghi chú | Năm có kỳ | Ghi chú mới | Sửa và tải lại | Ghi chú mới, kỳ giữ nguyên | P0 | NOT RUN |
| SY-TC-023 | SY-BR-009 | Xóa kèm kỳ | Năm tương lai không lớp | Hai kỳ | DELETE | Năm và kỳ cùng biến mất | P0 | NOT RUN |
| SY-TC-024 | SY-BR-009 | Chặn xóa hiện hành | Năm hiện hành | ID hiện hành | DELETE | 409, lý do hiện hành | P0 | NOT RUN |
| SY-TC-025 | SY-BR-009 | Chặn xóa có lớp | Năm cũ có lớp | ID năm cũ | DELETE | 409, lý do có lớp, giữ dữ liệu | P0 | NOT RUN |
| SY-TC-026 | SY-BR-009 | Không tìm thấy | Không có ID | 999999 | DELETE | 404 | P0 | NOT RUN |
| SY-TC-027 | SY-BR-010 | Hai biên ngày | Một năm | Ngày đầu và cuối | Tính ứng viên từng ngày | Đều đang diễn ra | P0 | NOT RUN |
| SY-TC-028 | SY-BR-010 | Nửa đêm Việt Nam | Đổi ngày | 16:59 và 17:00 UTC | Quy đổi giờ | Hai ngày lịch liên tiếp | P0 | NOT RUN |
| SY-TC-029 | SY-BR-011 | Đổi thủ công | Hai năm đang diễn ra | ID năm còn lại | PUT hiện hành | Chỉ năm được chọn bật cờ | P0 | NOT RUN |
| SY-TC-030 | SY-BR-011 | Từ chối tương lai | Năm chưa bắt đầu | ID tương lai | PUT hiện hành | 409 | P0 | NOT RUN |
| SY-TC-031 | SY-BR-011 | Từ chối quá khứ | Năm đã kết thúc | ID quá khứ | PUT hiện hành | 409 | P0 | NOT RUN |
| SY-TC-032 | SY-BR-012 | Giữ năm cũ | Hai năm hợp lệ | Năm cũ đã chọn | Đồng bộ | Giữ nguyên | P0 | NOT RUN |
| SY-TC-033 | SY-BR-012 | Chọn gần nhất | Cờ cũ hết hạn | Hai ứng viên | Đồng bộ | Chọn ngày bắt đầu muộn hơn | P0 | NOT RUN |
| SY-TC-034 | SY-BR-012 | Phân xử hòa | Dữ liệu giả lập | Cùng ngày, ID 2 và 3 | Đảo thứ tự rồi tính | Cùng chọn ID 3 | P0 | NOT RUN |
| SY-TC-035 | SY-BR-012 | Khoảng nghỉ | Năm cũ hết hạn | Không ứng viên | Đồng bộ | Không có năm hiện hành | P0 | NOT RUN |
| SY-TC-036 | SY-BR-012 | Đăng nhập | Cờ đã lỗi thời | Admin hợp lệ | Đăng nhập và đọc MySQL | Cờ chuyển đúng năm | P0 | NOT RUN |
| SY-TC-037 | SY-BR-007 | Sửa học kỳ | Có hai kỳ | Rút ngắn kỳ I | PUT kỳ | Lưu mốc mới, giữ kỳ II | P0 | NOT RUN |
| SY-TC-038 | SY-BR-007 | Kỳ vượt năm | Có hai kỳ | Trước năm một ngày | PUT kỳ I | 400 | P0 | NOT RUN |
| SY-TC-039 | SY-BR-007 | Kỳ chồng lấn | Có hai kỳ | Cuối kỳ I bằng đầu kỳ II | PUT kỳ I | 409 | P0 | NOT RUN |
| SY-TC-040 | SY-BR-001 | Chưa đăng nhập | Không cookie | GET năm | Gọi API | 401 | P0 | NOT RUN |
| SY-TC-041 | SY-BR-001 | GVCN | Phiên GVCN | Đọc, thêm, sửa, xóa, đặt hiện hành | Gọi từng API | Đều 403 | P0 | NOT RUN |
| SY-TC-042 | SY-BR-013 | Nhật ký CRUD | Admin | Năm mới | Thêm, sửa, xóa rồi đọc log | Đúng ba hành động và đối tượng | P0 | NOT RUN |
| SY-TC-043 | SY-BR-013 | Không ghi lặp | Đã đặt thủ công | Cùng ID | Đặt lại rồi tải hai lần | Một log thủ công | P0 | NOT RUN |
| SY-TC-044 | SY-BR-013 | Phân biệt tự động | Đăng nhập gây đổi cờ | Phiên mới | Đọc log | AUTO_SET_CURRENT_YEAR đúng người kích hoạt | P0 | NOT RUN |
| SY-TC-045 | SY-BR-014 | Sao chép lớp | Năm trước có lớp | Chọn sao chép | Thêm năm rồi đọc lớp | Cùng mã tên khối, ID khác, không học sinh, GVCN hoặc buổi | P0 | NOT RUN |
| SY-TC-046 | SY-BR-014 | Thiếu nguồn | Không có năm trước | copyClasses=true | Thêm | 409, không tạo năm | P0 | NOT RUN |
| SY-TC-047 | SY-BR-015 | Lịch sử | Lớp có học sinh, chủ nhiệm và buổi chốt | Năm khác hợp lệ | Chuyển rồi đối chiếu liên kết | Giữ học sinh, xếp lớp, chủ nhiệm, điểm danh | P0 | NOT RUN |
| SY-TC-048 | SY-BR-015 | Dashboard | Có hai năm | Chuyển năm | Đọc overview | Đúng năm được chọn | P0 | NOT RUN |
| SY-TC-049 | SY-BR-015 | Báo cáo cũ | Năm cũ có buổi chốt | ID và ngày cũ | Xem và xuất Excel | Giữ kết quả, tải được tệp | P0 | NOT RUN |
| SY-TC-050 | SY-BR-015 | Nhập Excel | Có hai năm | Tệp chỉ định năm cũ | Nhập rồi xem lớp | Không tự chuyển dữ liệu sang năm mới | P0 | NOT RUN |
| SY-TC-051 | SY-BR-016 | Tạo đồng thời | Hai yêu cầu | Cùng mã | POST song song | Một 201, một 409 | P0 | NOT RUN |
| SY-TC-052 | SY-BR-016 | Lỗi nhật ký | Database thử | Gây lỗi ghi log | Tạo năm kèm kỳ | Rollback cả năm và kỳ | P0 | NOT RUN |
| SY-TC-053 | SY-BR-016 | Đặt đồng thời | Hai năm hợp lệ | Hai ID | PUT song song | Chỉ một cờ hiện hành | P0 | NOT RUN |
| SY-TC-054 | SY-BR-011 | Giao diện đặt năm | Hai năm hợp lệ | Năm thứ hai | Xác nhận đặt | Nhãn chuyển, nút biến mất | P0 | NOT RUN |
| SY-TC-055 | SY-BR-009 | Hủy xóa | Năm không lớp | Nút Hủy | Mở xác nhận và hủy | Không gọi DELETE | P1 | NOT RUN |
| SY-TC-056 | SY-BR-008 | Form bị khóa | Năm có lớp | Sửa | Mở form | Năm và ngày bị khóa, có giải thích | P0 | NOT RUN |
| SY-TC-057 | SY-BR-002 | Màn hình nhỏ | Điện thoại | 375px | Xem bảng và mở form | Cuộn được, thao tác không bị che | P2 | NOT RUN |
| SY-TC-058 | SY-BR-012 | Qua nửa đêm | Trang mở sẵn | Đổi ngày Việt Nam | Đưa tab về trước | Cập nhật thẻ và cờ | P0 | NOT RUN |
| SY-TC-059 | SY-BR-015 | Không có năm hiện hành | Chỉ có dữ liệu cũ | Dashboard và lớp | Mở hai trang | Dashboard trống an toàn, vẫn xem được lớp cũ | P0 | NOT RUN |
| SY-TC-060 | SY-BR-016 | Lỗi lưu | Form hợp lệ | API 500 | Lưu | Giữ bản nháp, có thể thử lại | P0 | NOT RUN |
