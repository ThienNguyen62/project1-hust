# Đặc tả Use Case hệ thống quản lý trường THPT

Mã số theo [danh sách phân rã cấp 2](test.md). Admin là quản trị viên, GVCN là giáo viên chủ nhiệm. Guest là người chưa đăng nhập. Ký hiệu **4a** chỉ nhánh phát sinh tại bước **4** của luồng chính.

## UC01.1 – Đăng nhập

<table>
<tr><th align="left" bgcolor="#DAF0F2">Mã Use Case</th><td>UC01.1</td><th align="left" bgcolor="#DAF0F2">Tên Use Case</th><td>Đăng nhập</td></tr>
<tr><th align="left" bgcolor="#DAF0F2">Tác nhân chính</th><td colspan="3">Guest (người có tài khoản Admin hoặc GVCN)</td></tr>
<tr><th align="left" bgcolor="#DAF0F2">Tác nhân phụ</th><td colspan="3">—</td></tr>
<tr><th align="left" bgcolor="#DAF0F2">Mô tả</th><td colspan="3">Xác thực người dùng và mở phiên làm việc theo vai trò của tài khoản.</td></tr>
<tr><th align="left" bgcolor="#DAF0F2">Tiền điều kiện</th><td colspan="3">Người dùng đã được cấp tài khoản và có thể truy cập trang đăng nhập.</td></tr>
<tr><th colspan="4" align="left" bgcolor="#DAF0F2">Luồng sự kiện chính (thành công)</th></tr>
<tr bgcolor="#FCE2AF"><th>STT</th><th>Thực hiện bởi</th><th colspan="2" align="left">Hành động</th></tr>
<tr><td>1</td><td>Guest</td><td colspan="2">Mở trang đăng nhập.</td></tr>
<tr><td>2</td><td>Hệ thống</td><td colspan="2">Hiển thị biểu mẫu gồm tên đăng nhập và mật khẩu.</td></tr>
<tr><td>3</td><td>Guest</td><td colspan="2">Nhập thông tin tài khoản và chọn <b>Đăng nhập</b>.</td></tr>
<tr><td>4</td><td>Hệ thống</td><td colspan="2">Kiểm tra dữ liệu đầu vào và giới hạn số lượt gửi từ địa chỉ IP hiện tại.</td></tr>
<tr><td>5</td><td>Hệ thống</td><td colspan="2">Tra cứu tài khoản, đối chiếu mật khẩu với mã băm đã lưu và kiểm tra tài khoản đang hoạt động.</td></tr>
<tr><td>6</td><td>Hệ thống</td><td colspan="2">Tạo phiên có thời hạn 8 giờ, gửi cookie phiên HttpOnly đến trình duyệt và trả về thông tin tài khoản.</td></tr>
<tr><td>7</td><td>Hệ thống</td><td colspan="2">Mở trang tổng quan, kiểm tra phiên và hiển thị các chức năng phù hợp với vai trò và quyền hiện tại.</td></tr>
<tr><th colspan="4" align="left" bgcolor="#DAF0F2">Luồng sự kiện thay thế và ngoại lệ</th></tr>
<tr bgcolor="#FCE2AF"><th>STT</th><th>Thực hiện bởi</th><th colspan="2" align="left">Hành động</th></tr>
<tr><td>4a</td><td>Hệ thống</td><td colspan="2">Thiếu hoặc sai định dạng thông tin bắt buộc. Hệ thống từ chối yêu cầu. Người dùng bổ sung thông tin ở bước 3.</td></tr>
<tr><td>4b</td><td>Hệ thống</td><td colspan="2">Vượt 10 lượt gửi hợp lệ từ cùng một IP trong 15 phút. Hệ thống tạm từ chối yêu cầu. Người dùng thử lại sau khi hết giới hạn.</td></tr>
<tr><td>5a</td><td>Hệ thống</td><td colspan="2">Tên đăng nhập hoặc mật khẩu sai, hoặc tài khoản bị khóa. Hệ thống báo lỗi xác thực chung và không tạo phiên. Người dùng có thể nhập lại ở bước 3.</td></tr>
<tr><th align="left" bgcolor="#DAF0F2">Hậu điều kiện</th><td colspan="3">Thành công, người dùng có phiên hợp lệ và truy cập trang tổng quan. Nếu xác thực thất bại, hệ thống không cấp phiên mới.</td></tr>
</table>

Đối chiếu [Xác thực và phiên đăng nhập](documentation/features/F1-accounts.md).

## UC02.6 – Quản lý quyền theo vai trò

<table>
<tr><th align="left" bgcolor="#DAF0F2">Mã Use Case</th><td>UC02.6</td><th align="left" bgcolor="#DAF0F2">Tên Use Case</th><td>Quản lý quyền theo vai trò</td></tr>
<tr><th align="left" bgcolor="#DAF0F2">Tác nhân chính</th><td colspan="3">Admin</td></tr>
<tr><th align="left" bgcolor="#DAF0F2">Tác nhân phụ</th><td colspan="3">—</td></tr>
<tr><th align="left" bgcolor="#DAF0F2">Mô tả</th><td colspan="3">Xem quyền của hai vai trò và cập nhật bộ quyền dùng chung cho GVCN. Việc gán vai trò cho từng tài khoản thuộc UC02.7.</td></tr>
<tr><th align="left" bgcolor="#DAF0F2">Tiền điều kiện</th><td colspan="3">Admin đã đăng nhập và có quyền quản trị.</td></tr>
<tr><th colspan="4" align="left" bgcolor="#DAF0F2">Luồng sự kiện chính (thành công)</th></tr>
<tr bgcolor="#FCE2AF"><th>STT</th><th>Thực hiện bởi</th><th colspan="2" align="left">Hành động</th></tr>
<tr><td>1</td><td>Admin</td><td colspan="2">Mở <b>Quản trị hệ thống → Phân quyền người dùng → Danh sách vai trò</b>.</td></tr>
<tr><td>2</td><td>Hệ thống</td><td colspan="2">Hiển thị hai vai trò Admin và GVCN cùng bộ quyền hiện hành.</td></tr>
<tr><td>3</td><td>Admin</td><td colspan="2">Chọn vai trò GVCN và kiểm tra các quyền đang bật.</td></tr>
<tr><td>4</td><td>Hệ thống</td><td colspan="2">Hiển thị năm quyền gồm xem học sinh, xem điểm danh, ghi hoặc sửa điểm danh, chốt buổi và xem lịch sử điểm danh.</td></tr>
<tr><td>5</td><td>Admin</td><td colspan="2">Điều chỉnh các quyền. Để cấp quyền ghi, chốt hoặc xem lịch sử, Admin bật quyền xem điểm danh trước.</td></tr>
<tr><td>6</td><td>Admin</td><td colspan="2">Chọn <b>Lưu quyền</b> sau khi thay đổi.</td></tr>
<tr><td>7</td><td>Hệ thống</td><td colspan="2">Kiểm tra quyền quản trị, tính hợp lệ của bộ quyền mới và đối chiếu bộ quyền ban đầu với dữ liệu hiện có.</td></tr>
<tr><td>8</td><td>Hệ thống</td><td colspan="2">Lưu bộ quyền GVCN và nhật ký thay đổi trong cùng giao dịch. Hiển thị thông báo cập nhật thành công.</td></tr>
<tr><th colspan="4" align="left" bgcolor="#DAF0F2">Luồng sự kiện thay thế và ngoại lệ</th></tr>
<tr bgcolor="#FCE2AF"><th>STT</th><th>Thực hiện bởi</th><th colspan="2" align="left">Hành động</th></tr>
<tr><td>3a</td><td>Hệ thống</td><td colspan="2">Nếu Admin chọn vai trò Admin, hệ thống chỉ hiển thị các quyền cố định. Muốn chỉnh quyền GVCN, quay lại bước 3.</td></tr>
<tr><td>5a</td><td>Hệ thống</td><td colspan="2">Khi bỏ quyền xem điểm danh, hệ thống bỏ chọn và vô hiệu hóa các quyền ghi, chốt và xem lịch sử. Quyền xem học sinh được quản lý riêng.</td></tr>
<tr><td>6a</td><td>Hệ thống</td><td colspan="2">Nếu bộ quyền không thay đổi, nút lưu bị vô hiệu hóa.</td></tr>
<tr><td>7a</td><td>Hệ thống</td><td colspan="2">Bộ quyền đã được người khác cập nhật. Hệ thống từ chối ghi đè. Admin tải lại danh sách và đối chiếu trước khi sửa tiếp.</td></tr>
<tr><td>8a</td><td>Hệ thống</td><td colspan="2">Nếu ghi dữ liệu hoặc nhật ký thất bại, hệ thống hoàn tác lần cập nhật.</td></tr>
<tr><th align="left" bgcolor="#DAF0F2">Hậu điều kiện</th><td colspan="3">Bộ quyền mới áp dụng từ yêu cầu tiếp theo của các tài khoản GVCN, kể cả phiên đang mở. GVCN tải lại trang để cập nhật các nút. Phạm vi lớp và thời gian phân công vẫn được kiểm tra.</td></tr>
</table>

Đối chiếu [Quyền và tài khoản liên kết](documentation/features/F1-accounts.md) và [màn hình phân quyền](frontend/src/components/permissions/UserPermissionsPage.jsx).

## UC03.1 – Tạo năm học

<table>
<tr><th align="left" bgcolor="#DAF0F2">Mã Use Case</th><td>UC03.1</td><th align="left" bgcolor="#DAF0F2">Tên Use Case</th><td>Tạo năm học</td></tr>
<tr><th align="left" bgcolor="#DAF0F2">Tác nhân chính</th><td colspan="3">Admin</td></tr>
<tr><th align="left" bgcolor="#DAF0F2">Tác nhân phụ</th><td colspan="3">—</td></tr>
<tr><th align="left" bgcolor="#DAF0F2">Mô tả</th><td colspan="3">Tạo năm học mới, có thể tạo hai học kỳ và sao chép danh mục lớp từ năm liền trước.</td></tr>
<tr><th align="left" bgcolor="#DAF0F2">Tiền điều kiện</th><td colspan="3">Admin đã đăng nhập. Năm học liền trước chỉ cần có sẵn khi chọn sao chép lớp.</td></tr>
<tr><th colspan="4" align="left" bgcolor="#DAF0F2">Luồng sự kiện chính (thành công)</th></tr>
<tr bgcolor="#FCE2AF"><th>STT</th><th>Thực hiện bởi</th><th colspan="2" align="left">Hành động</th></tr>
<tr><td>1</td><td>Admin</td><td colspan="2">Mở <b>Nhà trường → Quản lý năm học</b> và chọn <b>Thêm năm học</b>.</td></tr>
<tr><td>2</td><td>Admin</td><td colspan="2">Nhập năm bắt đầu, ví dụ 2026.</td></tr>
<tr><td>3</td><td>Hệ thống</td><td colspan="2">Sinh mã 2026-2027, gợi ý ngày bắt đầu 01/09/2026 và ngày kết thúc 31/05/2027. Hiển thị trạng thái dự kiến.</td></tr>
<tr><td>4</td><td>Admin</td><td colspan="2">Kiểm tra hoặc điều chỉnh hai ngày, nhập ghi chú nếu cần. Giữ tùy chọn tạo hai học kỳ và chọn <b>Lưu</b>.</td></tr>
<tr><td>5</td><td>Hệ thống</td><td colspan="2">Kiểm tra năm đầu từ 1000 đến 9998, năm sau liền kề, mã duy nhất và ghi chú tối đa 500 ký tự. Ngày bắt đầu và kết thúc phải thuộc hai năm tương ứng, ngày bắt đầu phải sớm hơn ngày kết thúc.</td></tr>
<tr><td>6</td><td>Hệ thống</td><td colspan="2">Kiểm tra thời gian giao với các năm hiện có, tính cả ngày biên. Nếu không giao, tiếp tục tạo năm.</td></tr>
<tr><td>7</td><td>Hệ thống</td><td colspan="2">Lưu năm học, chia thời gian thành hai học kỳ liên tiếp gần bằng nhau, xử lý tùy chọn sao chép lớp và ghi nhật ký trong cùng giao dịch.</td></tr>
<tr><td>8</td><td>Hệ thống</td><td colspan="2">Đồng bộ năm hiện hành và tải lại danh sách. Giữ năm hiện hành nếu vẫn hợp lệ.</td></tr>
<tr><th colspan="4" align="left" bgcolor="#DAF0F2">Luồng sự kiện thay thế và ngoại lệ</th></tr>
<tr bgcolor="#FCE2AF"><th>STT</th><th>Thực hiện bởi</th><th colspan="2" align="left">Hành động</th></tr>
<tr><td>4a</td><td>Admin</td><td colspan="2">Bỏ chọn tạo học kỳ tự động. Hệ thống chỉ tạo năm và các lớp nếu có yêu cầu. Admin có thể khai báo học kỳ sau.</td></tr>
<tr><td>4b</td><td>Admin</td><td colspan="2">Chọn sao chép lớp. Tại bước 7, hệ thống tạo các lớp có mã định danh mới, chỉ sao chép mã lớp, tên lớp và khối. Học sinh và GVCN phải được bố trí riêng.</td></tr>
<tr><td>5a</td><td>Hệ thống</td><td colspan="2">Mã trùng, ngày không hợp lệ hoặc ghi chú quá dài. Hệ thống không lưu. Admin sửa thông tin ở bước 2 hoặc 4.</td></tr>
<tr><td>6a</td><td>Hệ thống</td><td colspan="2">Nếu có giao ngày, hệ thống liệt kê các năm liên quan. Admin hủy để sửa hoặc xác nhận để tiếp tục. Hệ thống kiểm tra lại các khoảng giao trước khi ghi.</td></tr>
<tr><td>7a</td><td>Hệ thống</td><td colspan="2">Nếu đã chọn sao chép nhưng năm liền trước không tồn tại hoặc chưa có lớp, hệ thống hủy toàn bộ lần tạo. Admin có thể bỏ chọn sao chép và lưu lại.</td></tr>
<tr><td>7b</td><td>Hệ thống</td><td colspan="2">Nếu lưu năm, dữ liệu đi kèm hoặc nhật ký thất bại, hệ thống hoàn tác toàn bộ giao dịch.</td></tr>
<tr><th align="left" bgcolor="#DAF0F2">Hậu điều kiện</th><td colspan="3">Năm mới xuất hiện trong danh sách cùng các học kỳ và lớp theo tùy chọn. Năm mới chỉ có thể là năm hiện hành khi đang diễn ra. Nếu thất bại, không còn bản ghi tạo dở.</td></tr>
</table>

Đối chiếu [Quản lý năm học, SY-BR-003 đến 006 và 012 đến 016](documentation/features/F2.1-school-years.md).

## UC05.1 – Xếp lớp cho học sinh

<table>
<tr><th align="left" bgcolor="#DAF0F2">Mã Use Case</th><td>UC05.1</td><th align="left" bgcolor="#DAF0F2">Tên Use Case</th><td>Xếp lớp cho học sinh</td></tr>
<tr><th align="left" bgcolor="#DAF0F2">Tác nhân chính</th><td colspan="3">Admin</td></tr>
<tr><th align="left" bgcolor="#DAF0F2">Tác nhân phụ</th><td colspan="3">—</td></tr>
<tr><th align="left" bgcolor="#DAF0F2">Mô tả</th><td colspan="3">Ghi nhận học sinh thuộc một lớp từ ngày vào lớp để xác định sĩ số và danh sách điểm danh theo ngày.</td></tr>
<tr><th align="left" bgcolor="#DAF0F2">Tiền điều kiện</th><td colspan="3">Admin đã đăng nhập. Hồ sơ học sinh, năm học và lớp đích đã tồn tại.</td></tr>
<tr><th colspan="4" align="left" bgcolor="#DAF0F2">Luồng sự kiện chính (thành công)</th></tr>
<tr bgcolor="#FCE2AF"><th>STT</th><th>Thực hiện bởi</th><th colspan="2" align="left">Hành động</th></tr>
<tr><td>1</td><td>Admin</td><td colspan="2">Mở <b>Học sinh → Quản lý học sinh</b>, tìm học sinh theo mã hoặc họ tên và chọn <b>Xếp lớp</b>.</td></tr>
<tr><td>2</td><td>Hệ thống</td><td colspan="2">Hiển thị hộp thoại xếp lớp và các lần xếp trước đây nếu có.</td></tr>
<tr><td>3</td><td>Admin</td><td colspan="2">Đối chiếu lịch sử, chọn năm học, lớp đích và ngày vào lớp. Chọn <b>Lưu</b>.</td></tr>
<tr><td>4</td><td>Hệ thống</td><td colspan="2">Kiểm tra học sinh, năm học và lớp đích còn tồn tại, lớp thuộc đúng năm đã chọn và ngày vào nằm trong năm học.</td></tr>
<tr><td>5</td><td>Hệ thống</td><td colspan="2">Đối chiếu các giai đoạn học của học sinh để tránh trùng thời gian. Ngày vào được tính, ngày kết thúc không được tính.</td></tr>
<tr><td>6</td><td>Hệ thống</td><td colspan="2">Kiểm tra việc thêm học sinh có làm thay đổi danh sách của buổi đã chốt tại lớp đích trong giai đoạn liên quan hay không.</td></tr>
<tr><td>7</td><td>Hệ thống</td><td colspan="2">Nếu hợp lệ, thêm lần xếp lớp và ghi nhật ký trong cùng giao dịch.</td></tr>
<tr><td>8</td><td>Admin</td><td colspan="2">Mở lại lịch sử xếp lớp, kiểm tra năm học, lớp và ngày vào vừa ghi.</td></tr>
<tr><th colspan="4" align="left" bgcolor="#DAF0F2">Luồng sự kiện thay thế và ngoại lệ</th></tr>
<tr bgcolor="#FCE2AF"><th>STT</th><th>Thực hiện bởi</th><th colspan="2" align="left">Hành động</th></tr>
<tr><td>4a</td><td>Hệ thống</td><td colspan="2">Không tìm thấy hồ sơ hoặc lớp, lớp không thuộc năm đã chọn hoặc ngày vào ngoài năm học. Hệ thống từ chối lưu. Admin kiểm tra lại ở bước 3.</td></tr>
<tr><td>5a</td><td>Hệ thống</td><td colspan="2">Giai đoạn mới chồng lấn với lần xếp lớp đã có. Hệ thống từ chối. Nếu học sinh đang học và cần đổi lớp, Admin dùng UC05.2.</td></tr>
<tr><td>6a</td><td>Hệ thống</td><td colspan="2">Việc xếp lớp làm thay đổi danh sách một buổi đã chốt. Hệ thống giữ nguyên danh sách. Admin kiểm tra lịch sử điểm danh và chọn lại ngày phù hợp.</td></tr>
<tr><td>7a</td><td>Hệ thống</td><td colspan="2">Nếu không ghi được lần xếp hoặc nhật ký, hệ thống hoàn tác giao dịch.</td></tr>
<tr><td>8a</td><td>Hệ thống</td><td colspan="2">Nếu ngày vào ở tương lai, lịch sử đã có lần xếp mới nhưng trạng thái hôm nay vẫn căn cứ vào lớp có hiệu lực hôm nay.</td></tr>
<tr><th align="left" bgcolor="#DAF0F2">Hậu điều kiện</th><td colspan="3">Học sinh được tính vào sĩ số và danh sách điểm danh của lớp từ ngày vào trong khoảng hiệu lực. Các buổi đã chốt được giữ nguyên.</td></tr>
</table>

Đối chiếu [Quản lý học sinh, HS-BR-01 và HS-BR-06](documentation/features/F3-students.md).

## UC07.2 – Phân công giáo viên chủ nhiệm

<table>
<tr><th align="left" bgcolor="#DAF0F2">Mã Use Case</th><td>UC07.2</td><th align="left" bgcolor="#DAF0F2">Tên Use Case</th><td>Phân công giáo viên chủ nhiệm</td></tr>
<tr><th align="left" bgcolor="#DAF0F2">Tác nhân chính</th><td colspan="3">Admin</td></tr>
<tr><th align="left" bgcolor="#DAF0F2">Tác nhân phụ</th><td colspan="3">—</td></tr>
<tr><th align="left" bgcolor="#DAF0F2">Mô tả</th><td colspan="3">Ghi nhận giáo viên phụ trách một lớp trong một khoảng thời gian của năm học.</td></tr>
<tr><th align="left" bgcolor="#DAF0F2">Tiền điều kiện</th><td colspan="3">Admin đã đăng nhập. Lớp thuộc năm học được chọn. Giáo viên đã có hồ sơ trong danh bạ.</td></tr>
<tr><th colspan="4" align="left" bgcolor="#DAF0F2">Luồng sự kiện chính (thành công)</th></tr>
<tr bgcolor="#FCE2AF"><th>STT</th><th>Thực hiện bởi</th><th colspan="2" align="left">Hành động</th></tr>
<tr><td>1</td><td>Admin</td><td colspan="2">Mở <b>Giáo viên → Phân công chủ nhiệm</b>, chọn năm học, ngày xem và khối. Lọc các lớp chưa được phân công.</td></tr>
<tr><td>2</td><td>Admin</td><td colspan="2">Chọn <b>Lịch sử</b> của lớp để kiểm tra các giai đoạn trước đây và các phân công đã lên lịch.</td></tr>
<tr><td>3</td><td>Admin</td><td colspan="2">Chọn <b>Phân công</b>, chọn giáo viên, ngày bắt đầu và ngày kết thúc nếu có. Chọn <b>Lưu</b>.</td></tr>
<tr><td>4</td><td>Hệ thống</td><td colspan="2">Kiểm tra lớp thuộc năm học, giáo viên tồn tại và ngày bắt đầu nằm trong năm học.</td></tr>
<tr><td>5</td><td>Hệ thống</td><td colspan="2">Kiểm tra ngày kết thúc sau ngày bắt đầu và không muộn hơn ngày kế tiếp ngày cuối năm học. Ngày kết thúc là ngày đầu tiên giáo viên không còn phụ trách.</td></tr>
<tr><td>6</td><td>Hệ thống</td><td colspan="2">Đối chiếu toàn bộ khoảng đề nghị với lịch của lớp, kể cả các phân công tương lai. Mỗi lớp chỉ có một GVCN tại một thời điểm.</td></tr>
<tr><td>7</td><td>Hệ thống</td><td colspan="2">Tạo phân công mới và ghi nhật ký trong cùng giao dịch.</td></tr>
<tr><td>8</td><td>Admin</td><td colspan="2">Chọn ngày xem bằng ngày bắt đầu và kiểm tra giáo viên phụ trách cùng lịch sử phân công.</td></tr>
<tr><th colspan="4" align="left" bgcolor="#DAF0F2">Luồng sự kiện thay thế và ngoại lệ</th></tr>
<tr bgcolor="#FCE2AF"><th>STT</th><th>Thực hiện bởi</th><th colspan="2" align="left">Hành động</th></tr>
<tr><td>3a</td><td>Admin</td><td colspan="2">Để trống ngày kết thúc khi giáo viên phụ trách đến hết năm học. Hệ thống vẫn kiểm tra trùng lịch.</td></tr>
<tr><td>4a</td><td>Hệ thống</td><td colspan="2">Lớp hoặc giáo viên không còn tồn tại, hoặc lớp không thuộc năm đã chọn. Hệ thống không lưu. Admin kiểm tra lại danh mục.</td></tr>
<tr><td>5a</td><td>Hệ thống</td><td colspan="2">Ngày bắt đầu hoặc kết thúc sai phạm vi, hoặc thời hạn không hợp lệ. Admin điều chỉnh ngày ở bước 3.</td></tr>
<tr><td>6a</td><td>Hệ thống</td><td colspan="2">Khoảng phân công giao với lịch đã có. Hệ thống từ chối lưu. Admin xem lại lịch sử. Nếu cần thay người trong một giai đoạn hiện có, dùng UC07.3.</td></tr>
<tr><td>7a</td><td>Hệ thống</td><td colspan="2">Nếu tạo phân công hoặc ghi nhật ký thất bại, hệ thống hoàn tác lần ghi.</td></tr>
<tr><th align="left" bgcolor="#DAF0F2">Hậu điều kiện</th><td colspan="3">Lịch sử có thêm một giai đoạn phân công. GVCN truy cập dữ liệu lớp theo thời gian hiệu lực và quyền của tài khoản. Quy tắc tránh trùng áp dụng theo lớp.</td></tr>
</table>

Đối chiếu [Phân công chủ nhiệm, PC-BR-01 đến 03](documentation/features/F4.2-homeroom.md).

## UC07.3 – Thay đổi giáo viên chủ nhiệm

<table>
<tr><th align="left" bgcolor="#DAF0F2">Mã Use Case</th><td>UC07.3</td><th align="left" bgcolor="#DAF0F2">Tên Use Case</th><td>Thay đổi giáo viên chủ nhiệm</td></tr>
<tr><th align="left" bgcolor="#DAF0F2">Tác nhân chính</th><td colspan="3">Admin</td></tr>
<tr><th align="left" bgcolor="#DAF0F2">Tác nhân phụ</th><td colspan="3">—</td></tr>
<tr><th align="left" bgcolor="#DAF0F2">Mô tả</th><td colspan="3">Thay giáo viên phụ trách từ một ngày cụ thể, đồng thời giữ lịch sử của người tiền nhiệm.</td></tr>
<tr><th align="left" bgcolor="#DAF0F2">Tiền điều kiện</th><td colspan="3">Admin đã đăng nhập. Lớp có phân công nguồn và còn ngày hợp lệ để thay. Giáo viên mới đã có hồ sơ.</td></tr>
<tr><th colspan="4" align="left" bgcolor="#DAF0F2">Luồng sự kiện chính (thành công)</th></tr>
<tr bgcolor="#FCE2AF"><th>STT</th><th>Thực hiện bởi</th><th colspan="2" align="left">Hành động</th></tr>
<tr><td>1</td><td>Admin</td><td colspan="2">Mở <b>Phân công chủ nhiệm</b>, chọn năm học và ngày xem thuộc giai đoạn cần thay. Tìm lớp và chọn <b>Thay GVCN</b>.</td></tr>
<tr><td>2</td><td>Hệ thống</td><td colspan="2">Xác định phân công nguồn và giới hạn ngày thay theo thời gian còn lại của giai đoạn này.</td></tr>
<tr><td>3</td><td>Admin</td><td colspan="2">Chọn giáo viên mới, nhập ngày thay và chọn <b>Lưu</b>.</td></tr>
<tr><td>4</td><td>Hệ thống</td><td colspan="2">Kiểm tra giáo viên mới tồn tại, khác người đang phụ trách. Ngày thay phải sau ngày bắt đầu cũ và thuộc giai đoạn nguồn.</td></tr>
<tr><td>5</td><td>Hệ thống</td><td colspan="2">Đọc lại lịch phân công tại ngày thay. Kiểm tra có đúng một phân công hiệu lực, trùng với bản ghi đã chọn và không có lịch chồng lấn.</td></tr>
<tr><td>6</td><td>Hệ thống</td><td colspan="2">Đặt ngày kết thúc của phân công cũ bằng ngày thay. Tạo phân công mới bắt đầu đúng ngày đó và kế thừa mốc kết thúc ban đầu.</td></tr>
<tr><td>7</td><td>Hệ thống</td><td colspan="2">Ghi nhật ký thay đổi và hoàn tất cả hai thao tác trong cùng giao dịch.</td></tr>
<tr><td>8</td><td>Admin</td><td colspan="2">Mở <b>Lịch sử</b> để đối chiếu hai giai đoạn. Chọn ngày trước ngày thay và ngày thay để kiểm tra người phụ trách.</td></tr>
<tr><th colspan="4" align="left" bgcolor="#DAF0F2">Luồng sự kiện thay thế và ngoại lệ</th></tr>
<tr bgcolor="#FCE2AF"><th>STT</th><th>Thực hiện bởi</th><th colspan="2" align="left">Hành động</th></tr>
<tr><td>2a</td><td>Hệ thống</td><td colspan="2">Nếu không còn ngày hợp lệ sau ngày bắt đầu cũ, hệ thống thông báo không thể thay trong khoảng này. Admin chọn lại giai đoạn.</td></tr>
<tr><td>4a</td><td>Hệ thống</td><td colspan="2">Giáo viên mới trùng người cũ hoặc không tồn tại. Admin chọn lại giáo viên ở bước 3.</td></tr>
<tr><td>4b</td><td>Hệ thống</td><td colspan="2">Ngày thay bằng hoặc trước ngày bắt đầu cũ, hoặc nằm ngoài giai đoạn nguồn. Hệ thống từ chối, yêu cầu chọn lại ngày.</td></tr>
<tr><td>5a</td><td>Hệ thống</td><td colspan="2">Phân công nguồn đã thay đổi hoặc lịch bị chồng lấn. Hệ thống từ chối ghi đè. Admin tải lại lịch sử trước khi thực hiện lại.</td></tr>
<tr><td>7a</td><td>Hệ thống</td><td colspan="2">Nếu bất kỳ thao tác ghi nào thất bại, hệ thống khôi phục mốc kết thúc ban đầu và không giữ phân công mới.</td></tr>
<tr><th align="left" bgcolor="#DAF0F2">Hậu điều kiện</th><td colspan="3">Giáo viên cũ phụ trách đến hết ngày liền trước ngày thay. Giáo viên mới phụ trách từ ngày thay. Lịch sử giữ cả hai giai đoạn và được dùng để xác định phạm vi truy cập theo ngày.</td></tr>
</table>

Đối chiếu [Thay đổi chủ nhiệm, PC-BR-03 đến 05](documentation/features/F4.2-homeroom.md).

## UC08.2 – Ghi và lưu điểm danh

<table>
<tr><th align="left" bgcolor="#DAF0F2">Mã Use Case</th><td>UC08.2</td><th align="left" bgcolor="#DAF0F2">Tên Use Case</th><td>Ghi và lưu điểm danh</td></tr>
<tr><th align="left" bgcolor="#DAF0F2">Tác nhân chính</th><td colspan="3">Admin hoặc GVCN</td></tr>
<tr><th align="left" bgcolor="#DAF0F2">Tác nhân phụ</th><td colspan="3">—</td></tr>
<tr><th align="left" bgcolor="#DAF0F2">Mô tả</th><td colspan="3">Ghi nhận tình trạng đi học và ghi chú của từng học sinh theo lớp, ngày và buổi. Cho phép lưu một phần danh sách.</td></tr>
<tr><th align="left" bgcolor="#DAF0F2">Tiền điều kiện</th><td colspan="3">Người dùng đã đăng nhập. GVCN có quyền xem và ghi điểm danh, phụ trách cùng lớp vào ngày học và ngày thao tác. Admin không cần phân công. Buổi được ghi không ở tương lai, chưa chốt và chưa hủy.</td></tr>
<tr><th colspan="4" align="left" bgcolor="#DAF0F2">Luồng sự kiện chính (thành công)</th></tr>
<tr bgcolor="#FCE2AF"><th>STT</th><th>Thực hiện bởi</th><th colspan="2" align="left">Hành động</th></tr>
<tr><td>1</td><td>Admin hoặc GVCN</td><td colspan="2">Mở <b>Học sinh → Quản lý điểm danh</b>. Admin chọn năm, ngày, buổi sáng hoặc chiều, khối và lớp. GVCN chọn ngày, buổi và lớp được giao.</td></tr>
<tr><td>2</td><td>Hệ thống</td><td colspan="2">Kiểm tra phạm vi truy cập. Nếu GVCN chỉ có một lớp phù hợp, hệ thống chọn sẵn lớp đó.</td></tr>
<tr><td>3</td><td>Hệ thống</td><td colspan="2">Lấy danh sách theo ngày học, tính cả ngày vào lớp và loại ngày kết thúc. Hiển thị mã, họ tên, trạng thái và ghi chú đã lưu nếu có.</td></tr>
<tr><td>4</td><td>Admin hoặc GVCN</td><td colspan="2">Đối chiếu từng học sinh. Chọn <b>C</b> cho có mặt, <b>P</b> cho vắng có phép hoặc <b>K</b> cho vắng không phép. Nhập ghi chú nếu cần.</td></tr>
<tr><td>5</td><td>Hệ thống</td><td colspan="2">Cập nhật thống kê tạm theo các trạng thái trên tất cả các trang, kể cả những thay đổi chưa lưu.</td></tr>
<tr><td>6</td><td>Admin hoặc GVCN</td><td colspan="2">Kiểm tra tổng số và chọn <b>Lưu điểm danh</b>.</td></tr>
<tr><td>7</td><td>Hệ thống</td><td colspan="2">Kiểm tra lại quyền, ngày theo giờ Việt Nam, trạng thái buổi và từng dòng gửi lên. Mỗi học sinh chỉ xuất hiện một lần, có trạng thái hợp lệ và ghi chú tối đa 500 ký tự.</td></tr>
<tr><td>8</td><td>Hệ thống</td><td colspan="2">Đối chiếu học sinh, lần xếp lớp và kết quả trước khi sửa với dữ liệu hiện tại. Bỏ qua dòng đã có đúng trạng thái và ghi chú cần lưu.</td></tr>
<tr><td>9</td><td>Hệ thống</td><td colspan="2">Nếu có thay đổi, tạo buổi khi chưa có hoặc chuyển buổi có lịch sang đang mở. Lưu các kết quả thay đổi và ghi lịch sử từng dòng trong cùng giao dịch.</td></tr>
<tr><th colspan="4" align="left" bgcolor="#DAF0F2">Luồng sự kiện thay thế và ngoại lệ</th></tr>
<tr bgcolor="#FCE2AF"><th>STT</th><th>Thực hiện bởi</th><th colspan="2" align="left">Hành động</th></tr>
<tr><td>2a</td><td>Hệ thống</td><td colspan="2">Nếu thiếu quyền hoặc không còn phụ trách đúng thời điểm, GVCN không được ghi. Quyền xem dữ liệu cũ vẫn xét theo phân công tại ngày học.</td></tr>
<tr><td>3a</td><td>Hệ thống</td><td colspan="2">Nếu ngày ở tương lai, người dùng chỉ được xem. Hệ thống chặn nhập, điền tự động, lưu và chốt.</td></tr>
<tr><td>4a</td><td>Admin hoặc GVCN</td><td colspan="2">Chọn <b>Điểm danh tự động</b> (UC08.3). Hệ thống điền C cho những dòng chưa có trạng thái trên mọi trang, giữ các lựa chọn trước đó. Tiếp tục bước 5.</td></tr>
<tr><td>4b</td><td>Admin hoặc GVCN</td><td colspan="2">Chọn lại ô đang đánh dấu để trở về trạng thái đã lưu. Khi có cảnh báo bỏ thay đổi, chọn hủy nếu muốn quay lại lưu trước.</td></tr>
<tr><td>6a</td><td>Admin hoặc GVCN</td><td colspan="2">Chỉ ghi một phần danh sách rồi chọn lưu. Các dòng đã nhập hợp lệ được lưu. Học sinh chưa nhập vẫn chưa có kết quả và buổi chưa đủ điều kiện chốt.</td></tr>
<tr><td>7a</td><td>Hệ thống</td><td colspan="2">Nếu dòng chỉ có ghi chú, thiếu trạng thái, trùng học sinh hoặc ghi chú quá dài, không lưu lần gửi này. Người dùng sửa ở bước 4.</td></tr>
<tr><td>7b</td><td>Hệ thống</td><td colspan="2">Nếu buổi đã bị chốt hoặc hủy trong lúc nhập, hệ thống từ chối lưu. Chỉ Admin được mở khóa buổi đã chốt theo UC08.6.</td></tr>
<tr><td>8a</td><td>Hệ thống</td><td colspan="2">Nếu học sinh hoặc lần xếp lớp không còn khớp, hoặc dữ liệu cũ đã đổi sang giá trị khác, hệ thống từ chối toàn bộ lần lưu. Người dùng tải lại và đối chiếu trước khi nhập lại.</td></tr>
<tr><th align="left" bgcolor="#DAF0F2">Hậu điều kiện</th><td colspan="3">Các thay đổi hợp lệ được lưu cùng lịch sử. Lưu điểm danh không tự chốt buổi. Chỉ các buổi đã chốt mới được tính vào báo cáo chuyên cần.</td></tr>
</table>

Đối chiếu [Điểm danh, BR-01 và DD-BR-01 đến 08](documentation/features/F5-attendance.md) và [xử lý lưu](backend/src/modules/attendance/services/attendance.service.js).

## UC08.6 – Mở khóa buổi điểm danh

<table>
<tr><th align="left" bgcolor="#DAF0F2">Mã Use Case</th><td>UC08.6</td><th align="left" bgcolor="#DAF0F2">Tên Use Case</th><td>Mở khóa buổi điểm danh</td></tr>
<tr><th align="left" bgcolor="#DAF0F2">Tác nhân chính</th><td colspan="3">Admin</td></tr>
<tr><th align="left" bgcolor="#DAF0F2">Tác nhân phụ</th><td colspan="3">—</td></tr>
<tr><th align="left" bgcolor="#DAF0F2">Mô tả</th><td colspan="3">Chuyển một buổi đã chốt về trạng thái đang mở để người có quyền điều chỉnh kết quả.</td></tr>
<tr><th align="left" bgcolor="#DAF0F2">Tiền điều kiện</th><td colspan="3">Admin đã đăng nhập. Buổi điểm danh cần điều chỉnh đã tồn tại và đang ở trạng thái đã chốt.</td></tr>
<tr><th colspan="4" align="left" bgcolor="#DAF0F2">Luồng sự kiện chính (thành công)</th></tr>
<tr bgcolor="#FCE2AF"><th>STT</th><th>Thực hiện bởi</th><th colspan="2" align="left">Hành động</th></tr>
<tr><td>1</td><td>Admin</td><td colspan="2">Mở <b>Quản lý điểm danh</b>, chọn đúng năm, ngày, buổi, khối và lớp cần điều chỉnh.</td></tr>
<tr><td>2</td><td>Hệ thống</td><td colspan="2">Hiển thị kết quả đã chốt ở chế độ chỉ đọc và thao tác <b>Mở khóa</b> dành cho Admin.</td></tr>
<tr><td>3</td><td>Admin</td><td colspan="2">Đối chiếu lớp, ngày và buổi, sau đó chọn <b>Mở khóa</b>.</td></tr>
<tr><td>4</td><td>Hệ thống</td><td colspan="2">Yêu cầu xác nhận thao tác mở khóa.</td></tr>
<tr><td>5</td><td>Admin</td><td colspan="2">Xác nhận mở khóa buổi đã chọn.</td></tr>
<tr><td>6</td><td>Hệ thống</td><td colspan="2">Kiểm tra lại vai trò Admin, lớp, ngày, buổi và trạng thái hiện tại của bản ghi.</td></tr>
<tr><td>7</td><td>Hệ thống</td><td colspan="2">Chuyển trạng thái từ đã chốt (LOCKED) sang đang mở (OPEN). Ghi người thao tác, buổi và trạng thái trước, sau vào nhật ký.</td></tr>
<tr><td>8</td><td>Hệ thống</td><td colspan="2">Hiển thị buổi đang mở cùng kết quả và ghi chú hiện có. Người có quyền có thể tiếp tục bằng UC08.4 và chốt lại theo UC08.5.</td></tr>
<tr><th colspan="4" align="left" bgcolor="#DAF0F2">Luồng sự kiện thay thế và ngoại lệ</th></tr>
<tr bgcolor="#FCE2AF"><th>STT</th><th>Thực hiện bởi</th><th colspan="2" align="left">Hành động</th></tr>
<tr><td>5a</td><td>Admin</td><td colspan="2">Hủy xác nhận. Quy trình kết thúc và buổi vẫn giữ trạng thái đã chốt.</td></tr>
<tr><td>6a</td><td>Hệ thống</td><td colspan="2">Nếu tài khoản không còn quyền Admin, hệ thống từ chối mở khóa. GVCN có quyền chốt cũng không được mở khóa.</td></tr>
<tr><td>6b</td><td>Hệ thống</td><td colspan="2">Nếu không có buổi đã chốt tương ứng hoặc buổi đã được người khác mở khóa, hệ thống từ chối yêu cầu và không tạo lần mở khóa mới.</td></tr>
<tr><td>7a</td><td>Hệ thống</td><td colspan="2">Nếu cập nhật hoặc ghi nhật ký thất bại, hệ thống hoàn tác giao dịch. Admin kiểm tra lại trạng thái trước khi thử lại.</td></tr>
<tr><th align="left" bgcolor="#DAF0F2">Hậu điều kiện</th><td colspan="3">Buổi được mở lại, kết quả cũ được giữ nguyên và lịch sử ghi nhận lần mở khóa. Khi tính lại báo cáo, buổi này chỉ được tính trở lại sau khi chốt lại.</td></tr>
</table>

Đối chiếu [Điểm danh](documentation/features/F5-attendance.md), [thao tác mở khóa](backend/src/modules/attendance/services/attendance.service.js) và [báo cáo](documentation/features/F6-reports.md).

## UC11.2 – Nhập danh sách học sinh từ Excel

<table>
<tr><th align="left" bgcolor="#DAF0F2">Mã Use Case</th><td>UC11.2</td><th align="left" bgcolor="#DAF0F2">Tên Use Case</th><td>Nhập danh sách học sinh từ Excel</td></tr>
<tr><th align="left" bgcolor="#DAF0F2">Tác nhân chính</th><td colspan="3">Admin</td></tr>
<tr><th align="left" bgcolor="#DAF0F2">Tác nhân phụ</th><td colspan="3">—</td></tr>
<tr><th align="left" bgcolor="#DAF0F2">Mô tả</th><td colspan="3">Tạo hàng loạt hồ sơ học sinh từ tệp Excel đã kiểm tra. Thao tác này chỉ tạo hồ sơ, việc xếp lớp thực hiện ở UC05.1.</td></tr>
<tr><th align="left" bgcolor="#DAF0F2">Tiền điều kiện</th><td colspan="3">Admin đã đăng nhập, có quyền sử dụng tiện ích nhập Excel và có dữ liệu học sinh cần nhập.</td></tr>
<tr><th colspan="4" align="left" bgcolor="#DAF0F2">Luồng sự kiện chính (thành công)</th></tr>
<tr bgcolor="#FCE2AF"><th>STT</th><th>Thực hiện bởi</th><th colspan="2" align="left">Hành động</th></tr>
<tr><td>1</td><td>Admin</td><td colspan="2">Mở <b>Tiện ích → Nhập Excel</b> và chọn loại hồ sơ <b>Học sinh</b>.</td></tr>
<tr><td>2</td><td>Admin</td><td colspan="2">Chuẩn bị tệp .xlsx theo mẫu gồm năm cột đúng thứ tự <b>Mã học sinh, Họ tên, Ngày sinh, Giới tính, Địa chỉ</b>. Giữ nguyên tiêu đề, nhập mã dạng văn bản và ngày sinh theo YYYY-MM-DD.</td></tr>
<tr><td>3</td><td>Admin</td><td colspan="2">Chọn tệp và nhấn <b>Kiểm tra</b> để thực hiện UC11.4.</td></tr>
<tr><td>4</td><td>Hệ thống</td><td colspan="2">Kiểm tra tệp đọc được, dung lượng tối đa 2 MB, đúng một trang tính, đúng tiêu đề, tối đa 500 dòng dữ liệu và có ít nhất một dòng có dữ liệu.</td></tr>
<tr><td>5</td><td>Hệ thống</td><td colspan="2">Bỏ qua dòng trống. Kiểm tra từng ô, từ chối công thức. Chuẩn hóa mã thành chữ hoa, kiểm tra dạng HS-YYYY-NNNN với bốn số cuối từ 0001 đến 9999. Họ tên bắt buộc, tối đa 100 ký tự.</td></tr>
<tr><td>6</td><td>Hệ thống</td><td colspan="2">Kiểm tra ngày sinh hợp lệ và không sau hôm nay, giới tính thuộc Nam, Nữ hoặc Khác. Địa chỉ có thể bỏ trống, tối đa 250 ký tự. Đối chiếu mã trùng trong tệp và với hồ sơ đã lưu.</td></tr>
<tr><td>7</td><td>Hệ thống</td><td colspan="2">Hiển thị số dòng, số dòng lỗi và bảng kết quả theo số dòng, mã, họ tên. Khi không có lỗi, hiển thị nút xác nhận lưu. Dữ liệu vẫn chưa được ghi.</td></tr>
<tr><td>8</td><td>Admin</td><td colspan="2">Đối chiếu kết quả và chọn <b>Xác nhận lưu</b> với số hồ sơ hiển thị.</td></tr>
<tr><td>9</td><td>Hệ thống</td><td colspan="2">Kiểm tra lại tệp và mã học sinh tại thời điểm lưu. Ghi toàn bộ hồ sơ và nhật ký trong cùng giao dịch.</td></tr>
<tr><td>10</td><td>Hệ thống</td><td colspan="2">Thông báo số hồ sơ đã lưu thành công.</td></tr>
<tr><th colspan="4" align="left" bgcolor="#DAF0F2">Luồng sự kiện thay thế và ngoại lệ</th></tr>
<tr bgcolor="#FCE2AF"><th>STT</th><th>Thực hiện bởi</th><th colspan="2" align="left">Hành động</th></tr>
<tr><td>2a</td><td>Admin</td><td colspan="2">Nếu chưa có mẫu, chọn <b>Tải mẫu</b> (UC11.1), điền dữ liệu rồi tiếp tục bước 3.</td></tr>
<tr><td>4a</td><td>Hệ thống</td><td colspan="2">Tệp không đọc được, vượt giới hạn, sai cấu trúc hoặc không có dữ liệu. Hệ thống từ chối tệp. Admin chỉnh lại tệp và chọn lại ở bước 3.</td></tr>
<tr><td>6a</td><td>Hệ thống</td><td colspan="2">Nếu một dòng sai dữ liệu, dùng công thức hoặc trùng mã, hệ thống chỉ rõ lỗi tại dòng tương ứng. Nếu trùng mã trong tệp, các dòng liên quan đều bị đánh dấu.</td></tr>
<tr><td>7a</td><td>Hệ thống</td><td colspan="2">Nếu còn lỗi, hệ thống không cho xác nhận lưu. Admin sửa tệp và kiểm tra lại từ bước 3. Các dòng hợp lệ cũng chưa được nhập.</td></tr>
<tr><td>8a</td><td>Admin</td><td colspan="2">Nếu dừng sau khi kiểm tra hoặc chọn tệp khác, hệ thống không tạo hồ sơ từ lần kiểm tra trước.</td></tr>
<tr><td>9a</td><td>Hệ thống</td><td colspan="2">Nếu mã đã được thêm sau lần kiểm tra hoặc xảy ra lỗi trong giao dịch, hệ thống không lưu một phần danh sách. Admin đối chiếu dữ liệu trước khi nhập lại.</td></tr>
<tr><th align="left" bgcolor="#DAF0F2">Hậu điều kiện</th><td colspan="3">Thành công, tất cả hồ sơ hợp lệ được tạo và có nhật ký nhập. Các học sinh mới chưa được xếp lớp. Nếu chỉ kiểm tra hoặc nhập thất bại, không có hồ sơ mới từ lần nhập này.</td></tr>
</table>

Đối chiếu [Nhập Excel](documentation/features/F7-utilities.md), [quy tắc hồ sơ](documentation/features/F3-students.md), [màn hình kiểm tra](frontend/src/components/management/Utilities.jsx) và [xử lý tệp](backend/src/modules/excel/services/import.service.js).

## Dùng chung đặc tả CRUD cho hồ sơ học sinh và giáo viên

**Có thể dùng hồ sơ học sinh làm mẫu cho hồ sơ giáo viên** nếu báo cáo cho phép tham chiếu giữa các đặc tả. Nên dùng chung từng luồng thêm, tra cứu, cập nhật và xóa, đồng thời giữ mã Use Case riêng. Một bảng đặc tả thao tác thêm không bao quát được điều kiện xóa.

| Thao tác | Luồng chung của Admin | Hồ sơ học sinh | Hồ sơ giáo viên |
|---|---|---|---|
| Thêm | Chọn thêm, nhập dữ liệu, lưu. Hệ thống kiểm tra trường bắt buộc, định dạng và trùng mã. Nếu lỗi, sửa và gửi lại. | **UC04.3** — Mã HS-YYYY-NNNN, họ tên, ngày sinh, giới tính, địa chỉ tùy chọn. Tạo hồ sơ chưa xếp lớp. | **UC06.2** — Mã GV và ba chữ số, họ tên, email và điện thoại tùy chọn. Tạo hồ sơ chưa cấp tài khoản. |
| Tra cứu | Nhập mã hoặc họ tên và xem kết quả. Nếu không tìm thấy, kiểm tra từ khóa và bộ lọc. | **UC04.1** — Có thêm bộ lọc năm, lớp và trạng thái. GVCN xem danh sách lớp phụ trách qua UC04.2. | **UC06.1** — Admin xem thêm thông tin liên hệ và tên tài khoản đã liên kết. |
| Cập nhật | Chọn Sửa trên dòng tương ứng, điều chỉnh thông tin và lưu. Nếu dữ liệu sai hoặc mã trùng, hệ thống từ chối cập nhật. | **UC04.4** — Giữ nguyên lịch sử xếp lớp. Chuyển lớp thực hiện riêng ở UC05.2. | **UC06.3** — Giữ nguyên liên kết tài khoản. Email tối đa 254 ký tự, điện thoại tối đa 20 ký tự. |
| Xóa | Chọn hồ sơ, yêu cầu xóa và xác nhận. Hệ thống kiểm tra các liên kết, chỉ xóa nếu đủ điều kiện. | **UC04.5** — Không xóa nếu đã có bản ghi xếp lớp, kể cả khi học sinh hiện không thuộc lớp nào. | **UC06.4** — Không xóa nếu còn liên kết tài khoản hoặc từng được phân công chủ nhiệm, kể cả khi phân công đã kết thúc. |

**Đoạn có thể dùng trong báo cáo**

> Các Use Case quản lý hồ sơ giáo viên sử dụng cùng trình tự thêm, tra cứu, cập nhật và xóa như các Use Case quản lý hồ sơ học sinh tương ứng. Bảng đối chiếu trình bày các khác biệt về trường dữ liệu, quyền truy cập và điều kiện xóa. Các nghiệp vụ xếp lớp, phân công chủ nhiệm và cấp tài khoản được xử lý riêng.

Không áp dụng nguyên mẫu này cho năm học, lớp học hoặc tài khoản. Năm học chỉ được xóa khi không phải năm hiện hành và không có lớp. Lớp phải chưa từng có liên kết và năm học chưa kết thúc. Tài khoản dùng thao tác khóa hoặc mở khóa, không có chức năng xóa vật lý trên giao diện.

Đối chiếu [hồ sơ học sinh](documentation/features/F3-students.md), [hồ sơ giáo viên](documentation/features/F4.1-teachers.md), [năm học](documentation/features/F2.1-school-years.md), [lớp học](documentation/features/F2.3-classrooms.md) và [tài khoản](documentation/features/F1-accounts.md).
