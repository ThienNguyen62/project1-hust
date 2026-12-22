# Kiến trúc và luồng xử lý của website quản lý trường THPT

## 1. Kiến trúc tổng thể

Website sử dụng mô hình **Client–Server** và tổ chức thành **ba tầng logic** gồm giao diện, xử lý nghiệp vụ và lưu trữ dữ liệu. Quản trị viên (Admin) và giáo viên chủ nhiệm (GVCN) thao tác trên trình duyệt. Mọi yêu cầu đọc hoặc thay đổi dữ liệu của trường đều đi qua máy chủ để kiểm tra quyền và áp dụng quy tắc nghiệp vụ.

| Tầng | Công nghệ | Trách nhiệm |
| --- | --- | --- |
| Giao diện | React, Vite, Fetch API | Hiển thị màn hình, tiếp nhận thao tác, gửi yêu cầu và cập nhật kết quả |
| Ứng dụng và nghiệp vụ | Node.js, Express | Cung cấp REST API, xác thực phiên, phân quyền, xử lý nghiệp vụ và điều phối truy cập dữ liệu |
| Lưu trữ | MySQL | Lưu hồ sơ, quan hệ giữa các bản ghi và nhật ký, thực thi ràng buộc toàn vẹn và giao dịch |

```mermaid
flowchart LR
    U[Admin hoặc GVCN] -->|Thao tác| UI[Trình duyệt · React]
    UI -->|Yêu cầu HTTP qua Fetch| API[Máy chủ · Express]
    API -->|SQL qua mysql2| DB[(MySQL)]
    DB -->|Kết quả truy vấn| API
    API -->|Mã HTTP và JSON| UI
    UI -->|Hiển thị kết quả| U
```

*Hình 1. Trao đổi dữ liệu giữa ba tầng của hệ thống.*

Ba tầng mô tả cách phân chia trách nhiệm. Khi phát triển, cả ba có thể chạy trên cùng một máy. Vite phục vụ giao diện ở cổng 5173 và Express tiếp nhận yêu cầu API ở cổng 3000.

## 2. Tổ chức bên trong máy chủ

Backend sử dụng **kiến trúc nguyên khối theo module (Modular Monolith)**. Các nghiệp vụ như quản lý học sinh, lớp học, điểm danh và báo cáo có mã xử lý riêng nhưng cùng chạy trong một ứng dụng Express và dùng chung cơ sở dữ liệu. Khi khởi động, ứng dụng khởi tạo các thành phần, kết nối chúng với nhau và đăng ký các đường dẫn dưới tiền tố `/api`.

Trong từng module, mã nguồn được phân lớp theo trách nhiệm. Một yêu cầu điển hình lần lượt qua các thành phần sau.

| Thành phần | Trách nhiệm | Ví dụ khi lưu điểm danh |
| --- | --- | --- |
| Router và Middleware | Chọn chức năng theo phương thức và đường dẫn HTTP, kiểm tra điều kiện truy cập | Kiểm tra phiên đăng nhập và quyền ghi điểm danh |
| Controller hoặc hàm xử lý HTTP | Tiếp nhận đầu vào, gọi Service và trả phản hồi | Chuyển thông tin người dùng và dữ liệu điểm danh cho Service |
| Service | Áp dụng quy tắc nghiệp vụ và quyết định thao tác được phép | Kiểm tra phân công, danh sách lớp và trạng thái buổi học |
| Repository | Thực hiện truy vấn có tham số thông qua nhóm kết nối MySQL | Đọc danh sách học sinh, ghi kết quả và nhật ký |

Một số chức năng như học kỳ và lớp học dùng chung hàm xử lý HTTP. Việc dùng chung giúp các thao tác tương tự có cách kiểm tra mã định danh và trả lỗi nhất quán.

## 3. Luồng từ khi mở website đến khi sử dụng chức năng

1. **Mở website.** Trình duyệt tải giao diện React. Ứng dụng chọn trang theo địa chỉ truy cập. Trong Dashboard, phần sau dấu `#` của URL xác định màn hình cần hiển thị.
2. **Xác định người dùng.** Giao diện có thể kiểm tra phiên hiện tại qua `GET /api/auth/me`. Khi người dùng đăng nhập, giao diện gửi tên đăng nhập và mật khẩu đến `POST /api/auth/login`. Nếu thông tin hợp lệ, máy chủ tạo phiên và gửi cookie cho trình duyệt.
3. **Chọn chức năng.** Khi người dùng mở một màn hình, lớp gọi API của frontend dùng Fetch để gửi yêu cầu kèm cookie phiên. Máy chủ kiểm tra phiên và quyền truy cập tương ứng với chức năng.
4. **Xử lý dữ liệu.** Service áp dụng quy tắc nghiệp vụ, gọi Repository để đọc hoặc ghi dữ liệu. MySQL trả kết quả truy vấn cho Repository. Service xử lý kết quả trước khi lớp HTTP tạo phản hồi.
5. **Cập nhật màn hình.** React nhận mã trạng thái HTTP và dữ liệu JSON, cập nhật trạng thái giao diện hoặc hiển thị thông báo lỗi. Người dùng có thể tiếp tục thao tác ngay trên màn hình hiện tại.

## 4. Minh họa bằng nghiệp vụ lưu điểm danh

Giả sử GVCN chọn lớp, ngày và buổi học, sau đó đánh dấu một học sinh vắng. Hệ thống thực hiện hai yêu cầu riêng biệt để tải danh sách ban đầu và lưu thay đổi.

```mermaid
sequenceDiagram
    actor GV as GVCN
    participant UI as React
    participant API as Express
    participant S as Service
    participant R as Repository
    participant DB as MySQL
    GV->>UI: Chọn lớp, ngày, buổi
    UI->>API: GET /api/attendance/scope
    API->>S: Yêu cầu danh sách theo phạm vi được phép
    S->>R: Tra cứu phân công và danh sách lớp
    R->>DB: Đọc dữ liệu
    DB-->>R: Dữ liệu hiện tại
    R-->>S: Phạm vi và danh sách học sinh
    S-->>API: Danh sách và khả năng chỉnh sửa
    API-->>UI: JSON
    GV->>UI: Sửa trạng thái và nhấn Lưu
    UI->>API: PUT /api/attendance/results
    API->>API: Kiểm tra phiên, quyền và nguồn yêu cầu
    API->>S: Chuyển dữ liệu cần lưu
    S->>R: Mở giao dịch và đọc lại dữ liệu
    R->>DB: BEGIN và truy vấn
    DB-->>R: Dữ liệu mới nhất
    R-->>S: Thông tin để kiểm tra nghiệp vụ
    alt Thay đổi hợp lệ
        S->>R: Ghi kết quả và nhật ký
        R->>DB: Cập nhật, đọc lại và COMMIT
        R-->>S: Dữ liệu sau cập nhật
        S-->>API: Kết quả lưu
        API-->>UI: Trả danh sách mới
    else Buổi đã chốt hoặc dữ liệu xung đột
        S-->>R: Báo lỗi trong giao dịch
        R->>DB: ROLLBACK
        R-->>S: Chuyển tiếp lỗi
        S-->>API: Lỗi nghiệp vụ
        API-->>UI: HTTP 409 và thông báo
    end
    UI-->>GV: Hiển thị kết quả hoặc lý do không thể lưu
```

*Hình 2. Luồng điểm danh khi giáo viên đã đăng nhập và có quyền truy cập chức năng.*

**Kiểm tra quyền theo lớp.** Quyền `attendance.write` cho phép sử dụng chức năng ghi điểm danh. Service còn kiểm tra GVCN có được phụ trách lớp đang chọn hay không. Nếu giáo viên không có quyền ghi cho lớp đó, máy chủ trả HTTP 403.

**Phát hiện thay đổi đồng thời.** Giả sử hai người cùng mở danh sách khi một học sinh đang có mặt. Người thứ nhất lưu trạng thái vắng có phép. Người thứ hai vẫn thấy dữ liệu cũ và chọn vắng không phép. Khi lưu, máy chủ đối chiếu trạng thái và ghi chú ban đầu với dữ liệu hiện tại, phát hiện xung đột và trả HTTP 409 để người thứ hai tải lại trước khi quyết định.

**Bảo đảm tính toàn vẹn.** Kết quả điểm danh và nhật ký thay đổi được ghi trong cùng một giao dịch. Nếu ghi nhật ký thất bại, MySQL hoàn tác cả phần kết quả vừa ghi. Nhờ đó, mỗi thay đổi đã lưu đều có thông tin phục vụ tra cứu.

## 5. Đánh giá kiến trúc

Kiến trúc này phù hợp với phạm vi quản lý một trường THPT vì các nghiệp vụ liên quan chặt chẽ. Chẳng hạn, khi học sinh chuyển lớp, chức năng điểm danh cần xác định đúng lớp của học sinh tại ngày được chọn. Cơ sở dữ liệu chung giúp các module cùng sử dụng lịch sử xếp lớp, còn việc phân lớp giúp xác định rõ nơi cần sửa khi quy tắc thay đổi.

Hạn chế chính là các module cùng được triển khai trong một ứng dụng. Khi cập nhật riêng chức năng điểm danh, nhóm vẫn cần triển khai lại backend và kiểm tra các chức năng phụ thuộc như báo cáo chuyên cần.

Tài liệu đối chiếu trong dự án gồm [kiến trúc kỹ thuật](../architecture.md), [thiết kế các gói](4.3-package-design/report.md) và [quy tắc điểm danh](../features/F5-attendance.md).
