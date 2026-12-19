# Ma trận kiểm thử Version 1.0

[Các đợt kiểm tra khác](README.md) · [Hồi quy](regression.md). Mỗi ca chỉ tính theo quy tắc chính, dù có thể kiểm tra nhiều bước.

## F2.3 · Quản lý lớp học · 18/12/2026

[15 quy tắc](../features/F2.3-classrooms.md) · [16 ca](F2.3-classrooms.md#cases) · [Bằng chứng](F2.3-classrooms.md#results)

| Ca CL-TC | Tầng kiểm tra | Kết quả |
|---|---|---|
| 02, 05 | Unit | PASS |
| 01, 03–04, 06–09, 12 | MySQL tạm và HTTP | PASS |
| 10–11, 15–16 | Chrome mô phỏng API | PASS |
| 13–14 | Hồi quy F2.1 và smoke | PASS |

## F2.1 · Quản lý năm học · 18/12/2026

[Quy tắc](../features/F2.1-school-years.md) · [Test Case](F2.1-school-years.md#cases) · [Kết quả và môi trường](F2.1-school-years.md#results)

| Chức năng | Tổng | PASS | FAIL | BLOCKED | NOT RUN |
|---|---:|---:|---:|---:|---:|
| F2.1 | 86 | 86 | 0 | 0 | 0 |

| Quy tắc chính | Mã ca SY-TC | Tổng | PASS |
|---|---|---:|---:|
| SY-BR-001 | 040, 041 | 2 | 2 |
| SY-BR-002 | 001, 002, 003, 004, 057 | 5 | 5 |
| SY-BR-003 | 009, 010, 013, 014, 069 | 5 | 5 |
| SY-BR-004 | 006, 011, 012, 015, 064 | 5 | 5 |
| SY-BR-005 | 016, 017, 018, 063 | 4 | 4 |
| SY-BR-006 | 007, 008 | 2 | 2 |
| SY-BR-007 | 037, 038, 039 | 3 | 3 |
| SY-BR-008 | 019, 022, 056, 071, 072, 074, 081, 084 | 8 | 8 |
| SY-BR-009 | 023, 024, 025, 026, 055, 061 | 6 | 6 |
| SY-BR-010 | 027, 028 | 2 | 2 |
| SY-BR-011 | 029, 030, 031, 054 | 4 | 4 |
| SY-BR-012 | 032, 033, 034, 035, 036, 058, 068, 079, 085 | 9 | 9 |
| SY-BR-013 | 042, 043, 044, 065, 080 | 5 | 5 |
| SY-BR-014 | 045, 046, 062, 066 | 4 | 4 |
| SY-BR-015 | 047, 048, 049, 050, 059, 067 | 6 | 6 |
| SY-BR-016 | 005, 051, 052, 053, 060 | 5 | 5 |
| SY-BR-017 | 020, 021, 073, 075, 076, 077, 078, 083, 086 | 9 | 9 |
| SY-BR-018 | 070, 082 | 2 | 2 |

## F3.1 · 18/12/2026

[HS-TC-01–04](F3-students.md) PASS. Trạng thái và Excel qua MySQL tạm, cuộn bảng và tải tệp qua Chrome với API mô phỏng.

## F5 · 19/12/2026

[FIX-01 · DD-BR-09–10, REG-21, CROSS-15–16](regression.md#fix-01) · PASS 8/8 bài Playwright trên Chrome với API mô phỏng. Xem phạm vi và giới hạn trong kết quả hồi quy.

[BR01-TC-01–04](regression.md#br-01) · 19/12/2026 · PASS kiểm tra giờ Việt Nam, HTTP với MySQL độc lập và Chrome mô phỏng API.
