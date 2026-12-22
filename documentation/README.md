# Tài liệu quản lý trường THPT · V1.0

[Giới thiệu dự án](../README.md) · [Cài đặt và vận hành](start.md) · [Trạng thái bàn giao](status.md) · [Định hướng](roadmap.md)

## Chức năng và kiểm thử

| Mã và chức năng | Quy tắc và thao tác | Đặc tả kiểm thử |
|---|---|---|
| F1 · Quản lý tài khoản và phân quyền | [Nghiệp vụ](features/F1-accounts.md) | [Ca kiểm thử](testing/F1-accounts.md) |
| F2 · Quản lý năm học và lớp học | [F2.1 Năm học và học kỳ](features/F2.1-school-years.md) · [F2.3 Lớp học](features/F2.3-classrooms.md) | [F2.1 Năm học](testing/F2.1-school-years.md) · [F2.2 Học kỳ](testing/F2.2-semesters.md) · [F2.3 Lớp học](testing/F2.3-classrooms.md) |
| F3 · Quản lý học sinh | [Nghiệp vụ](features/F3-students.md) | [Ca kiểm thử](testing/F3-students.md) |
| F4 · Quản lý giáo viên | [F4.1 Hồ sơ](features/F4.1-teachers.md) · [F4.2–F4.4 Chủ nhiệm](features/F4.2-homeroom.md) | [F4.1 Hồ sơ](testing/F4.1-teachers.md) · [F4.2–F4.4 Chủ nhiệm](testing/F4.2-homeroom.md) |
| F5 · Quản lý điểm danh | [Nghiệp vụ](features/F5-attendance.md) | [Ca kiểm thử](testing/F5-attendance.md) |
| F6 · Thống kê và báo cáo | [Nghiệp vụ](features/F6-reports.md) | [Ca kiểm thử](testing/F6-reports.md) |
| F7 · Theo dõi tổng quan | [Nghiệp vụ](features/F7-dashboard.md) | [Ca kiểm thử](testing/F7-dashboard.md) |
| F8 · Tiện ích và quản trị dữ liệu | [Nghiệp vụ](features/F8-utilities.md) | [Ca kiểm thử](testing/F8-utilities.md) |

- [Bằng chứng kiểm thử](testing/README.md) · [Ma trận nghiệm thu](testing/test-matrix.md) · [Hồi quy](testing/regression.md)
- [Dữ liệu thử](testing/seed.md) · [Hướng dẫn chạy mã kiểm thử](../tests/README.md)

## Thiết kế và báo cáo

[Kiến trúc](architecture.md) · [Dữ liệu MySQL](database.md) · [Phụ thuộc nghiệp vụ](dependencies.md)

- [Luồng xử lý](report/architecture-flow.md) · [4.3 Thiết kế gói](report/4.3-package-design/report.md) · [4.4 Thiết kế lớp](report/4.4-class-design/report.md) · [4.5 Sơ đồ lớp](report/4.5-class-diagram/report.md)
- [5.1 Công nghệ](report/5.1-technologies.md) · [Chương 6 – Kiểm thử](report/6-testing.md)
- Tạo lại sơ đồ [mục 4.3](report/4.3-package-design/README.md) và [mục 4.4–4.5](report/4.4-class-design/README.md).

## Lưu trữ

[Khảo sát lịch sử](archive/overview.md) · [Bản in thử](archive/preview.pdf) · [Bản thiết kế gói trước đây](archive/previous.zip)
