# F2.1 · Test Case năm học

[Quy tắc](business-rules.md). Vai trò mặc định là Admin. Ca logic chạy độc lập, ca API dùng MySQL tạm và ca giao diện dùng API mô phỏng. Ngày theo giờ Việt Nam. Xem [kết quả và môi trường](test-results.md).

[Tổng quan](README.md) · [Ma trận](../../testing/test-matrix.md)

## Tra cứu và thống kê

| ID | Quy tắc | Tên | Tiền đề | Đầu vào | Các bước | Mong đợi | Ưu tiên | Trạng thái |
|---|---|---|---|---|---|---|---|---|
| SY-TC-001 | SY-BR-002 | Thống kê | Có năm học 2025–2030 | Tháng 12/2026 | Mở trang, lọc hai trạng thái tương lai, thử đổi năm đầu thành 2031 | Năm thẻ đúng, 2027–2028 sắp diễn ra, hai năm sau và bản xem trước chưa diễn ra | P1 | PASS |
| SY-TC-002 | SY-BR-002 | Tìm và lọc | Hai năm đang diễn ra | Một mã hiện hành | Nhập một phần mã, chọn đang diễn ra và hiện hành | Chỉ còn năm phù hợp | P1 | PASS |
| SY-TC-003 | SY-BR-002 | Phân trang | Có 11 năm | Trang 2 | Chuyển trang rồi lọc | STT 11, lọc về trang 1 | P1 | PASS |
| SY-TC-004 | SY-BR-002 | Danh sách rỗng | Chưa có năm | Danh sách trống | Mở trang | Thông báo chưa có năm, vẫn thêm được | P1 | PASS |
| SY-TC-005 | SY-BR-016 | Lỗi tải | API lỗi lần đầu | HTTP 500 rồi 200 | Mở trang và tải lại | Báo lỗi rồi hiển thị bảng | P0 | PASS |

## Tạo năm và giới hạn đầu vào

| ID | Quy tắc | Tên | Tiền đề | Đầu vào | Các bước | Mong đợi | Ưu tiên | Trạng thái |
|---|---|---|---|---|---|---|---|---|
| SY-TC-006 | SY-BR-004 | Gợi ý | Form thêm | 2030 | Nhập năm đầu | 2030-2031, 01/09/2030 đến 31/05/2031 | P1 | PASS |
| SY-TC-007 | SY-BR-006 | Thêm mặc định | Chưa có mã | 2030-2031 | POST không truyền tùy chọn kỳ | 201, hai kỳ liên tiếp phủ đủ năm | P0 | PASS |
| SY-TC-008 | SY-BR-006 | Bỏ tạo kỳ | Chưa có mã | createSemesters=false | Thêm năm | Không có kỳ | P0 | PASS |
| SY-TC-009 | SY-BR-003 | Trùng mã | Đã có năm | Cùng mã | POST lại | 409, không tăng số năm | P0 | PASS |
| SY-TC-010 | SY-BR-003 | Mã sai | Admin | 2026-2028, 2026-2026, abc | Gửi từng mã | 400 | P0 | PASS |
| SY-TC-011 | SY-BR-004 | Ngày sai năm | Admin | 2026-2027, bắt đầu 2025 hoặc kết thúc 2028 | Gửi từng bộ | 400 | P0 | PASS |
| SY-TC-012 | SY-BR-004 | Ngày không tồn tại | Admin | 29/02/2026 | Gửi ngày bắt đầu | 400 | P0 | PASS |
| SY-TC-013 | SY-BR-003 | Biên ghi chú | Mã mới | 500 và 501 ký tự | Thử lần lượt | Chấp nhận 500, từ chối 501 | P0 | PASS |

## Giá trị biên và lịch giao nhau

| ID | Quy tắc | Tên | Tiền đề | Đầu vào | Các bước | Mong đợi | Ưu tiên | Trạng thái |
|---|---|---|---|---|---|---|---|---|
| SY-TC-014 | SY-BR-003 | Biên năm | Form thêm | 999,1000,9998,9999 | Nhập từng giá trị | Chỉ 1000 và 9998 sinh mã | P0 | PASS |
| SY-TC-015 | SY-BR-004 | Đảo ngày | Mã mới | 2027-01-01 đến 2026-12-31 | Gửi API | 400 | P0 | PASS |
| SY-TC-016 | SY-BR-005 | Giao ngày biên | Năm trước kết thúc 01/09 | Năm mới bắt đầu 01/09 | Gửi chưa xác nhận | 409, không lưu | P0 | PASS |
| SY-TC-017 | SY-BR-005 | Hủy giao nhau | Có năm giao | Năm liền kề | Bấm lưu rồi hủy cảnh báo | Giữ form, không gửi ghi | P0 | PASS |
| SY-TC-018 | SY-BR-005 | Chấp nhận giao nhau | Có năm giao | Đúng mã giao nhau | Xác nhận lưu | Tạo được cả hai năm | P0 | PASS |

## Cập nhật và xóa

| ID | Quy tắc | Tên | Tiền đề | Đầu vào | Các bước | Mong đợi | Ưu tiên | Trạng thái |
|---|---|---|---|---|---|---|---|---|
| SY-TC-019 | SY-BR-008 | Chỉnh ngày không phụ thuộc | Năm tương lai không lớp và kỳ | Ngày cuối mới hợp lệ | PUT | Ngày mới được lưu | P0 | PASS |
| SY-TC-020 | SY-BR-017 | Thu hẹp mất ngày đầu học kỳ | Năm có hai kỳ | Lùi khai giảng một ngày | PUT | 409 nêu học kỳ, giữ nguyên hai kỳ | P0 | PASS |
| SY-TC-021 | SY-BR-017 | Loại ngày xếp lớp | Năm có học sinh đã xếp lớp | Ngày đầu sau mốc xếp lớp | PUT | 409 nêu xếp lớp | P0 | PASS |
| SY-TC-022 | SY-BR-008 | Sửa ghi chú | Năm có kỳ | Ghi chú mới | Sửa và tải lại | Ghi chú mới, kỳ giữ nguyên | P0 | PASS |
| SY-TC-023 | SY-BR-009 | Xóa kèm kỳ | Năm tương lai không lớp | Hai kỳ | DELETE | Năm và kỳ cùng biến mất | P0 | PASS |
| SY-TC-024 | SY-BR-009 | Chặn xóa hiện hành | Năm hiện hành | ID hiện hành | DELETE | 409, lý do hiện hành | P0 | PASS |
| SY-TC-025 | SY-BR-009 | Chặn xóa có lớp | Năm cũ có lớp | ID năm cũ | DELETE | 409, lý do có lớp, giữ dữ liệu | P0 | PASS |
| SY-TC-026 | SY-BR-009 | Không tìm thấy | Không có ID | 999999 | DELETE | 404 | P0 | PASS |

## Trạng thái và lựa chọn năm

| ID | Quy tắc | Tên | Tiền đề | Đầu vào | Các bước | Mong đợi | Ưu tiên | Trạng thái |
|---|---|---|---|---|---|---|---|---|
| SY-TC-027 | SY-BR-010 | Hai biên ngày | Một năm | Ngày đầu và cuối | Tính ứng viên từng ngày | Đều đang diễn ra | P0 | PASS |
| SY-TC-028 | SY-BR-010 | Nửa đêm Việt Nam | Đổi ngày | 16:59 và 17:00 UTC | Quy đổi giờ | Hai ngày lịch liên tiếp | P0 | PASS |
| SY-TC-029 | SY-BR-011 | Đổi thủ công | Hai năm đang diễn ra | ID năm còn lại | PUT hiện hành | Chỉ năm được chọn bật cờ | P0 | PASS |
| SY-TC-030 | SY-BR-011 | Từ chối tương lai | Năm chưa bắt đầu | ID tương lai | PUT hiện hành | 409 | P0 | PASS |
| SY-TC-031 | SY-BR-011 | Từ chối quá khứ | Năm đã kết thúc | ID quá khứ | PUT hiện hành | 409 | P0 | PASS |
| SY-TC-032 | SY-BR-012 | Giữ năm cũ | Hai năm hợp lệ | Năm cũ đã chọn | Đồng bộ | Giữ nguyên | P0 | PASS |
| SY-TC-033 | SY-BR-012 | Chọn gần nhất | Cờ cũ hết hạn | Hai ứng viên | Đồng bộ | Chọn ngày bắt đầu muộn hơn | P0 | PASS |
| SY-TC-034 | SY-BR-012 | Phân xử hòa | Dữ liệu giả lập | Cùng ngày, ID 2 và 3 | Đảo thứ tự rồi tính | Cùng chọn ID 3 | P0 | PASS |
| SY-TC-035 | SY-BR-012 | Khoảng nghỉ | Năm cũ hết hạn | Không ứng viên | Đồng bộ | Không có năm hiện hành | P0 | PASS |

## Đăng nhập, học kỳ và quyền

| ID | Quy tắc | Tên | Tiền đề | Đầu vào | Các bước | Mong đợi | Ưu tiên | Trạng thái |
|---|---|---|---|---|---|---|---|---|
| SY-TC-036 | SY-BR-012 | Đăng nhập | Cờ đã lỗi thời | Admin hợp lệ | Đăng nhập và đọc MySQL | Cờ chuyển đúng năm | P0 | PASS |
| SY-TC-037 | SY-BR-007 | Sửa học kỳ | Có hai kỳ | Rút ngắn kỳ I | PUT kỳ | Lưu mốc mới, giữ kỳ II | P0 | PASS |
| SY-TC-038 | SY-BR-007 | Kỳ vượt năm | Có hai kỳ | Trước năm một ngày | PUT kỳ I | 400 | P0 | PASS |
| SY-TC-039 | SY-BR-007 | Kỳ chồng lấn | Có hai kỳ | Cuối kỳ I bằng đầu kỳ II | PUT kỳ I | 409 | P0 | PASS |
| SY-TC-040 | SY-BR-001 | Chưa đăng nhập | Không cookie | GET năm | Gọi API | 401 | P0 | PASS |
| SY-TC-041 | SY-BR-001 | GVCN | Phiên GVCN | Đọc, thêm, sửa, xóa, đặt hiện hành | Gọi từng API | Đều 403 | P0 | PASS |

## Nhật ký, sao chép và lịch sử

| ID | Quy tắc | Tên | Tiền đề | Đầu vào | Các bước | Mong đợi | Ưu tiên | Trạng thái |
|---|---|---|---|---|---|---|---|---|
| SY-TC-042 | SY-BR-013 | Nhật ký CRUD | Admin | Năm mới | Thêm, sửa, xóa rồi đọc log | Đúng ba hành động và đối tượng | P0 | PASS |
| SY-TC-043 | SY-BR-013 | Không ghi lặp | Đã đặt thủ công | Cùng ID | Đặt lại rồi tải hai lần | Một log thủ công | P0 | PASS |
| SY-TC-044 | SY-BR-013 | Phân biệt tự động | Đăng nhập gây đổi cờ | Phiên mới | Đọc log | AUTO_SET_CURRENT_YEAR đúng người kích hoạt | P0 | PASS |
| SY-TC-045 | SY-BR-014 | Sao chép lớp | Năm trước có lớp | Chọn sao chép | Thêm năm rồi đọc lớp | Cùng mã tên khối, ID khác, không học sinh, GVCN hoặc buổi | P0 | PASS |
| SY-TC-046 | SY-BR-014 | Thiếu nguồn | Không có năm trước | copyClasses=true | Thêm | 409, không tạo năm | P0 | PASS |
| SY-TC-047 | SY-BR-015 | Lịch sử | Lớp có học sinh, chủ nhiệm và buổi chốt | Năm khác hợp lệ | Chuyển rồi đối chiếu liên kết | Giữ học sinh, xếp lớp, chủ nhiệm, điểm danh | P0 | PASS |

## Hồi quy và giao dịch đồng thời

| ID | Quy tắc | Tên | Tiền đề | Đầu vào | Các bước | Mong đợi | Ưu tiên | Trạng thái |
|---|---|---|---|---|---|---|---|---|
| SY-TC-048 | SY-BR-015 | Dashboard | Có hai năm | Chuyển năm | Đọc overview | Đúng năm được chọn | P0 | PASS |
| SY-TC-049 | SY-BR-015 | Báo cáo cũ | Năm cũ có buổi chốt | ID và ngày cũ | Xem và xuất Excel | Giữ kết quả, tải được tệp | P0 | PASS |
| SY-TC-050 | SY-BR-015 | Nhập Excel | Có hai năm | Tệp học sinh mới | Nhập rồi đối chiếu xếp lớp | Không tự chuyển dữ liệu sang năm mới | P0 | PASS |
| SY-TC-051 | SY-BR-016 | Tạo đồng thời | Hai yêu cầu | Cùng mã | POST song song | Một 201, một 409 | P0 | PASS |
| SY-TC-052 | SY-BR-016 | Lỗi nhật ký | Database thử | Gây lỗi ghi log | Tạo năm kèm kỳ | Rollback cả năm và kỳ | P0 | PASS |
| SY-TC-053 | SY-BR-016 | Đặt đồng thời | Hai năm hợp lệ | Hai ID | PUT song song | Chỉ một cờ hiện hành | P0 | PASS |

## Giao diện, lỗi và thời điểm chuyển ngày

| ID | Quy tắc | Tên | Tiền đề | Đầu vào | Các bước | Mong đợi | Ưu tiên | Trạng thái |
|---|---|---|---|---|---|---|---|---|
| SY-TC-054 | SY-BR-011 | Giao diện đặt năm | Hai năm hợp lệ | Năm thứ hai | Xác nhận đặt | Nhãn chuyển, nút biến mất | P0 | PASS |
| SY-TC-055 | SY-BR-009 | Hủy xóa | Năm không lớp | Nút Hủy | Mở xác nhận và hủy | Không gọi DELETE | P1 | PASS |
| SY-TC-056 | SY-BR-008 | Khóa riêng năm bắt đầu | Năm đang diễn ra có lớp | Sửa | Mở form | Khóa năm đầu, có lý do, hai ngày vẫn nhập được | P0 | PASS |
| SY-TC-057 | SY-BR-002 | Màn hình nhỏ | Điện thoại | 375px | Xem bảng và mở form | Cuộn được, thao tác không bị che | P2 | PASS |
| SY-TC-058 | SY-BR-012 | Qua nửa đêm | Trang mở sẵn | Đổi ngày Việt Nam | Đưa tab về trước | Cập nhật thẻ và cờ | P0 | PASS |
| SY-TC-059 | SY-BR-015 | Không có năm hiện hành | Chỉ có dữ liệu cũ | Dashboard và lớp | Mở hai trang | Dashboard trống an toàn, vẫn xem được lớp cũ | P0 | PASS |
| SY-TC-060 | SY-BR-016 | Lỗi lưu | Form hợp lệ | API 500 | Lưu | Giữ bản nháp, có thể thử lại | P0 | PASS |

## Xác nhận và ràng buộc bổ sung

| ID | Quy tắc | Tên | Tiền đề | Đầu vào | Các bước | Mong đợi | Ưu tiên | Trạng thái |
|---|---|---|---|---|---|---|---|---|
| SY-TC-061 | SY-BR-009 | Xác nhận xóa trên web | Năm trống | Một năm tương lai | Bấm xóa và xác nhận | Gửi DELETE, danh sách trống | P0 | PASS |
| SY-TC-062 | SY-BR-014 | Chọn sao chép | Năm trước có lớp | Năm sau | Kiểm tra mặc định rồi bật và lưu | POST copyClasses=true | P0 | PASS |
| SY-TC-063 | SY-BR-005 | Bỏ qua chính mình | Năm không giao năm khác | Tên ghi chú mới | Sửa và lưu | Không yêu cầu xác nhận chồng lấn | P0 | PASS |
| SY-TC-064 | SY-BR-004 | Năm nhuận và kỳ ngắn | Dịch vụ năm | 29/02/2028 hoặc 31/12/2028 đến 01/01/2029 | Tính hai kỳ | Phủ năm và nối tiếp nhau | P0 | PASS |
| SY-TC-065 | SY-BR-013 | Lưu không đổi | Năm đã có | Cùng giá trị | PUT lại | Không thêm nhật ký | P0 | PASS |
| SY-TC-066 | SY-BR-014 | Nguồn không có lớp | Năm trước trống | Bật sao chép | POST | 409 và không lưu năm hoặc kỳ | P0 | PASS |
| SY-TC-067 | SY-BR-015 | Điểm danh năm trước | Đã chuyển hiện hành | Lớp cũ, buổi đã chốt | Xem phạm vi điểm danh | Giữ buổi chốt và danh sách học sinh | P0 | PASS |
| SY-TC-068 | SY-BR-012 | Đồng bộ khi tải | Qua kỳ nghỉ | Ngày trở lại trong năm | GET năm học hai lần | Chọn năm gần nhất và chỉ ghi một lần | P0 | PASS |

## F2.1.1 · Khóa trường và sửa lịch

| ID | Quy tắc | Tên | Tiền đề | Đầu vào | Các bước | Mong đợi | Ưu tiên | Trạng thái |
|---|---|---|---|---|---|---|---|---|
| SY-TC-069 | SY-BR-003 | Tên tự sinh bị khóa | Form thêm và sửa năm trống | Năm đầu 2031 | Kiểm tra disabled và đổi năm đầu khi sửa | Tên không gõ được, tự thành 2031-2032 | P0 | PASS |
| SY-TC-070 | SY-BR-018 | Điều kiện bật Lưu | Năm trống sắp diễn ra | Khoảng trắng, mã trùng, sai ngày, thay đổi hợp lệ, hoàn nguyên | Thử lần lượt trên form | Chỉ bật Lưu khi khác dữ liệu ban đầu và hợp lệ | P0 | PASS |
| SY-TC-071 | SY-BR-008 | Đổi mã năm trống | Năm tương lai chưa có lớp và kỳ | Năm đầu và ngày tương ứng mới | PUT | Mã tự sinh mới được lưu trên cùng ID | P0 | PASS |
| SY-TC-072 | SY-BR-008 | Cấm đổi mã đang diễn ra | Năm hiện tại không phụ thuộc | Mã khác và ngày tương ứng | PUT | 409 nêu trạng thái đang diễn ra | P0 | PASS |
| SY-TC-073 | SY-BR-017 | Mở rộng khi có học kỳ | Hai kỳ đã tạo | Đầu sớm hơn, cuối muộn hơn | PUT và đọc lại hai kỳ | 200, giữ nguyên kỳ và ID | P0 | PASS |
| SY-TC-074 | SY-BR-008 | Năm đã kết thúc | Năm cũ | Ngày cuối mới rồi ghi chú mới | PUT riêng từng thay đổi | 409 khi sửa ngày, 200 khi sửa ghi chú | P0 | PASS |
| SY-TC-075 | SY-BR-017 | Lớp chưa có lịch | Năm sắp tới có lớp trống | Ngày đầu sớm hơn | PUT | 200, lưu ngày mới | P0 | PASS |

## F2.1.1 · Phụ thuộc và đồng bộ

| ID | Quy tắc | Tên | Tiền đề | Đầu vào | Các bước | Mong đợi | Ưu tiên | Trạng thái |
|---|---|---|---|---|---|---|---|---|
| SY-TC-076 | SY-BR-017 | Biên phân công | GVCN đến trước 01/06 | Cắt ngày đầu hoặc kết thúc 30/05 rồi giữ 31/05 | PUT từng khoảng | 409 nếu cắt phân công, chấp nhận 31/05 | P0 | PASS |
| SY-TC-077 | SY-BR-017 | Buổi đã lên lịch | Có buổi PLANNED đầu năm | Dời ngày đầu sau buổi | PUT | 409 nêu điểm danh | P0 | PASS |
| SY-TC-078 | SY-BR-017 | Trùng xếp lớp năm sau | Xếp lớp mở và năm kế tiếp đã xếp cùng học sinh | Cuối năm bằng ngày xếp lớp mới, xác nhận giao năm | PUT | 409 nêu xếp lớp khác | P0 | PASS |
| SY-TC-079 | SY-BR-012 | Sửa thành đang diễn ra | Chưa có năm hiện hành, hôm nay 01/07 | Đổi 01/09 thành 01/06 | PUT rồi đọc cờ | Năm vừa sửa trở thành hiện hành | P0 | PASS |
| SY-TC-080 | SY-BR-013 | Nhật ký chỉnh lịch | Đổi ngày khiến năm hiện hành thay đổi | Ngày mới và ghi chú | Đọc JSON của UPDATE_YEAR | Đúng ngày và cờ trước sau, ghi chú mới | P0 | PASS |

## F2.1.1 · Biên ngày và kiểm tra trên web

| ID | Quy tắc | Tên | Tiền đề | Đầu vào | Các bước | Mong đợi | Ưu tiên | Trạng thái |
|---|---|---|---|---|---|---|---|---|
| SY-TC-081 | SY-BR-008 | Form năm đã kết thúc | Năm cũ | Ghi chú mới | Mở form, thử các trường rồi lưu | Khóa năm, tên và ngày, ghi chú vẫn lưu được | P0 | PASS |
| SY-TC-082 | SY-BR-018 | Thông báo biên học kỳ | Năm tới có kỳ | Cắt kỳ ở hai đầu rồi mở rộng | Thử từng giá trị và lưu | Nêu ngày giới hạn, khóa Lưu khi sai, cho lưu khi hợp lệ | P0 | PASS |
| SY-TC-083 | SY-BR-017 | Xếp lớp mở sát năm sau | Học sinh đã xếp lớp vào 01/09 năm sau | Kéo dài đến 31/08 | PUT | 200, hai lần xếp lớp không giao nhau | P0 | PASS |
| SY-TC-084 | SY-BR-008 | Cấm đổi năm có dữ liệu | Hai năm tương lai, một có kỳ, một có lớp | Mã chưa dùng kèm ngày hợp lệ | PUT từng năm | Đều 409 do dữ liệu phụ thuộc | P0 | PASS |
| SY-TC-085 | SY-BR-012 | Sửa thành sắp diễn ra | Năm hiện hành duy nhất, hôm nay 01/07 | Dời ngày đầu từ 01/06 đến 01/09 | PUT và đọc cờ | Không còn năm hiện hành | P0 | PASS |
| SY-TC-086 | SY-BR-017 | Ngày cuối xếp lớp loại trừ | Xếp lớp đến trước 01/09 | Rút ngắn đến tháng 5 rồi giữ 31/08 | PUT và kiểm tra XEP_LOP | 409 khi cắt lịch, 200 khi giữ đủ, không đổi mốc xếp lớp | P0 | PASS |
