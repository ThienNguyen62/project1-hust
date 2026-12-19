# Project I · Hướng dẫn đọc tài liệu

[Trang chính](../README.md) · [Tiến độ mới nhất](status.md) · [Tra cứu mã nguồn](note/README.md)

## Hồ sơ chức năng

| Hồ sơ | Thao tác | Nghiệp vụ | Kỹ thuật |
| --- | --- | --- | --- |
| [F2.1 · Quản lý năm học](features/F2.1-school-years/README.md) | [Hướng dẫn](features/F2.1-school-years/user-guide.md) | [Quy tắc](features/F2.1-school-years/business-rules.md) | [Thiết kế](features/F2.1-school-years/technical-design.md) |
| [F2.3 · Quản lý lớp học](features/F2.3-classrooms/README.md) | [Hướng dẫn](features/F2.3-classrooms/user-guide.md) | [Quy tắc](features/F2.3-classrooms/business-rules.md) | [Thiết kế](features/F2.3-classrooms/technical-design.md) |
| [F3.1–F3.4 · Quản lý học sinh](features/F3.1-students/README.md) | [Hướng dẫn](features/F3.1-students/user-guide.md) | [Quy tắc](features/F3.1-students/business-rules.md) | [Thiết kế](features/F3.1-students/technical-design.md) |
| [F4.1 · Quản lý giáo viên](features/F4.1-teachers/README.md) | [Hướng dẫn](features/F4.1-teachers/user-guide.md) | [Quy tắc](features/F4.1-teachers/business-rules.md) | [Thiết kế](features/F4.1-teachers/technical-design.md) |
| [F4.2–F4.4 · Phân công chủ nhiệm](features/F4.2-homeroom/README.md) | [Hướng dẫn](features/F4.2-homeroom/user-guide.md) | [Quy tắc](features/F4.2-homeroom/business-rules.md) | [Thiết kế](features/F4.2-homeroom/technical-design.md) |
| [F5.1–F5.5 · Quản lý điểm danh](features/F5.1-attendance/README.md) | [Hướng dẫn](features/F5.1-attendance/user-guide.md) | [Quy tắc](features/F5.1-attendance/business-rules.md) | [Thiết kế](features/F5.1-attendance/technical-design.md) |

[Ma trận chung](testing/test-matrix.md) · [Ca F2.1](features/F2.1-school-years/test-cases.md) · [Kết quả F2.1 và F2.1.1](features/F2.1-school-years/test-results.md) · [Kết quả F2.3](features/F2.3-classrooms/test-results.md)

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
| Học sinh | [Hồ sơ](features/F3.1-students/README.md) · [Xếp và chuyển lớp](features/F3.1-students/user-guide.md) · [Điểm danh](features/F5.1-attendance/README.md) |
| Giáo viên | [Hồ sơ](features/F4.1-teachers/README.md) · [Phân công chủ nhiệm](features/F4.2-homeroom/README.md) |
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
