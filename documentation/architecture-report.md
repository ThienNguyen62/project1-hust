# 4.1. Thiết kế kiến trúc

## 4.1.1. Mô hình kiến trúc tổng thể

Website quản lý trường trung học phổ thông được tổ chức theo **kiến trúc web máy khách – máy chủ ba tầng**, gồm tầng trình bày, tầng ứng dụng và tầng dữ liệu. Mỗi tầng đảm nhiệm một nhóm trách nhiệm và trao đổi với tầng kế cận qua giao diện xác định. Việc phân tầng dựa trên trách nhiệm của các thành phần. Trong môi trường phát triển, các tầng có thể cùng hoạt động trên một máy.

- **Tầng trình bày** chạy trên trình duyệt, tiếp nhận thao tác, hiển thị dữ liệu và phản hồi kết quả cho người dùng.
- **Tầng ứng dụng** tiếp nhận yêu cầu thông qua API, kiểm tra quyền, thực thi nghiệp vụ và điều phối việc đọc hoặc ghi dữ liệu.
- **Tầng dữ liệu** lưu trữ hồ sơ và lịch sử nghiệp vụ, đồng thời duy trì tính toàn vẹn dữ liệu bằng các ràng buộc và giao dịch.

Backend được vận hành dưới dạng một ứng dụng thống nhất. Bên trong ứng dụng, mã nguồn được tổ chức theo các lớp tiếp nhận yêu cầu, xử lý nghiệp vụ và truy cập dữ liệu. Mẫu Repository được sử dụng để tập trung việc truy vấn và cập nhật cơ sở dữ liệu. Ở frontend, các màn hình được hình thành từ những thành phần giao diện có thể tái sử dụng.

Mô hình phù hợp với bài toán quản lý trường học vì các nghiệp vụ có mối liên hệ chặt chẽ. Chẳng hạn, phân công giáo viên chủ nhiệm dựa trên dữ liệu giáo viên, lớp và năm học. Khi thay đổi giáo viên phụ trách, hệ thống cần lưu giai đoạn mới đồng thời duy trì lịch sử của giai đoạn trước. Tầng ứng dụng tập trung các quy tắc này, còn tầng dữ liệu hỗ trợ bảo toàn tính nhất quán khi cập nhật.

## 4.1.2. Các thành phần trong kiến trúc hệ thống

| STT | Thành phần kiến trúc | Vai trò và trách nhiệm | Công nghệ |
| --- | --- | --- | --- |
| 1 | Giao diện người dùng | Hiển thị trang đăng nhập, dashboard, biểu mẫu và danh sách quản lý. Tiếp nhận thao tác và phản hồi kết quả. | React, JavaScript, CSS, Vite |
| 2 | Giao tiếp giữa frontend và backend | Gửi yêu cầu đến API, truyền thông tin phiên và nhận dữ liệu hoặc thông báo lỗi. | HTTP, JSON, Fetch API |
| 3 | Tiếp nhận yêu cầu và kiểm soát truy cập | Điều hướng yêu cầu, kiểm tra phiên và quyền, chuyển dữ liệu đến thành phần xử lý nghiệp vụ. | Node.js, Express, middleware |
| 4 | Xử lý nghiệp vụ | Kiểm tra điều kiện và áp dụng quy tắc như xếp lớp, chuyển lớp hoặc thay giáo viên chủ nhiệm. | JavaScript |
| 5 | Truy cập dữ liệu | Thực hiện truy vấn theo tham số, quản lý kết nối và điều phối giao dịch. | SQL, mysql2 |
| 6 | Cơ sở dữ liệu | Lưu dữ liệu nghiệp vụ và lịch sử. Duy trì tính toàn vẹn bằng khóa và các ràng buộc. | MySQL, InnoDB |

Giao diện trao đổi dữ liệu với tầng ứng dụng qua API. Quyết định về quyền truy cập được thực hiện ở backend dựa trên tài khoản đang đăng nhập. Các quy tắc cần dữ liệu hiện có, chẳng hạn kiểm tra trùng thời gian phân công, được thực hiện tại tầng ứng dụng với dữ liệu do tầng truy cập cung cấp. MySQL chịu trách nhiệm thực thi các ràng buộc đã khai báo và bảo đảm các thay đổi trong cùng giao dịch được lưu nhất quán.

## 4.1.3. Luồng xử lý tổng quát của hệ thống

1. Người dùng thực hiện một thao tác trên giao diện, chẳng hạn điền biểu mẫu và bấm lưu.
2. Frontend thu thập dữ liệu, kiểm tra các điều kiện nhập liệu cơ bản và gửi yêu cầu HTTP đến API.
3. Backend xác định chức năng tương ứng, kiểm tra phiên và quyền truy cập nếu cần, sau đó chuyển dữ liệu sang lớp nghiệp vụ.
4. Lớp nghiệp vụ kiểm tra dữ liệu và các điều kiện áp dụng. Thành phần truy cập dữ liệu truy vấn hoặc cập nhật MySQL. Với nghiệp vụ gồm nhiều thao tác ghi có liên quan, hệ thống dùng giao dịch để lưu toàn bộ thay đổi hoặc hủy khi gặp lỗi.
5. Backend trả kết quả hoặc thông báo lỗi. Frontend cập nhật giao diện, tải lại danh sách khi cần hoặc hướng dẫn người dùng điều chỉnh dữ liệu.

**Ví dụ thay giáo viên chủ nhiệm.** Quản trị viên chọn lớp, giáo viên mới và ngày bắt đầu phụ trách. Hệ thống kiểm tra quyền quản trị, xác định phân công cũ có hiệu lực tại ngày thay đổi và kiểm tra sự chồng lấn với các phân công khác. Khi hợp lệ, một giao dịch kết thúc phân công cũ, tạo phân công mới và ghi nhật ký. Giao diện thông báo kết quả và tải lại lịch sử của lớp. Nếu yêu cầu không hợp lệ, hệ thống trả lý do để người dùng điều chỉnh.

## 4.1.4. Sơ đồ kiến trúc hệ thống

**Hình 4.1. Kiến trúc tổng thể của website**

```mermaid
flowchart LR
    U["Quản trị viên hoặc giáo viên chủ nhiệm"]
    subgraph P["Tầng trình bày"]
        UI["Trình duyệt · Giao diện React"]
    end
    subgraph A["Tầng ứng dụng · Node.js và Express"]
        API["Tiếp nhận API và kiểm tra quyền"]
        B["Xử lý nghiệp vụ"]
        R["Truy cập dữ liệu"]
        API --> B --> R
    end
    subgraph D["Tầng dữ liệu"]
        DB[("MySQL")]
    end
    U --> UI
    UI <-->|"HTTP và JSON"| API
    R <-->|"Truy vấn và kết quả SQL"| DB
```

**Hình 4.2. Luồng xử lý yêu cầu thay giáo viên chủ nhiệm**

```mermaid
sequenceDiagram
    actor A as Quản trị viên
    participant UI as Giao diện
    participant API as API và kiểm tra quyền
    participant S as Xử lý nghiệp vụ
    participant R as Truy cập dữ liệu
    participant DB as MySQL
    A->>UI: Chọn giáo viên mới và ngày hiệu lực
    UI->>API: Gửi yêu cầu thay giáo viên chủ nhiệm
    API->>API: Kiểm tra phiên và quyền
    alt Phiên hoặc quyền không hợp lệ
        API-->>UI: Trả thông báo lỗi
    else Có quyền thao tác
        API->>S: Chuyển thông tin yêu cầu
        S->>R: Yêu cầu đọc thông tin phân công
        R->>DB: Mở giao dịch và đọc dữ liệu liên quan
        DB-->>R: Trả dữ liệu
        R-->>S: Cung cấp thông tin phân công
        S->>S: Kiểm tra hiệu lực và chồng lấn
        alt Thao tác thành công
            S->>R: Lưu phân công cũ, mới và nhật ký
            R->>DB: Cập nhật dữ liệu và hoàn tất giao dịch
            R-->>S: Trả kết quả
            S-->>API: Xác nhận thành công
            API-->>UI: Trả kết quả
            UI->>API: Tải lại lịch sử phân công
            UI-->>A: Hiển thị thông tin đã cập nhật
        else Điều kiện hoặc thao tác lưu thất bại
            R->>DB: Hủy giao dịch
            S-->>API: Chuyển thông tin lỗi
            API-->>UI: Trả thông báo lỗi
        end
    end
```

## 4.1.5. Đánh giá kiến trúc

**Ưu điểm.** Việc phân tách giao diện, xử lý nghiệp vụ và truy cập dữ liệu giúp thay đổi cách trình bày mà vẫn sử dụng các quy tắc và hợp đồng API hiện có. Những thành phần dùng chung cho danh sách, biểu mẫu và các thao tác CRUD giảm việc lặp lại mã. Giao dịch cơ sở dữ liệu hỗ trợ giữ nhất quán giữa bản ghi nghiệp vụ và lịch sử thay đổi.

**Hạn chế.** Các mô-đun nghiệp vụ hiện cùng chạy trong một ứng dụng backend và dùng chung cơ sở dữ liệu. Phiên đăng nhập được lưu trong bộ nhớ của tiến trình, nên có thể mất khi máy chủ khởi động lại. Cách bố trí hàm xử lý và cấu trúc báo lỗi giữa một số chức năng còn có thể thống nhất hơn.

**Khả năng mở rộng.** Hệ thống có thể bổ sung nghiệp vụ mới theo cấu trúc hiện tại bằng cách thêm giao diện, API và lớp xử lý tương ứng. Các hướng cải thiện gồm chuẩn hóa phản hồi lỗi, tăng kiểm thử tích hợp và sử dụng cơ chế lưu phiên phù hợp khi cần nhiều tiến trình backend. Kiến trúc phân tầng tạo điều kiện cho các thay đổi này. Khả năng đáp ứng tải lớn cần được đánh giá bằng kiểm thử riêng.

Ở giai đoạn hoàn thiện báo cáo, cần bổ sung dẫn chứng mã nguồn cho từng tầng, đối chiếu thiết kế lưu phiên và quy trình sao lưu với phiên bản triển khai, đồng thời kiểm tra bố cục hai sơ đồ sau khi nhập vào Draw.io.
