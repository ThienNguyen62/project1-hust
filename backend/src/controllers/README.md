# Controller HTTP

| File | Nhiệm vụ | File liên quan |
| --- | --- | --- |
| [academic-year.controller.js](academic-year.controller.js) | Nhận tham số HTTP cho năm học, gọi service và trả kết quả. | [academic-year.routes.js](../routes/academic-year.routes.js), [academic-year.service.js](../services/academic-year.service.js) |
| [auth.controller.js](auth.controller.js) | Xử lý cookie phiên, đăng nhập/đăng xuất, kiểm tra Origin, vai trò và giới hạn thử đăng nhập. | [auth.routes.js](../routes/auth.routes.js), [auth.service.js](../services/auth.service.js), [session.service.js](../services/session.service.js), [account.repository.js](../repositories/account.repository.js) |
| [health.controller.js](health.controller.js) | Trả phản hồi kiểm tra API đang chạy. | [health.routes.js](../routes/health.routes.js) |

Quay lại [Mã nguồn backend](../README.md).

