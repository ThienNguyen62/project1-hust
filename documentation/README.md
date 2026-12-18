# Project I · Hướng dẫn đọc tài liệu

[Trang chính](../README.md) · [Tiến độ mới nhất](status.md) · [Tra cứu mã nguồn](note/README.md)

## Hồ sơ chức năng

[F2.3 · Quản lý lớp học](features/F2.3-classrooms/README.md) · [Kiểm thử](features/F2.3-classrooms/test-results.md)

**[F2.1 · Quản lý năm học](features/F2.1-school-years/README.md)** bao gồm cập nhật F2.1.1. Đã có kết quả tự động, còn chờ nghiệm thu thủ công.

| Bạn cần | Đọc trực tiếp |
|---|---|
| Dùng website | [Hướng dẫn theo thao tác](features/F2.1-school-years/user-guide.md) |
| Phân tích nghiệp vụ | [Tác nhân và ca sử dụng](features/F2.1-school-years/README.md) · [Quy tắc SY-BR](features/F2.1-school-years/business-rules.md) |
| Đối chiếu mã nguồn | [Thiết kế, API và MySQL](features/F2.1-school-years/technical-design.md) |
| Kiểm tra phạm vi đã xác minh | [Test Case](features/F2.1-school-years/test-cases.md) · [Kết quả](features/F2.1-school-years/test-results.md) · [Ma trận chung](testing/test-matrix.md) |

## Bắt đầu

| Bạn đang làm gì? | Mở ở đây |
| --- | --- |
| Lần đầu chạy dự án | [Cài đặt và cấu hình](development/local.md) → [Khởi chạy và xử lý lỗi](start.md) |
| Tìm hiểu cách ứng dụng hoạt động | [Tổng quan kỹ thuật](design/overview.md) → [Theo dõi một lần lưu điểm danh](development/read-code.md) |
| Sửa một chức năng | [Tìm theo tên hoặc mã F1–F7](note/README.md) → [Tra REST API](development/api.md) |
| Kiểm thử | [Chạy Playwright](../tests/README.md) · [Kịch bản và kết quả](testing/README.md) |
| Viết báo cáo | [Kiến trúc](design/architecture-report.md) · [Công nghệ](design/tech.md) · [Thiết kế dữ liệu](database.md) |

## Tra nhanh theo màn hình

| Nhóm | Chức năng |
| --- | --- |
| Trang chủ | [Dashboard và thanh điều hướng](note/core.md#dashboard) · [Đăng nhập](note/accounts.md#login) |
| Nhà trường | [Năm học](features/F2.1-school-years/README.md) · [Học kỳ](note/school.md#semesters) · [Lớp](features/F2.3-classrooms/README.md) |
| Học sinh | [Hồ sơ](note/students.md#profiles) · [Xếp và chuyển lớp](note/students.md#enrollment) · [Điểm danh](note/attendance.md) |
| Giáo viên | [Hồ sơ](note/teachers.md#profiles) · [Phân công chủ nhiệm](note/teachers.md#homeroom) |
| Quản trị hệ thống | [Phân quyền](note/accounts.md#permissions) · [Tài khoản và nhật ký](note/management.md) |
| Tiện ích | [Báo cáo chuyên cần và Excel](note/management.md) |

<details>
<summary>Vận hành và làm việc nhóm</summary>

- [Cài từng thành phần](setup/README.md) · [Dữ liệu mẫu](note/core.md#local-data) · [Sao lưu và phục hồi](setup/backup-restore.md)
- [Git](development/git.md) · [Quy tắc dự án](../.agents/AGENTS.md)

</details>


## Quy ước tra cứu và bổ sung tài liệu

- Người bảo trì và trợ lý AI đọc [tiến độ](status.md), mở hồ sơ chức năng rồi đối chiếu quy tắc, mã nguồn liên kết và bằng chứng kiểm thử. Các mục có ngày cũ chỉ phản ánh mốc lịch sử.
- Mỗi hồ sơ trong `features/<mã>-<tên>/` dùng sáu file của F2.1 làm mẫu. README giới thiệu phạm vi, business-rules ghi quy tắc một lần, user-guide hướng dẫn thao tác, technical-design nối API với mã nguồn, test-cases và test-results giữ mã truy xuất.
- [Ghi chú theo module](note/README.md) vẫn là điểm vào cho các chức năng chưa có hồ sơ riêng. Thiết kế chung nằm trong `design/`, hướng dẫn chạy và kiểm tra trong `setup/` và `development/`.
- Xem [kiểm tra thủ công từng thành phần](development/manual-start.md) và [bối cảnh thiết kế giao diện](design/interface-reference.md) khi cần đối chiếu.
