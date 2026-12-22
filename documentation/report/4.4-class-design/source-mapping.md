# Đối chiếu thiết kế chi tiết lớp

Số dòng được xác định bằng AST. Các liên kết cộng tác gồm cả thư viện, hàm dùng chung, đối tượng truyền vào và điểm cuối HTTP. Vị trí khởi tạo nằm ở cuối tài liệu. Các quan hệ qua router và callback được khai báo trong bảng ir của script.

## Xác thực, tài khoản và phân quyền

### AccountRepository

[backend/src/modules/accounts/repositories/account.repository.js#L3](../../../backend/src/modules/accounts/repositories/account.repository.js#L3) · [PlantUML](plantuml/01-account-repository.puml) · [SVG](svg/01-account-repository.svg) · [PNG](png/01-account-repository.png)

| Thành viên | Dòng | Căn cứ |
|---|---|---|
| `+ getPool : Function` | 5 | `this.getPool = getPool` |
| `+ constructor(getPool)` | 4 | Khởi tạo |
| `+ findActiveById(id) : Promise` | 8 | async |
| `+ findByUsername(username) : Promise` | 18 | async |

- `database.js` — this.getPool = getPool (L5)

### PermissionRepository

[backend/src/modules/accounts/repositories/permission.repository.js#L4](../../../backend/src/modules/accounts/repositories/permission.repository.js#L4) · [PlantUML](plantuml/02-permission-repository.puml) · [SVG](svg/02-permission-repository.svg) · [PNG](png/02-permission-repository.png)

| Thành viên | Dòng | Căn cứ |
|---|---|---|
| `+ getPool : Function` | 6 | `this.getPool = getPool` |
| `+ constructor(getPool)` | 5 | Khởi tạo |
| `+ listRoles() : Promise` | 9 | async |
| `+ listAccounts() : Promise` | 14 | async |
| `+ listEnabled(role, connection = this.getPool()) : Promise` | 23 | async |
| `+ runAsAdmin(actor, operation) : Promise` | 29 | async |
| `+ withAdminLock(actorId, operation) : Promise` | 35 | async |
| `+ findAccount(connection, id) : Promise` | 55 | async |
| `+ countActiveAdmins(connection) : Promise<number>` | 62 | async |
| `+ assignRole(connection, accountId, role) : Promise<void>` | 68 | async |
| `+ setPermission(connection, role, permission, enabled) : Promise<void>` | 72 | async |
| `+ log(connection, actorId, action, type, key, before, after) : Promise<void>` | 78 | async |

- `database.js` — this.getPool = getPool (L6)
- `input.validator.js` — import ensure (L2)

### account.routes.js

[backend/src/modules/accounts/routes/account.routes.js#L6](../../../backend/src/modules/accounts/routes/account.routes.js#L6) · [PlantUML](plantuml/03-account-routes.puml) · [SVG](svg/03-account-routes.svg) · [PNG](png/03-account-routes.png)

| Thành viên | Dòng | Căn cứ |
|---|---|---|
| `+ accountRouter(auth, accounts) : Router` | 6 | Khai báo trong mã nguồn |

- `express` — import Router (L2)
- `input.validator.js` — import positive (L3)
- `response.js` — import handle (L4)
- `AccountService` — Truyền đối tượng hoặc hàm gọi lại
- `auth.controller.js` — Truyền đối tượng hoặc hàm gọi lại

### permission.routes.js

[backend/src/modules/accounts/routes/permission.routes.js#L4](../../../backend/src/modules/accounts/routes/permission.routes.js#L4) · [PlantUML](plantuml/04-permission-routes.puml) · [SVG](svg/04-permission-routes.svg) · [PNG](png/04-permission-routes.png)

| Thành viên | Dòng | Căn cứ |
|---|---|---|
| `+ permissionRouter(service, auth) : Router` | 4 | Khai báo trong mã nguồn |

- `express` — import Router (L2)
- `PermissionService` — Truyền đối tượng hoặc hàm gọi lại
- `auth.controller.js` — Truyền đối tượng hoặc hàm gọi lại

### AccountService

[backend/src/modules/accounts/services/account.service.js#L17](../../../backend/src/modules/accounts/services/account.service.js#L17) · [PlantUML](plantuml/05-account-service.puml) · [SVG](svg/05-account-service.svg) · [PNG](png/05-account-service.png)

| Thành viên | Dòng | Căn cứ |
|---|---|---|
| `+ repo : PermissionRepository` | 19 | `this.repo = repo` |
| `+ auth : AuthService` | 20 | `this.auth = new AuthService(accounts)` |
| `+ constructor(repo, accounts)` | 18 | Khởi tạo |
| `+ list() : Promise<Object>` | 23 | async |
| `+ create(actor, body) : Promise` | 30 | async |
| `+ update(actor, id, body) : Promise` | 45 | async |
| `+ change(user, body) : Promise<boolean>` | 67 | async |

- `PermissionRepository` — this.repo = repo (L19)
- `AuthService` — this.auth = new AuthService(accounts) (L20)
- `input.validator.js` — import ensure (L3)
- `session.service.js` — import revokeAll (L4)

### PermissionService

[backend/src/modules/accounts/services/permission.service.js#L18](../../../backend/src/modules/accounts/services/permission.service.js#L18) · [PlantUML](plantuml/06-permission-service.puml) · [SVG](svg/06-permission-service.svg) · [PNG](png/06-permission-service.png)

| Thành viên | Dòng | Căn cứ |
|---|---|---|
| `+ repository : PermissionRepository` | 20 | `this.repository = repository` |
| `+ constructor(repository)` | 19 | Khởi tạo |
| `+ listRoles() : Promise<Object>` | 23 | async |
| `+ listAccounts() : Promise` | 30 | Khai báo trong mã nguồn |
| `+ updatePermissions(actorId, role, input) : Promise` | 34 | async |
| `+ assignRole(actorId, accountId, input) : Promise` | 62 | async |

- `PermissionRepository` — this.repository = repository (L20)
- `record-error.js` — import recordError (L2)

### auth.controller.js

[backend/src/modules/auth/controllers/auth.controller.js#L9](../../../backend/src/modules/auth/controllers/auth.controller.js#L9) · [PlantUML](plantuml/07-auth-controller.puml) · [SVG](svg/07-auth-controller.svg) · [PNG](png/07-auth-controller.png)

| Thành viên | Dòng | Căn cứ |
|---|---|---|
| `~ readSessionId(req)` | 9 | Khai báo trong mã nguồn |
| `~ cookieOptions(req) : Object` | 13 | Khai báo trong mã nguồn |
| `+ createAuthController(authService, accountRepository, clientOrigin, permissionRepository, currentYear) : Object` | 17 | Khai báo trong mã nguồn |
| `[handler] checkOrigin(req, res, next)` | 18 | Hàm được trả về |
| `[handler] login(req, res) : Promise` | 25 | async |
| `[handler] requireSession(req, res, next) : Promise` | 66 | async |
| `[handler] requireAdmin(req, res, next)` | 88 | Hàm được trả về |
| `[handler] requirePermission(code) : Function` | 96 | Hàm được trả về |
| `[handler] logout(req, res) : Promise` | 103 | async |

- `session.service.js` — import endSession (L2)
- `AuthService` — Truyền đối tượng hoặc hàm gọi lại
- `AccountRepository` — Truyền đối tượng hoặc hàm gọi lại
- `PermissionRepository` — Truyền đối tượng hoặc hàm gọi lại
- `CurrentYearService` — Truyền đối tượng hoặc hàm gọi lại

### auth.routes.js

[backend/src/modules/auth/routes/auth.routes.js#L4](../../../backend/src/modules/auth/routes/auth.routes.js#L4) · [PlantUML](plantuml/08-auth-routes.puml) · [SVG](svg/08-auth-routes.svg) · [PNG](png/08-auth-routes.png)

| Thành viên | Dòng | Căn cứ |
|---|---|---|
| `+ createAuthRouter(controller) : Router` | 4 | Khai báo trong mã nguồn |

- `express` — import Router (L2)
- `auth.controller.js` — Truyền đối tượng hoặc hàm gọi lại

### AuthService

[backend/src/modules/auth/services/auth.service.js#L17](../../../backend/src/modules/auth/services/auth.service.js#L17) · [PlantUML](plantuml/09-auth-service.puml) · [SVG](svg/09-auth-service.svg) · [PNG](png/09-auth-service.png)

| Thành viên | Dòng | Căn cứ |
|---|---|---|
| `+ accountRepository : AccountRepository` | 19 | `this.accountRepository = accountRepository` |
| `+ constructor(accountRepository)` | 18 | Khởi tạo |
| `+ verifyCredentials({ username, password }) : Promise` | 22 | async |

- `AccountRepository` — this.accountRepository = accountRepository (L19)
- `node:crypto` — import timingSafeEqual (L2)

### auth.service.js

[backend/src/modules/auth/services/auth.service.js#L11](../../../backend/src/modules/auth/services/auth.service.js#L11) · [PlantUML](plantuml/10-auth-service.puml) · [SVG](svg/10-auth-service.svg) · [PNG](png/10-auth-service.png)

| Thành viên | Dòng | Căn cứ |
|---|---|---|
| `+ hashPassword(password) : Promise<string>` | 11 | async |

- `node:crypto` — import randomBytes (L2)
- `node:util` — import promisify (L3)

### session.service.js

[backend/src/modules/auth/services/session.service.js#L5](../../../backend/src/modules/auth/services/session.service.js#L5) · [PlantUML](plantuml/11-session-service.puml) · [SVG](svg/11-session-service.svg) · [PNG](png/11-session-service.png)

| Thành viên | Dòng | Căn cứ |
|---|---|---|
| `+ sessionLifetime` | 5 | Biến phạm vi module |
| `+ startSession(user) : Promise` | 8 | async |
| `+ getSession(id) : Promise` | 19 | async |
| `+ endSession(id) : Promise<void>` | 26 | async |
| `+ revokeAll(db, id) : Promise<void>` | 31 | async |

- `node:crypto` — import createHash (L2)
- `database.js` — import getPool (L3)

### auth.js

[frontend/src/api/auth.js#L23](../../../frontend/src/api/auth.js#L23) · [PlantUML](plantuml/12-auth.puml) · [SVG](svg/12-auth.svg) · [PNG](png/12-auth.png)

| Thành viên | Dòng | Căn cứ |
|---|---|---|
| `+ login(username, password)` | 23 | Khai báo trong mã nguồn |
| `+ getCurrentUser(signal)` | 31 | Khai báo trong mã nguồn |
| `+ logout()` | 35 | Khai báo trong mã nguồn |

- `auth.routes.js` — HTTP hoặc tham chiếu giao diện

## Quản lý năm học, học kỳ và lớp học

### academic-year.controller.js

[backend/src/modules/academics/controllers/academic-year.controller.js#L2](../../../backend/src/modules/academics/controllers/academic-year.controller.js#L2) · [PlantUML](plantuml/13-academic-year-controller.puml) · [SVG](svg/13-academic-year-controller.svg) · [PNG](png/13-academic-year-controller.png)

| Thành viên | Dòng | Căn cứ |
|---|---|---|
| `+ createAcademicYearController(service) : Object` | 2 | Khai báo trong mã nguồn |
| `[handler] list(req, res) : Promise<void>` | 4 | async |
| `[handler] create(req, res) : Promise<void>` | 8 | async |
| `[handler] update(req, res) : Promise` | 13 | async |
| `[handler] remove(req, res) : Promise` | 20 | async |

- `AcademicYearService` — Truyền đối tượng hoặc hàm gọi lại

### AcademicYearRepository

[backend/src/modules/academics/repositories/academic-year.repository.js#L5](../../../backend/src/modules/academics/repositories/academic-year.repository.js#L5) · [PlantUML](plantuml/14-academic-year-repository.puml) · [SVG](svg/14-academic-year-repository.svg) · [PNG](png/14-academic-year-repository.png)

| Thành viên | Dòng | Căn cứ |
|---|---|---|
| `+ admin : PermissionRepository` | 7 | `this.admin = new PermissionRepository(getPool)` |
| `+ current : CurrentYearService` | 8 | `this.current = new CurrentYearService(this.admin)` |
| `+ constructor(getPool)` | 6 | Khởi tạo |
| `+ limits(db, id) : Promise` | 13 | async |
| `+ validateEdit(db, before, code, startDate, endDate) : Promise<void>` | 40 | async |
| `+ read(db, id) : Promise` | 55 | async |
| `+ findAll(actor) : Promise` | 68 | Khai báo trong mã nguồn |
| `+ save({ code, startDate, endDate, note, semesters, copyClasses, confirmed }, id, actor) : Promise` | 75 | Khai báo trong mã nguồn |
| `+ remove(id, actor) : Promise` | 121 | Khai báo trong mã nguồn |

- `PermissionRepository` — this.admin = new PermissionRepository(getPool) (L7)
- `CurrentYearService` — this.current = new CurrentYearService(this.admin) (L8)
- `current-year.service.js` — import schoolDay (L2)
- `input.validator.js` — import ensure (L3)

### ClassroomRepository

[backend/src/modules/academics/repositories/classroom.repository.js#L6](../../../backend/src/modules/academics/repositories/classroom.repository.js#L6) · [PlantUML](plantuml/15-classroom-repository.puml) · [SVG](svg/15-classroom-repository.svg) · [PNG](png/15-classroom-repository.png)

| Thành viên | Dòng | Căn cứ |
|---|---|---|
| `+ getPool : Function` | 8 | `this.getPool = getPool` |
| `+ admin : PermissionRepository` | 9 | `this.admin = new PermissionRepository(getPool)` |
| `+ constructor(getPool)` | 7 | Khởi tạo |
| `+ list(yearId, date, connection = this.getPool()) : Promise` | 12 | async |
| `+ detail(row) : Promise<Object>` | 46 | async |
| `+ mutate(yearId, id, actor, operation) : Promise` | 54 | async |
| `+ save(yearId, { code, name, grade }, id, actor) : Promise` | 70 | async |
| `+ write(db, yearId, { code, name, grade }, id) : Promise` | 85 | async |
| `+ remove(yearId, id, actor) : Promise` | 100 | async |

- `database.js` — this.getPool = getPool (L8)
- `PermissionRepository` — this.admin = new PermissionRepository(getPool) (L9)
- `current-year.service.js` — import schoolDay (L3)
- `record-error.js` — import recordError (L4)

### SemesterRepository

[backend/src/modules/academics/repositories/semester.repository.js#L5](../../../backend/src/modules/academics/repositories/semester.repository.js#L5) · [PlantUML](plantuml/16-semester-repository.puml) · [SVG](svg/16-semester-repository.svg) · [PNG](png/16-semester-repository.png)

| Thành viên | Dòng | Căn cứ |
|---|---|---|
| `+ getPool : Function` | 7 | `this.getPool = getPool` |
| `+ constructor(getPool)` | 6 | Khởi tạo |
| `+ list(yearId, connection = this.getPool()) : Promise` | 10 | async |
| `+ withYear(yearId, operation) : Promise` | 19 | async |
| `+ save(connection, yearId, { number, startDate, endDate }, id) : Promise<Object>` | 35 | async |
| `+ remove(connection, yearId, id) : Promise<boolean>` | 46 | async |

- `database.js` — this.getPool = getPool (L7)

### academic-year.routes.js

[backend/src/modules/academics/routes/academic-year.routes.js#L11](../../../backend/src/modules/academics/routes/academic-year.routes.js#L11) · [PlantUML](plantuml/17-academic-year-routes.puml) · [SVG](svg/17-academic-year-routes.svg) · [PNG](png/17-academic-year-routes.png)

| Thành viên | Dòng | Căn cứ |
|---|---|---|
| `+ router : Router` | 11 | Biến phạm vi module |

- `express` — import Router (L2)
- `database.js` — import getPool (L3)
- `academic-year.controller.js` — import createAcademicYearController (L4)
- `AcademicYearRepository` — import AcademicYearRepository (L5)
- `AcademicYearService` — import AcademicYearService (L6)

### academics.routes.js

[backend/src/modules/academics/routes/academics.routes.js#L13](../../../backend/src/modules/academics/routes/academics.routes.js#L13) · [PlantUML](plantuml/18-academics-routes.puml) · [SVG](svg/18-academics-routes.svg) · [PNG](png/18-academics-routes.png)

| Thành viên | Dòng | Căn cứ |
|---|---|---|
| `+ academicsRouter(auth, classrooms) : Router` | 13 | Khai báo trong mã nguồn |

- `express` — import Router (L2)
- `database.js` — import getPool (L3)
- `record.routes.js` — import recordRouter (L4)
- `academic-year.routes.js` — import academicYearRoutes (L5)
- `SemesterRepository` — import SemesterRepository (L6)
- `SemesterService` — import SemesterService (L7)
- `ClassroomService` — import ClassroomService (L8)
- `input.validator.js` — import readId (L9)
- `response.js` — import workbook (L10)
- `classroom-export.service.js` — import exportClasses (L11)
- `auth.controller.js` — Truyền đối tượng hoặc hàm gọi lại
- `ClassroomRepository` — Truyền đối tượng hoặc hàm gọi lại

### current-year.routes.js

[backend/src/modules/academics/routes/current-year.routes.js#L6](../../../backend/src/modules/academics/routes/current-year.routes.js#L6) · [PlantUML](plantuml/19-current-year-routes.puml) · [SVG](svg/19-current-year-routes.svg) · [PNG](png/19-current-year-routes.png)

| Thành viên | Dòng | Căn cứ |
|---|---|---|
| `+ currentYearRouter(service) : Router` | 6 | Khai báo trong mã nguồn |

- `express` — import Router (L2)
- `input.validator.js` — import positive (L3)
- `response.js` — import handle (L4)
- `CurrentYearService` — Truyền đối tượng hoặc hàm gọi lại

### AcademicYearService

[backend/src/modules/academics/services/academic-year.service.js#L4](../../../backend/src/modules/academics/services/academic-year.service.js#L4) · [PlantUML](plantuml/20-academic-year-service.puml) · [SVG](svg/20-academic-year-service.svg) · [PNG](png/20-academic-year-service.png)

| Thành viên | Dòng | Căn cứ |
|---|---|---|
| `+ repository : AcademicYearRepository` | 6 | `this.repository = repository` |
| `+ constructor(repository)` | 5 | Khởi tạo |
| `+ list(actor) : Promise` | 9 | Khai báo trong mã nguồn |
| `+ save(input, id, actor) : Promise<Object>` | 13 | async |
| `+ remove(id, actor) : Promise<Object>` | 68 | async |

- `AcademicYearRepository` — this.repository = repository (L6)
- `date.validator.js` — import isValidDate (L2)

### ClassroomService

[backend/src/modules/academics/services/classroom.service.js#L7](../../../backend/src/modules/academics/services/classroom.service.js#L7) · [PlantUML](plantuml/21-classroom-service.puml) · [SVG](svg/21-classroom-service.svg) · [PNG](png/21-classroom-service.png)

| Thành viên | Dòng | Căn cứ |
|---|---|---|
| `+ repository : ClassroomRepository` | 9 | `this.repository = repository` |
| `+ constructor(repository)` | 8 | Khởi tạo |
| `+ list(yearId, date = schoolDate.format(new Date())) : Promise` | 12 | Khai báo trong mã nguồn |
| `+ save(yearId, input, id, actor) : Promise` | 17 | async |
| `+ remove(yearId, id, actor) : Promise<void>` | 39 | async |

- `ClassroomRepository` — this.repository = repository (L9)
- `record-error.js` — import recordError (L2)
- `date.validator.js` — import isValidDate (L3)

### CurrentYearService

[backend/src/modules/academics/services/current-year.service.js#L13](../../../backend/src/modules/academics/services/current-year.service.js#L13) · [PlantUML](plantuml/22-current-year-service.puml) · [SVG](svg/22-current-year-service.svg) · [PNG](png/22-current-year-service.png)

| Thành viên | Dòng | Căn cứ |
|---|---|---|
| `+ repo : PermissionRepository` | 14 | `this.repo = permissions` |
| `+ constructor(permissions)` | 14 | Khởi tạo |
| `+ lock(db) : Promise` | 16 | async |
| `+ sync(db, actor, years, requested) : Promise` | 24 | async |
| `+ designate(actor, id) : Promise` | 41 | Khai báo trong mã nguồn |
| `+ onLogin(actor) : Promise<void>` | 46 | async |

- `PermissionRepository` — this.repo = permissions (L14)
- `input.validator.js` — import ensure (L1)
- `current-year.service.js` — chooseYear, schoolDay

### current-year.service.js

[backend/src/modules/academics/services/current-year.service.js#L4](../../../backend/src/modules/academics/services/current-year.service.js#L4) · [PlantUML](plantuml/23-current-year-service.puml) · [SVG](svg/23-current-year-service.svg) · [PNG](png/23-current-year-service.png)

| Thành viên | Dòng | Căn cứ |
|---|---|---|
| `+ schoolDay(now = new Date())` | 4 | Khai báo trong mã nguồn |
| `+ ongoing(year, day)` | 5 | Khai báo trong mã nguồn |
| `+ chooseYear(years, day)` | 7 | Khai báo trong mã nguồn |



### SemesterService

[backend/src/modules/academics/services/semester.service.js#L5](../../../backend/src/modules/academics/services/semester.service.js#L5) · [PlantUML](plantuml/24-semester-service.puml) · [SVG](svg/24-semester-service.svg) · [PNG](png/24-semester-service.png)

| Thành viên | Dòng | Căn cứ |
|---|---|---|
| `+ repository : SemesterRepository` | 7 | `this.repository = repository` |
| `+ constructor(repository)` | 6 | Khởi tạo |
| `+ list(yearId) : Promise` | 10 | Khai báo trong mã nguồn |
| `+ save(yearId, input, id) : Promise` | 14 | Khai báo trong mã nguồn |
| `+ remove(yearId, id) : Promise` | 41 | Khai báo trong mã nguồn |

- `SemesterRepository` — this.repository = repository (L7)
- `record-error.js` — import recordError (L2)
- `date.validator.js` — import isValidDate (L3)

### classroom-export.service.js

[backend/src/modules/excel/services/classroom-export.service.js#L5](../../../backend/src/modules/excel/services/classroom-export.service.js#L5) · [PlantUML](plantuml/25-classroom-export-service.puml) · [SVG](svg/25-classroom-export-service.svg) · [PNG](png/25-classroom-export-service.png)

| Thành viên | Dòng | Căn cứ |
|---|---|---|
| `+ exportClasses(service, yearId, {date,grade='',teacher='',teacherCode='',search=''} = {}) : Promise` | 5 | async |

- `exceljs` — import ExcelJS (L1)
- `export.service.js` — import sheet (L2)
- `record-error.js` — import recordError (L3)
- `ClassroomService` — Truyền đối tượng hoặc hàm gọi lại

### academic-years.js

[frontend/src/api/academic-years.js#L20](../../../frontend/src/api/academic-years.js#L20) · [PlantUML](plantuml/26-academic-years.puml) · [SVG](svg/26-academic-years.svg) · [PNG](png/26-academic-years.png)

| Thành viên | Dòng | Căn cứ |
|---|---|---|
| `+ listAcademicYears(signal)` | 20 | Khai báo trong mã nguồn |
| `+ saveAcademicYear(input, id)` | 24 | Khai báo trong mã nguồn |
| `+ deleteAcademicYear(id)` | 32 | Khai báo trong mã nguồn |

- `academic-year.routes.js` — HTTP hoặc tham chiếu giao diện

## Quản lý học sinh và xếp lớp

### EnrollmentRepository

[backend/src/modules/students/repositories/enrollment.repository.js#L2](../../../backend/src/modules/students/repositories/enrollment.repository.js#L2) · [PlantUML](plantuml/27-enrollment-repository.puml) · [SVG](svg/27-enrollment-repository.svg) · [PNG](png/27-enrollment-repository.png)

| Thành viên | Dòng | Căn cứ |
|---|---|---|
| `+ getPool : Function` | 4 | `this.getPool = getPool` |
| `+ constructor(getPool)` | 3 | Khởi tạo |
| `+ list(studentId) : Promise` | 7 | async |
| `+ withEnrollmentContext({ yearId, studentId, classroomId }, operation) : Promise` | 19 | async |
| `+ findActiveEnrollments(connection, studentId, yearId, transferDate) : Promise` | 42 | async |
| `+ overlaps(connection, studentId, startDate, lastDate, endDate = null) : Promise<boolean>` | 59 | async |
| `+ hasAffectedAttendance(connection, source, classroomId, startDate, lastDate) : Promise<boolean>` | 72 | async |
| `+ hasLockedAttendance(connection, classroomId, startDate, lastDate) : Promise<boolean>` | 86 | async |
| `+ close(connection, enrollmentId, endDate) : Promise<void>` | 94 | async |
| `+ insert(connection, { studentId, classroomId, startDate, endDate = null }, accountId, source = null) : Promise` | 98 | async |

- `database.js` — this.getPool = getPool (L4)

### StudentRepository

[backend/src/modules/students/repositories/student.repository.js#L3](../../../backend/src/modules/students/repositories/student.repository.js#L3) · [PlantUML](plantuml/28-student-repository.puml) · [SVG](svg/28-student-repository.svg) · [PNG](png/28-student-repository.png)

| Thành viên | Dòng | Căn cứ |
|---|---|---|
| `+ getPool : Function` | 5 | `this.getPool = getPool` |
| `+ constructor(getPool)` | 4 | Khởi tạo |
| `+ list({ yearId = null, classroomId = null } = {}) : Promise` | 8 | async |
| `+ listForHomeroom({ accountId, classroomId, date }) : Promise` | 35 | async |
| `+ save(student, id) : Promise` | 62 | async |
| `+ remove(id) : Promise<boolean>` | 79 | async |

- `database.js` — this.getPool = getPool (L5)
- `current-year.service.js` — import schoolDay (L1)

### enrollment.routes.js

[backend/src/modules/students/routes/enrollment.routes.js#L6](../../../backend/src/modules/students/routes/enrollment.routes.js#L6) · [PlantUML](plantuml/29-enrollment-routes.puml) · [SVG](svg/29-enrollment-routes.svg) · [PNG](png/29-enrollment-routes.png)

| Thành viên | Dòng | Căn cứ |
|---|---|---|
| `+ enrollmentRouter(service) : Router` | 6 | Khai báo trong mã nguồn |

- `express` — import Router (L2)
- `input.validator.js` — import readId (L3)
- `record.routes.js` — import recordRouter (L4)
- `EnrollmentService` — Truyền đối tượng hoặc hàm gọi lại

### student.routes.js

[backend/src/modules/students/routes/student.routes.js#L14](../../../backend/src/modules/students/routes/student.routes.js#L14) · [PlantUML](plantuml/30-student-routes.puml) · [SVG](svg/30-student-routes.svg) · [PNG](png/30-student-routes.png)

| Thành viên | Dòng | Căn cứ |
|---|---|---|
| `+ studentRouter(service, auth) : Router` | 14 | Khai báo trong mã nguồn |

- `express` — import Router (L2)
- `input.validator.js` — import readId (L3)
- `record.routes.js` — import recordRouter (L4)
- `response.js` — import workbook (L6)
- `export.service.js` — import exportStudents (L7)
- `StudentService` — Truyền đối tượng hoặc hàm gọi lại
- `auth.controller.js` — Truyền đối tượng hoặc hàm gọi lại

### EnrollmentService

[backend/src/modules/students/services/enrollment.service.js#L5](../../../backend/src/modules/students/services/enrollment.service.js#L5) · [PlantUML](plantuml/31-enrollment-service.puml) · [SVG](svg/31-enrollment-service.svg) · [PNG](png/31-enrollment-service.png)

| Thành viên | Dòng | Căn cứ |
|---|---|---|
| `+ repository : EnrollmentRepository` | 7 | `this.repository = repository` |
| `+ constructor(repository)` | 6 | Khởi tạo |
| `+ list(studentId) : Promise` | 10 | Khai báo trong mã nguồn |
| `+ save(studentId, input, accountId, transfer = false) : Promise` | 14 | Khai báo trong mã nguồn |

- `EnrollmentRepository` — this.repository = repository (L7)
- `date.validator.js` — import isValidDate (L2)
- `record-error.js` — import recordError (L3)

### StudentService

[backend/src/modules/students/services/student.service.js#L8](../../../backend/src/modules/students/services/student.service.js#L8) · [PlantUML](plantuml/32-student-service.puml) · [SVG](svg/32-student-service.svg) · [PNG](png/32-student-service.png)

| Thành viên | Dòng | Căn cứ |
|---|---|---|
| `+ repository : StudentRepository` | 10 | `this.repository = repository` |
| `+ constructor(repository)` | 9 | Khởi tạo |
| `+ list(filters) : Promise` | 13 | Khai báo trong mã nguồn |
| `+ listForHomeroom(user, { classroomId, date }) : Promise` | 17 | Khai báo trong mã nguồn |
| `+ save(input, id) : Promise` | 27 | async |
| `+ remove(id) : Promise<void>` | 59 | async |

- `StudentRepository` — this.repository = repository (L10)
- `date.validator.js` — import isValidDate (L2)
- `record-error.js` — import recordError (L3)

## Quản lý giáo viên và phân công chủ nhiệm

### HomeroomRepository

[backend/src/modules/teachers/repositories/homeroom.repository.js#L2](../../../backend/src/modules/teachers/repositories/homeroom.repository.js#L2) · [PlantUML](plantuml/33-homeroom-repository.puml) · [SVG](svg/33-homeroom-repository.svg) · [PNG](png/33-homeroom-repository.png)

| Thành viên | Dòng | Căn cứ |
|---|---|---|
| `+ getPool : Function` | 4 | `this.getPool = getPool` |
| `+ constructor(getPool)` | 3 | Khởi tạo |
| `+ list(accountId = null) : Promise` | 7 | async |
| `+ withClassroom({ yearId, classroomId, teacherId }, operation) : Promise` | 25 | async |
| `+ listPeriods(connection, classroomId) : Promise` | 49 | async |
| `+ save(connection, { teacherId, classroomId, startDate, endDate }, accountId, previous) : Promise` | 58 | async |

- `database.js` — this.getPool = getPool (L4)

### TeacherRepository

[backend/src/modules/teachers/repositories/teacher.repository.js#L8](../../../backend/src/modules/teachers/repositories/teacher.repository.js#L8) · [PlantUML](plantuml/34-teacher-repository.puml) · [SVG](svg/34-teacher-repository.svg) · [PNG](png/34-teacher-repository.png)

| Thành viên | Dòng | Căn cứ |
|---|---|---|
| `+ getPool : Function` | 10 | `this.getPool = getPool` |
| `+ constructor(getPool)` | 9 | Khởi tạo |
| `+ list() : Promise` | 13 | async |
| `+ save({ code, name, email, phone }, id) : Promise` | 18 | async |
| `+ remove(id) : Promise` | 34 | async |

- `database.js` — this.getPool = getPool (L10)

### homeroom.routes.js

[backend/src/modules/teachers/routes/homeroom.routes.js#L4](../../../backend/src/modules/teachers/routes/homeroom.routes.js#L4) · [PlantUML](plantuml/35-homeroom-routes.puml) · [SVG](svg/35-homeroom-routes.svg) · [PNG](png/35-homeroom-routes.png)

| Thành viên | Dòng | Căn cứ |
|---|---|---|
| `+ homeroomRouter(service, auth) : Router` | 4 | Khai báo trong mã nguồn |

- `express` — import Router (L2)
- `HomeroomService` — Truyền đối tượng hoặc hàm gọi lại
- `auth.controller.js` — Truyền đối tượng hoặc hàm gọi lại

### teacher.routes.js

[backend/src/modules/teachers/routes/teacher.routes.js#L11](../../../backend/src/modules/teachers/routes/teacher.routes.js#L11) · [PlantUML](plantuml/36-teacher-routes.puml) · [SVG](svg/36-teacher-routes.svg) · [PNG](png/36-teacher-routes.png)

| Thành viên | Dòng | Căn cứ |
|---|---|---|
| `+ teacherRouter(auth) : Router` | 11 | Khai báo trong mã nguồn |

- `express` — import Router (L2)
- `database.js` — import getPool (L3)
- `record.routes.js` — import recordRouter (L4)
- `TeacherRepository` — import TeacherRepository (L5)
- `TeacherService` — import TeacherService (L6)
- `HomeroomRepository` — import HomeroomRepository (L7)
- `HomeroomService` — import HomeroomService (L8)
- `homeroom.routes.js` — import homeroomRouter (L9)
- `auth.controller.js` — Truyền đối tượng hoặc hàm gọi lại

### HomeroomService

[backend/src/modules/teachers/services/homeroom.service.js#L7](../../../backend/src/modules/teachers/services/homeroom.service.js#L7) · [PlantUML](plantuml/37-homeroom-service.puml) · [SVG](svg/37-homeroom-service.svg) · [PNG](png/37-homeroom-service.png)

| Thành viên | Dòng | Căn cứ |
|---|---|---|
| `+ repository : HomeroomRepository` | 9 | `this.repository = repository` |
| `+ constructor(repository)` | 8 | Khởi tạo |
| `+ list(user) : Promise` | 12 | Khai báo trong mã nguồn |
| `+ save(input, accountId, sourceId = null) : Promise` | 18 | Khai báo trong mã nguồn |

- `HomeroomRepository` — this.repository = repository (L9)
- `date.validator.js` — import isValidDate (L2)
- `record-error.js` — import recordError (L3)

### TeacherService

[backend/src/modules/teachers/services/teacher.service.js#L12](../../../backend/src/modules/teachers/services/teacher.service.js#L12) · [PlantUML](plantuml/38-teacher-service.puml) · [SVG](svg/38-teacher-service.svg) · [PNG](png/38-teacher-service.png)

| Thành viên | Dòng | Căn cứ |
|---|---|---|
| `+ repository : TeacherRepository` | 14 | `this.repository = repository` |
| `+ constructor(repository)` | 13 | Khởi tạo |
| `+ list() : Promise` | 17 | Khai báo trong mã nguồn |
| `+ save(input, id) : Promise` | 21 | async |
| `+ remove(id) : Promise<void>` | 45 | async |

- `TeacherRepository` — this.repository = repository (L14)
- `record-error.js` — import recordError (L2)

## Quản lý điểm danh

### attendance.controller.js

[backend/src/modules/attendance/controllers/attendance.controller.js#L4](../../../backend/src/modules/attendance/controllers/attendance.controller.js#L4) · [PlantUML](plantuml/39-attendance-controller.puml) · [SVG](svg/39-attendance-controller.svg) · [PNG](png/39-attendance-controller.png)

| Thành viên | Dòng | Căn cứ |
|---|---|---|
| `+ createAttendanceController(service) : Function` | 4 | Khai báo trong mã nguồn |
| `[handler] handle(operation, write = false) : Function` | 5 | Hàm được trả về |

- `input.validator.js` — import readId (L2)
- `AttendanceService` — Truyền đối tượng hoặc hàm gọi lại

### AttendanceRepository

[backend/src/modules/attendance/repositories/attendance.repository.js#L2](../../../backend/src/modules/attendance/repositories/attendance.repository.js#L2) · [PlantUML](plantuml/40-attendance-repository.puml) · [SVG](svg/40-attendance-repository.svg) · [PNG](png/40-attendance-repository.png)

| Thành viên | Dòng | Căn cứ |
|---|---|---|
| `+ getPool : Function` | 4 | `this.getPool = getPool` |
| `+ constructor(getPool)` | 3 | Khởi tạo |
| `+ findScope({ accountId, classroomId, date, period, today }, connection = this.getPool()) : Promise` | 7 | async |
| `+ withScope(scope, operation) : Promise` | 49 | async |
| `+ createSession(connection, { classroomId, date, period }) : Promise` | 71 | async |
| `+ setSessionStatus(connection, sessionId, status) : Promise<void>` | 78 | async |
| `+ writeResult(connection, sessionId, classroomId, student, status, note) : Promise<void>` | 82 | async |
| `+ countResults(connection, sessionId) : Promise<number>` | 90 | async |
| `+ log(connection, accountId, sessionId, action, before, after) : Promise<void>` | 96 | async |
| `+ listHistory(sessionId) : Promise` | 104 | async |

- `database.js` — this.getPool = getPool (L4)

### attendance.routes.js

[backend/src/modules/attendance/routes/attendance.routes.js#L5](../../../backend/src/modules/attendance/routes/attendance.routes.js#L5) · [PlantUML](plantuml/41-attendance-routes.puml) · [SVG](svg/41-attendance-routes.svg) · [PNG](png/41-attendance-routes.png)

| Thành viên | Dòng | Căn cứ |
|---|---|---|
| `+ attendanceRouter(service, auth) : Router` | 5 | Khai báo trong mã nguồn |

- `express` — import Router (L2)
- `attendance.controller.js` — import createAttendanceController (L3)
- `auth.controller.js` — Truyền đối tượng hoặc hàm gọi lại

### AttendanceService

[backend/src/modules/attendance/services/attendance.service.js#L21](../../../backend/src/modules/attendance/services/attendance.service.js#L21) · [PlantUML](plantuml/42-attendance-service.puml) · [SVG](svg/42-attendance-service.svg) · [PNG](png/42-attendance-service.png)

| Thành viên | Dòng | Căn cứ |
|---|---|---|
| `+ repository : AttendanceRepository` | 23 | `this.repository = repository` |
| `+ constructor(repository)` | 22 | Khởi tạo |
| `+ scopeFor(user, { classroomId, date, period }) : Object` | 26 | Khai báo trong mã nguồn |
| `+ requireScope(user, data)` | 35 | Khai báo trong mã nguồn |
| `+ findScope(user, input) : Promise` | 41 | async |
| `+ listHistory(user, input) : Promise` | 46 | async |
| `+ mutate(user, input, operation) : Promise` | 51 | Khai báo trong mã nguồn |
| `+ save(user, input) : Promise` | 61 | Khai báo trong mã nguồn |
| `+ lock(user, input) : Promise` | 102 | Khai báo trong mã nguồn |
| `+ unlock(user, input) : Promise` | 121 | Khai báo trong mã nguồn |

- `AttendanceRepository` — this.repository = repository (L23)
- `date.validator.js` — import isValidDate (L2)
- `record-error.js` — import recordError (L3)

### useNavigationGuard.js

[frontend/src/hooks/useNavigationGuard.js#L13](../../../frontend/src/hooks/useNavigationGuard.js#L13) · [PlantUML](plantuml/43-use-navigation-guard.puml) · [SVG](svg/43-use-navigation-guard.svg) · [PNG](png/43-use-navigation-guard.png)

| Thành viên | Dòng | Căn cứ |
|---|---|---|
| `+ useNavigationGuard(panel)` | 13 | Khai báo trong mã nguồn |

- `react` — import useEffect (L1)
- `AttendancePanel.jsx` — HTTP hoặc tham chiếu giao diện

## Theo dõi tổng quan, thống kê và báo cáo

### DashboardRepository

[backend/src/modules/dashboard/repositories/dashboard.repository.js#L10](../../../backend/src/modules/dashboard/repositories/dashboard.repository.js#L10) · [PlantUML](plantuml/44-dashboard-repository.puml) · [SVG](svg/44-dashboard-repository.svg) · [PNG](png/44-dashboard-repository.png)

| Thành viên | Dòng | Căn cứ |
|---|---|---|
| `+ getPool : Function` | 12 | `this.getPool = getPool` |
| `+ classrooms : ClassroomRepository` | 13 | `this.classrooms = classrooms` |
| `+ constructor(getPool, classrooms)` | 11 | Khởi tạo |
| `+ findOverview(today) : Promise` | 16 | async |

- `database.js` — this.getPool = getPool (L12)
- `ClassroomRepository` — this.classrooms = classrooms (L13)

### dashboard.routes.js

[backend/src/modules/dashboard/routes/dashboard.routes.js#L4](../../../backend/src/modules/dashboard/routes/dashboard.routes.js#L4) · [PlantUML](plantuml/45-dashboard-routes.puml) · [SVG](svg/45-dashboard-routes.svg) · [PNG](png/45-dashboard-routes.png)

| Thành viên | Dòng | Căn cứ |
|---|---|---|
| `+ dashboardRouter(auth, dashboard, notifications) : Router` | 4 | Khai báo trong mã nguồn |

- `express` — import Router (L2)
- `DashboardService` — Truyền đối tượng hoặc hàm gọi lại
- `NotificationService` — Truyền đối tượng hoặc hàm gọi lại
- `auth.controller.js` — Truyền đối tượng hoặc hàm gọi lại

### DashboardService

[backend/src/modules/dashboard/services/dashboard.service.js#L14](../../../backend/src/modules/dashboard/services/dashboard.service.js#L14) · [PlantUML](plantuml/46-dashboard-service.puml) · [SVG](svg/46-dashboard-service.svg) · [PNG](png/46-dashboard-service.png)

| Thành viên | Dòng | Căn cứ |
|---|---|---|
| `+ repository : DashboardRepository` | 16 | `this.repository = repository` |
| `+ constructor(repository)` | 15 | Khởi tạo |
| `+ overview(today = schoolDate.format(new Date())) : Promise<Object>` | 19 | async |

- `DashboardRepository` — this.repository = repository (L16)

### export.service.js

[backend/src/modules/excel/services/export.service.js#L6](../../../backend/src/modules/excel/services/export.service.js#L6) · [PlantUML](plantuml/47-export-service.puml) · [SVG](svg/47-export-service.svg) · [PNG](png/47-export-service.png)

| Thành viên | Dòng | Căn cứ |
|---|---|---|
| `+ sheet(book, title, headers, rows)` | 6 | Khai báo trong mã nguồn |
| `+ exportReport(data)` | 19 | Khai báo trong mã nguồn |
| `+ exportHomeroom(classrooms, { yearId, date, grade = '', status = '', search = '' }) : Promise` | 32 | async |
| `+ exportStudents(service, filters, search = '', status = '') : Promise` | 74 | async |

- `record-error.js` — import recordError (L2)
- `date.validator.js` — import isValidDate (L3)
- `exceljs` — import ExcelJS (L4)
- `ClassroomRepository` — Truyền đối tượng hoặc hàm gọi lại
- `StudentService` — Truyền đối tượng hoặc hàm gọi lại

### NotificationRepository

[backend/src/modules/notifications/repositories/notification.repository.js#L2](../../../backend/src/modules/notifications/repositories/notification.repository.js#L2) · [PlantUML](plantuml/48-notification-repository.puml) · [SVG](svg/48-notification-repository.svg) · [PNG](png/48-notification-repository.png)

| Thành viên | Dòng | Căn cứ |
|---|---|---|
| `+ getPool : Function` | 3 | `this.getPool = getPool` |
| `+ constructor(getPool)` | 3 | Khởi tạo |
| `+ profile(accountId) : Promise` | 5 | async |
| `+ reminders(today, accountId) : Promise` | 12 | async |

- `database.js` — this.getPool = getPool (L3)

### NotificationService

[backend/src/modules/notifications/services/notification.service.js#L4](../../../backend/src/modules/notifications/services/notification.service.js#L4) · [PlantUML](plantuml/49-notification-service.puml) · [SVG](svg/49-notification-service.svg) · [PNG](png/49-notification-service.png)

| Thành viên | Dòng | Căn cứ |
|---|---|---|
| `+ repository : NotificationRepository` | 6 | `this.repository = repository` |
| `+ dashboard : DashboardService` | 7 | `this.dashboard = dashboard` |
| `+ constructor(repository, dashboard)` | 5 | Khởi tạo |
| `+ header(user, today = schoolDate.format(new Date())) : Promise<Object>` | 10 | async |

- `NotificationRepository` — this.repository = repository (L6)
- `DashboardService` — this.dashboard = dashboard (L7)

### ReportRepository

[backend/src/modules/reports/repositories/report.repository.js#L2](../../../backend/src/modules/reports/repositories/report.repository.js#L2) · [PlantUML](plantuml/50-report-repository.puml) · [SVG](svg/50-report-repository.svg) · [PNG](png/50-report-repository.png)

| Thành viên | Dòng | Căn cứ |
|---|---|---|
| `+ pool : Function` | 3 | `this.pool = pool` |
| `+ constructor(pool)` | 3 | Khởi tạo |
| `+ options(actor) : Promise<Object>` | 5 | async |
| `+ records(actor, year, grade, classroom, from, to) : Promise` | 21 | async |

- `database.js` — this.pool = pool (L3)

### report.routes.js

[backend/src/modules/reports/routes/report.routes.js#L6](../../../backend/src/modules/reports/routes/report.routes.js#L6) · [PlantUML](plantuml/51-report-routes.puml) · [SVG](svg/51-report-routes.svg) · [PNG](png/51-report-routes.png)

| Thành viên | Dòng | Căn cứ |
|---|---|---|
| `+ reportRouter(reports) : Router` | 6 | Khai báo trong mã nguồn |

- `express` — import Router (L2)
- `response.js` — import handle (L3)
- `export.service.js` — import exportReport (L4)
- `ReportService` — Truyền đối tượng hoặc hàm gọi lại

### ReportService

[backend/src/modules/reports/services/report.service.js#L24](../../../backend/src/modules/reports/services/report.service.js#L24) · [PlantUML](plantuml/52-report-service.puml) · [SVG](svg/52-report-service.svg) · [PNG](png/52-report-service.png)

| Thành viên | Dòng | Căn cứ |
|---|---|---|
| `+ repository : ReportRepository` | 25 | `this.repository = repository` |
| `+ constructor(repository)` | 25 | Khởi tạo |
| `+ actor(user)` | 27 | Khai báo trong mã nguồn |
| `+ options(user) : Promise<Object>` | 33 | Khai báo trong mã nguồn |
| `+ report(user, query) : Promise<Object>` | 35 | async |

- `ReportRepository` — this.repository = repository (L25)
- `date.validator.js` — import isValidDate (L2)
- `input.validator.js` — import ensure (L4)

## Nhật ký thao tác và nhập dữ liệu

### AuditLogRepository

[backend/src/modules/audit-logs/repositories/audit-log.repository.js#L2](../../../backend/src/modules/audit-logs/repositories/audit-log.repository.js#L2) · [PlantUML](plantuml/53-audit-log-repository.puml) · [SVG](svg/53-audit-log-repository.svg) · [PNG](png/53-audit-log-repository.png)

| Thành viên | Dòng | Căn cứ |
|---|---|---|
| `+ pool : Function` | 3 | `this.pool = pool` |
| `+ constructor(pool)` | 3 | Khởi tạo |
| `+ logs(search, page) : Promise` | 5 | async |

- `database.js` — this.pool = pool (L3)

### audit-log.routes.js

[backend/src/modules/audit-logs/routes/audit-log.routes.js#L6](../../../backend/src/modules/audit-logs/routes/audit-log.routes.js#L6) · [PlantUML](plantuml/54-audit-log-routes.puml) · [SVG](svg/54-audit-log-routes.svg) · [PNG](png/54-audit-log-routes.png)

| Thành viên | Dòng | Căn cứ |
|---|---|---|
| `+ auditRouter(repository) : Router` | 6 | Khai báo trong mã nguồn |

- `express` — import Router (L2)
- `input.validator.js` — import positive (L3)
- `response.js` — import handle (L4)
- `AuditLogRepository` — Truyền đối tượng hoặc hàm gọi lại

### import.routes.js

[backend/src/modules/excel/routes/import.routes.js#L6](../../../backend/src/modules/excel/routes/import.routes.js#L6) · [PlantUML](plantuml/55-import-routes.puml) · [SVG](svg/55-import-routes.svg) · [PNG](png/55-import-routes.png)

| Thành viên | Dòng | Căn cứ |
|---|---|---|
| `+ importRouter(permissions) : Router` | 6 | Khai báo trong mã nguồn |

- `express` — import express (L2)
- `response.js` — import handle (L3)
- `import.service.js` — import template (L4)

### import.service.js

[backend/src/modules/excel/services/import.service.js#L23](../../../backend/src/modules/excel/services/import.service.js#L23) · [PlantUML](plantuml/56-import-service.puml) · [SVG](svg/56-import-service.svg) · [PNG](png/56-import-service.png)

| Thành viên | Dòng | Căn cứ |
|---|---|---|
| `~ layout(kind)` | 23 | Khai báo trong mã nguồn |
| `+ template(kind)` | 28 | Khai báo trong mã nguồn |
| `~ readRows(spec, buffer) : Promise` | 38 | async |
| `+ importWorkbook(permissions, actor, kind, buffer, save) : Promise` | 75 | async |

- `export.service.js` — import sheet (L2)
- `exceljs` — import ExcelJS (L3)
- `StudentService` — import StudentService (L4)
- `TeacherService` — import TeacherService (L5)
- `input.validator.js` — import ensure (L6)
- `PermissionRepository` — Truyền đối tượng hoặc hàm gọi lại

## Thành phần dùng chung

### database.js

[backend/src/config/database.js#L7](../../../backend/src/config/database.js#L7) · [PlantUML](plantuml/57-database.puml) · [SVG](svg/57-database.svg) · [PNG](png/57-database.png)

| Thành viên | Dòng | Căn cứ |
|---|---|---|
| `~ pool` | 7 | Biến phạm vi module |
| `+ getPool() : Pool` | 9 | Khai báo trong mã nguồn |

- `mysql2/promise` — import mysql (L1)
- `dotenv` — import dotenv (L2)

### health.controller.js

[backend/src/modules/health/controllers/health.controller.js#L1](../../../backend/src/modules/health/controllers/health.controller.js#L1) · [PlantUML](plantuml/58-health-controller.puml) · [SVG](svg/58-health-controller.svg) · [PNG](png/58-health-controller.png)

| Thành viên | Dòng | Căn cứ |
|---|---|---|
| `+ getHealth(req, res) : void` | 1 | Khai báo trong mã nguồn |



### health.routes.js

[backend/src/modules/health/routes/health.routes.js#L4](../../../backend/src/modules/health/routes/health.routes.js#L4) · [PlantUML](plantuml/59-health-routes.puml) · [SVG](svg/59-health-routes.svg) · [PNG](png/59-health-routes.png)

| Thành viên | Dòng | Căn cứ |
|---|---|---|
| `+ router : Router` | 4 | Biến phạm vi module |

- `express` — import Router (L1)
- `health.controller.js` — import getHealth (L2)

### management.routes.js

[backend/src/modules/management.routes.js#L11](../../../backend/src/modules/management.routes.js#L11) · [PlantUML](plantuml/60-management-routes.puml) · [SVG](svg/60-management-routes.svg) · [PNG](png/60-management-routes.png)

| Thành viên | Dòng | Căn cứ |
|---|---|---|
| `+ managementRouter({ auth, classrooms, accounts, reports, permissions, logs, currentYear }) : Router` | 11 | Khai báo trong mã nguồn |

- `response.js` — import workbook (L2)
- `export.service.js` — import exportHomeroom (L3)
- `express` — import Router (L4)
- `account.routes.js` — import accountRouter (L5)
- `report.routes.js` — import reportRouter (L6)
- `import.routes.js` — import importRouter (L7)
- `audit-log.routes.js` — import auditRouter (L8)
- `current-year.routes.js` — import currentYearRouter (L9)
- `auth.controller.js` — Truyền đối tượng hoặc hàm gọi lại
- `ClassroomRepository` — Truyền đối tượng hoặc hàm gọi lại

### record-error.js

[backend/src/shared/errors/record-error.js#L1](../../../backend/src/shared/errors/record-error.js#L1) · [PlantUML](plantuml/61-record-error.puml) · [SVG](svg/61-record-error.svg) · [PNG](png/61-record-error.png)

| Thành viên | Dòng | Căn cứ |
|---|---|---|
| `+ recordError(status, message)` | 1 | Khai báo trong mã nguồn |



### record.routes.js

[backend/src/shared/http/record.routes.js#L5](../../../backend/src/shared/http/record.routes.js#L5) · [PlantUML](plantuml/62-record-routes.puml) · [SVG](svg/62-record-routes.svg) · [PNG](png/62-record-routes.png)

| Thành viên | Dòng | Căn cứ |
|---|---|---|
| `+ recordRouter(path, service, { createOnly = false, listFilters, actorAware = false } = {}) : Router` | 5 | Khai báo trong mã nguồn |

- `express` — import Router (L2)
- `input.validator.js` — import readId (L3)

### response.js

[backend/src/shared/http/response.js#L2](../../../backend/src/shared/http/response.js#L2) · [PlantUML](plantuml/63-response.puml) · [SVG](svg/63-response.svg) · [PNG](png/63-response.png)

| Thành viên | Dòng | Căn cứ |
|---|---|---|
| `+ handle(action) : Function` | 2 | Khai báo trong mã nguồn |
| `+ workbook(action) : Function` | 4 | Khai báo trong mã nguồn |



### date.validator.js

[backend/src/shared/validators/date.validator.js#L2](../../../backend/src/shared/validators/date.validator.js#L2) · [PlantUML](plantuml/64-date-validator.puml) · [SVG](svg/64-date-validator.svg) · [PNG](png/64-date-validator.png)

| Thành viên | Dòng | Căn cứ |
|---|---|---|
| `+ isValidDate(value)` | 2 | Khai báo trong mã nguồn |



### input.validator.js

[backend/src/shared/validators/input.validator.js#L4](../../../backend/src/shared/validators/input.validator.js#L4) · [PlantUML](plantuml/65-input-validator.puml) · [SVG](svg/65-input-validator.svg) · [PNG](png/65-input-validator.png)

| Thành viên | Dòng | Căn cứ |
|---|---|---|
| `+ ensure(ok, message, status = 400) : void` | 4 | Khai báo trong mã nguồn |
| `+ positive(value) : number` | 8 | Khai báo trong mã nguồn |
| `+ readId(value) : number` | 13 | Khai báo trong mã nguồn |

- `record-error.js` — import recordError (L2)

### management.js

[frontend/src/api/management.js#L3](../../../frontend/src/api/management.js#L3) · [PlantUML](plantuml/66-management.puml) · [SVG](svg/66-management.svg) · [PNG](png/66-management.png)

| Thành viên | Dòng | Căn cứ |
|---|---|---|
| `+ request(path, method = 'GET', data, filename, signal) : Promise` | 3 | async |

- `management.routes.js` — HTTP hoặc tham chiếu giao diện

### school-records.js

[frontend/src/api/school-records.js#L3](../../../frontend/src/api/school-records.js#L3) · [PlantUML](plantuml/67-school-records.puml) · [SVG](svg/67-school-records.svg) · [PNG](png/67-school-records.png)

| Thành viên | Dòng | Căn cứ |
|---|---|---|
| `+ requestSchoolRecords(path, { signal, method = 'GET', body, filename } = {}) : Promise` | 3 | async |
| `+ listHomeroomStudents(classroomId, date, signal)` | 23 | Khai báo trong mã nguồn |
| `+ getAttendanceScope(classroomId, date, period, signal)` | 28 | Khai báo trong mã nguồn |
| `+ getAttendanceHistory(scope, signal)` | 33 | Khai báo trong mã nguồn |
| `+ updateAttendance(action, scope, entries)` | 37 | Khai báo trong mã nguồn |

- `student.routes.js` — HTTP hoặc tham chiếu giao diện
- `enrollment.routes.js` — HTTP hoặc tham chiếu giao diện
- `teacher.routes.js` — HTTP hoặc tham chiếu giao diện
- `attendance.routes.js` — HTTP hoặc tham chiếu giao diện
- `permission.routes.js` — HTTP hoặc tham chiếu giao diện
- `academics.routes.js` — HTTP hoặc tham chiếu giao diện
- `dashboard.routes.js` — HTTP hoặc tham chiếu giao diện

## Các điểm khởi tạo được nhận diện

- [backend/src/app.js#L42](../../../backend/src/app.js#L42) — `new AccountRepository(getPool)`
- [backend/src/app.js#L43](../../../backend/src/app.js#L43) — `new PermissionRepository(getPool)`
- [backend/src/app.js#L44](../../../backend/src/app.js#L44) — `new CurrentYearService(permissions)`
- [backend/src/app.js#L45](../../../backend/src/app.js#L45) — `new AuthService(accounts)`
- [backend/src/app.js#L46](../../../backend/src/app.js#L46) — `new ClassroomRepository(getPool)`
- [backend/src/app.js#L47](../../../backend/src/app.js#L47) — `new DashboardService(new DashboardRepository(getPool, classrooms))`
- [backend/src/app.js#L47](../../../backend/src/app.js#L47) — `new DashboardRepository(getPool, classrooms)`
- [backend/src/app.js#L54](../../../backend/src/app.js#L54) — `new AccountService(permissions, accounts)`
- [backend/src/app.js#L55](../../../backend/src/app.js#L55) — `new ReportService(new ReportRepository(getPool))`
- [backend/src/app.js#L55](../../../backend/src/app.js#L55) — `new ReportRepository(getPool)`
- [backend/src/app.js#L56](../../../backend/src/app.js#L56) — `new AuditLogRepository(getPool)`
- [backend/src/app.js#L60](../../../backend/src/app.js#L60) — `new PermissionService(permissions)`
- [backend/src/app.js#L63](../../../backend/src/app.js#L63) — `new StudentService(new StudentRepository(getPool))`
- [backend/src/app.js#L63](../../../backend/src/app.js#L63) — `new StudentRepository(getPool)`
- [backend/src/app.js#L64](../../../backend/src/app.js#L64) — `new EnrollmentService(new EnrollmentRepository(getPool))`
- [backend/src/app.js#L64](../../../backend/src/app.js#L64) — `new EnrollmentRepository(getPool)`
- [backend/src/app.js#L65](../../../backend/src/app.js#L65) — `new AttendanceService(new AttendanceRepository(getPool))`
- [backend/src/app.js#L65](../../../backend/src/app.js#L65) — `new AttendanceRepository(getPool)`
- [backend/src/app.js#L67](../../../backend/src/app.js#L67) — `new NotificationService(new NotificationRepository(getPool), dashboard)`
- [backend/src/app.js#L67](../../../backend/src/app.js#L67) — `new NotificationRepository(getPool)`
- [backend/src/modules/teachers/routes/teacher.routes.js#L14](../../../backend/src/modules/teachers/routes/teacher.routes.js#L14) — `new TeacherService(new TeacherRepository(getPool))`
- [backend/src/modules/teachers/routes/teacher.routes.js#L14](../../../backend/src/modules/teachers/routes/teacher.routes.js#L14) — `new TeacherRepository(getPool)`
- [backend/src/modules/teachers/routes/teacher.routes.js#L15](../../../backend/src/modules/teachers/routes/teacher.routes.js#L15) — `new HomeroomService(new HomeroomRepository(getPool))`
- [backend/src/modules/teachers/routes/teacher.routes.js#L15](../../../backend/src/modules/teachers/routes/teacher.routes.js#L15) — `new HomeroomRepository(getPool)`
- [backend/src/modules/academics/routes/academic-year.routes.js#L8](../../../backend/src/modules/academics/routes/academic-year.routes.js#L8) — `new AcademicYearRepository(getPool)`
- [backend/src/modules/academics/routes/academic-year.routes.js#L9](../../../backend/src/modules/academics/routes/academic-year.routes.js#L9) — `new AcademicYearService(repository)`
- [backend/src/modules/academics/routes/academics.routes.js#L17](../../../backend/src/modules/academics/routes/academics.routes.js#L17) — `new ClassroomService(classrooms)`
- [backend/src/modules/academics/routes/academics.routes.js#L24](../../../backend/src/modules/academics/routes/academics.routes.js#L24) — `new SemesterService(new SemesterRepository(getPool))`
- [backend/src/modules/academics/routes/academics.routes.js#L24](../../../backend/src/modules/academics/routes/academics.routes.js#L24) — `new SemesterRepository(getPool)`
- [backend/src/modules/academics/routes/academics.routes.js#L25](../../../backend/src/modules/academics/routes/academics.routes.js#L25) — `new ClassroomService(classrooms)`
- [backend/src/modules/academics/repositories/academic-year.repository.js#L7](../../../backend/src/modules/academics/repositories/academic-year.repository.js#L7) — `new PermissionRepository(getPool)`
- [backend/src/modules/academics/repositories/academic-year.repository.js#L8](../../../backend/src/modules/academics/repositories/academic-year.repository.js#L8) — `new CurrentYearService(this.admin)`
- [backend/src/modules/academics/repositories/classroom.repository.js#L9](../../../backend/src/modules/academics/repositories/classroom.repository.js#L9) — `new PermissionRepository(getPool)`
- [backend/src/modules/accounts/services/account.service.js#L20](../../../backend/src/modules/accounts/services/account.service.js#L20) — `new AuthService(accounts)`
