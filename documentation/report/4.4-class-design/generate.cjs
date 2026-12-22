// Node 24: node --expose-internals documentation/report/4.4-class-design/generate.cjs
// Read static syntax only. No application import, environment loader, connection or HTTP request.
const fs=require('node:fs'), path=require('node:path'), {spawnSync}=require('node:child_process')
let acorn
try { acorn=require('acorn') } catch {
  try { acorn=require('internal/deps/acorn/acorn/dist/acorn') }
  catch { throw Error('Cần Node 24 với --expose-internals hoặc Acorn 8 đã có sẵn.') }
}
const root=path.resolve(__dirname,'../../..'), d4=__dirname, d5=path.resolve(d4,'../4.5-class-diagram')
const read=f=>fs.readFileSync(path.resolve(root,f),'utf8')
const write=(d,f,s)=>fs.writeFileSync(path.join(d,f),s.trimEnd()+'\n','utf8')
const umlDir='plantuml', q=String.fromCharCode(96), code=x=>q+x+q
const jar=process.env.PLANTUML_JAR||path.join(require('node:os').tmpdir(),'project1-uml-1.2025.4.jar')
if(!fs.existsSync(jar))throw Error('Đặt PLANTUML_JAR trỏ đến tệp JAR cục bộ.')
const titles=[...read('documentation/report/4.3-package-design/report.md').matchAll(/^### 4\.3\.\d+ (.+)$/gm)].map(m=>m[1].trim())
if(titles.length!==8)throw Error('Cần 8 nhóm của mục 4.3.')
const uses=['UC01–UC11','UC01, UC02','UC03','UC04, UC05','UC06, UC07','UC08','UC09','UC10, UC11','Dùng chung']
const group={auth:1,accounts:1,academics:2,students:3,teachers:4,attendance:5,dashboard:6,notifications:6,reports:6,'audit-logs':7,excel:7}
const notes={
AuthService:'Đối chiếu thông tin đăng nhập với tài khoản đang hoạt động và kiểm tra mật khẩu đã băm.',
AccountService:'Cấp, sửa, khóa tài khoản và đổi mật khẩu. Phối hợp kiểm tra thông tin xác thực, thu hồi phiên và ghi nhật ký.',
PermissionService:'Đối chiếu quyền trước khi cập nhật, kiểm tra quyền phụ thuộc và bảo đảm còn quản trị viên hoạt động khi đổi vai trò.',
AccountRepository:'Tìm tài khoản theo tên đăng nhập hoặc tra lại tài khoản đang hoạt động theo mã của phiên.',
PermissionRepository:'Đọc quyền và vai trò, khóa dữ liệu quản trị trong giao dịch, cập nhật quyền và ghi nhật ký.',
AcademicYearService:'Kiểm tra mã và lịch năm học, tính khoảng thời gian hai học kỳ nếu được chọn, chuyển dữ liệu cho thao tác lưu.',
AcademicYearRepository:'Kiểm tra lịch giao nhau, ràng buộc sửa và xóa. Ghi năm, học kỳ và các lớp sao chép trong cùng giao dịch.',
CurrentYearService:'Đối chiếu ngày hiện tại với các năm học, đồng bộ cờ hiện hành và xử lý lựa chọn của quản trị viên.',
SemesterService:'Kiểm tra số học kỳ, ngày đầu và cuối, phạm vi năm và thứ tự giữa hai học kỳ.',
SemesterRepository:'Khóa năm học khi ghi, đọc và cập nhật các học kỳ thuộc năm đã chọn.',
ClassroomService:'Kiểm tra thông tin lớp, chuẩn hóa yêu cầu tra cứu theo ngày, lưu và xóa lớp học.',
ClassroomRepository:'Tổng hợp sĩ số, giáo viên phụ trách và chi tiết lớp theo ngày. Kiểm tra ràng buộc trước khi sửa hoặc xóa lớp.',
StudentService:'Chuẩn hóa hồ sơ học sinh, kiểm tra mã, ngày sinh và dữ liệu cá nhân. Giới hạn tra cứu theo lớp chủ nhiệm.',
StudentRepository:'Lọc học sinh theo hồ sơ và lịch sử lớp. Đối chiếu phân công của giáo viên khi lấy danh sách theo ngày.',
EnrollmentService:'Kiểm tra thời gian học, lớp nguồn và đích, phát hiện các buổi điểm danh bị ảnh hưởng trước khi chuyển lớp.',
EnrollmentRepository:'Khóa dữ liệu trong giao dịch xếp lớp, kiểm tra chồng thời gian, đóng giai đoạn cũ và ghi lần xếp mới cùng nhật ký.',
TeacherService:'Kiểm tra mã, họ tên, email và điện thoại trước khi chuyển yêu cầu lưu hồ sơ giáo viên.',
TeacherRepository:'Tra cứu giáo viên và tài khoản liên kết. Ghi hồ sơ và kiểm tra ràng buộc khi xóa.',
HomeroomService:'Xác định phạm vi tra cứu theo vai trò, kiểm tra khoảng phân công và thời điểm thay giáo viên.',
HomeroomRepository:'Khóa lớp và giáo viên, đọc các giai đoạn phân công, lưu lịch sử thay người cùng nhật ký.',
AttendanceService:'Xác định quyền theo ngày và lớp, kiểm tra dữ liệu cũ để phát hiện xung đột, điều phối lưu, chốt, mở khóa và tra cứu lịch sử.',
AttendanceRepository:'Đọc danh sách đúng ngày học, quản lý giao dịch của buổi, ghi kết quả từng học sinh, trạng thái buổi và lịch sử thay đổi.',
DashboardService:'Tổng hợp chỉ số toàn trường, tiến độ điểm danh và công việc cần xử lý theo ngày.',
DashboardRepository:'Đọc dữ liệu tổng quan trong cùng kết nối và dùng lại truy vấn danh sách lớp theo ngày.',
NotificationService:'Kết hợp hồ sơ, buổi chưa hoàn tất và công việc quản trị theo vai trò của người đang đăng nhập.',
NotificationRepository:'Lấy hồ sơ của tài khoản và tìm các buổi cần nhắc theo phạm vi phân công.',
ReportService:'Xác định phạm vi người xem, kiểm tra bộ lọc, tổng hợp kết quả theo học sinh, lớp và khối.',
ReportRepository:'Truy vấn lớp, học kỳ và kết quả buổi đã chốt trong khoảng ngày, giới hạn theo phân công khi cần.',
AuditLogRepository:'Nối nhật ký với tài khoản, tìm theo từ khóa và trả dữ liệu phân trang kèm thay đổi trước, sau.',
'auth.controller.js':'Tiếp nhận đăng nhập, đăng xuất và cung cấp middleware kiểm tra nguồn yêu cầu, phiên, vai trò và quyền.',
'academic-year.controller.js':'Tiếp nhận dữ liệu HTTP, chuyển mã năm và thông tin người thao tác cho dịch vụ, trả mã trạng thái cùng kết quả.',
'attendance.controller.js':'Tạo hàm xử lý theo tên nghiệp vụ, đọc phạm vi từ truy vấn hoặc nội dung yêu cầu và bổ sung các cờ quyền cho giao diện.',
'health.controller.js':'Trả thông tin kiểm tra hoạt động HTTP. Kết quả này không xác nhận MySQL đang sẵn sàng.',
'database.js':'Khởi tạo nhóm kết nối mysql2/promise khi có yêu cầu đầu tiên và trả lại nhóm kết nối dùng chung.',
'session.service.js':'Tạo mã phiên, lưu giá trị băm, tra cứu hạn sử dụng và thu hồi một hoặc toàn bộ phiên.',
'import.service.js':'Đọc và kiểm tra tệp bằng ExcelJS, kiểm tra từng hồ sơ, đối chiếu mã trùng và thực thi SQL chèn dữ liệu trong giao dịch quản trị.',
'export.service.js':'Tạo trang tính và xuất danh sách học sinh, phân công hoặc báo cáo từ dữ liệu đã lọc.',
'classroom-export.service.js':'Lọc danh sách lớp theo các tiêu chí trên màn hình và tạo tệp Excel.',
'management.routes.js':'Gắn các router quản trị theo phạm vi quyền, áp dụng kiểm tra phiên trước kiểm tra Admin và phục vụ xuất phân công.',
'record.routes.js':'Tạo router danh mục dùng chung, chuyển yêu cầu cho đối tượng dịch vụ được truyền vào và tôn trọng tùy chọn chỉ tạo mới.',
'auth.js':'Gửi yêu cầu đăng nhập, truy vấn phiên và đăng xuất từ trình duyệt.',
'management.js':'Gửi yêu cầu quản trị, hỗ trợ dữ liệu tệp và tải kết quả Excel.',
'academic-years.js':'Chuyển yêu cầu đọc, lưu và xóa năm học từ giao diện tới API.',
'school-records.js':'Gửi yêu cầu hồ sơ, danh sách học sinh lớp chủ nhiệm, phạm vi buổi, lịch sử và thay đổi điểm danh.',
'useNavigationGuard.js':'Kiểm tra thay đổi chưa lưu qua tham chiếu đến bảng điểm danh khi chuyển trang hoặc di chuyển trong lịch sử trình duyệt.',
'date.validator.js':'Kiểm tra tính hợp lệ của ngày theo định dạng được máy chủ chấp nhận.',
'input.validator.js':'Kiểm tra điều kiện đầu vào, đọc mã định danh và số nguyên dương.',
'record-error.js':'Tạo đối tượng lỗi có trạng thái nghiệp vụ để lớp HTTP xử lý.',
'response.js':'Bao hàm xử lý bất đồng bộ để trả kết quả JSON hoặc tệp bảng tính.',
'auth.service.js':'Cung cấp hàm băm mật khẩu khi tạo tài khoản hoặc thay đổi mật khẩu.',
'current-year.service.js':'Xác định ngày theo giờ Việt Nam và lựa chọn năm học phù hợp từ danh sách.',
}
const routeNotes={
auth:'Đăng ký đăng nhập, tra cứu phiên và đăng xuất với các hàm xác thực.',
account:'Tách đổi mật khẩu cá nhân khỏi nhóm thao tác tài khoản chỉ dành cho Admin.',
permission:'Giới hạn danh sách vai trò, cấu hình quyền và gán vai trò cho quản trị viên.',
academics:'Gắn các router năm, học kỳ và lớp cùng nhánh xem chi tiết và xuất lớp.',
'academic-year':'Khởi tạo dịch vụ, kho dữ liệu và bộ điều khiển cho các thao tác năm học.',
'current-year':'Chuyển yêu cầu chỉ định năm hiện hành cho dịch vụ đồng bộ.',
student:'Phân biệt danh sách lớp chủ nhiệm với hồ sơ toàn trường và yêu cầu xuất Excel.',
enrollment:'Cung cấp lịch sử xếp lớp, tạo lần học và chuyển lớp theo mã học sinh.',
teacher:'Gắn các thao tác hồ sơ giáo viên và router phân công chủ nhiệm.',
homeroom:'Tra cứu theo phiên, giới hạn lập và thay đổi phân công cho Admin.',
attendance:'Kiểm tra quyền từng loại thao tác và gắn tên phương thức với hàm xử lý buổi.',
dashboard:'Tách dữ liệu phần đầu trang theo phiên và tổng quan toàn trường của Admin.',
report:'Dùng cùng kết quả tổng hợp cho bảng chuyên cần và tệp xuất.',
'audit-log':'Gọi trực tiếp kho nhật ký theo từ khóa và số trang.',
import:'Gửi mẫu và nhận tệp nhị phân để kiểm tra hoặc xác nhận lưu.',
health:'Cung cấp điểm kiểm tra hoạt động của máy chủ HTTP.'
}
for(const [k,v] of Object.entries(routeNotes))notes[k+'.routes.js']=v


// Registry for indirect calls and injection. Only the constructor bindings established by the
// composition roots below supply a field type. The AST supplies the fields and signatures.
const wiring=['backend/src/app.js','backend/src/modules/teachers/routes/teacher.routes.js','backend/src/modules/academics/routes/academic-year.routes.js','backend/src/modules/academics/routes/academics.routes.js']
const bound={
 'AcademicYearService.repository':'AcademicYearRepository','ClassroomService.repository':'ClassroomRepository',
 'PermissionService.repository':'PermissionRepository',
 'AccountService.repo':'PermissionRepository','AuthService.accountRepository':'AccountRepository',
 'CurrentYearService.repo':'PermissionRepository','DashboardRepository.classrooms':'ClassroomRepository',
 'NotificationService.dashboard':'DashboardService'
}
const ir={
 'auth.controller.js':'AuthService AccountRepository PermissionRepository CurrentYearService',
 'academic-year.controller.js':'AcademicYearService',
 'attendance.controller.js':'AttendanceService',
 'management.routes.js':'auth.controller.js ClassroomRepository',
 'account.routes.js':'AccountService auth.controller.js',
 'permission.routes.js':'PermissionService auth.controller.js',
 'auth.routes.js':'auth.controller.js',
 'current-year.routes.js':'CurrentYearService',
 'student.routes.js':'StudentService auth.controller.js',
 'enrollment.routes.js':'EnrollmentService',
 'homeroom.routes.js':'HomeroomService auth.controller.js',
 'attendance.routes.js':'auth.controller.js',
 'dashboard.routes.js':'DashboardService NotificationService auth.controller.js',
 'report.routes.js':'ReportService',
 'audit-log.routes.js':'AuditLogRepository',
 'import.service.js':'PermissionRepository',
 'export.service.js':'ClassroomRepository StudentService',
 'classroom-export.service.js':'ClassroomService',
 'teacher.routes.js':'auth.controller.js',
 'academics.routes.js':'auth.controller.js ClassroomRepository',
 'auth.js':'auth.routes.js',
 'academic-years.js':'academic-year.routes.js',
 'management.js':'management.routes.js',
 'school-records.js':'student.routes.js enrollment.routes.js teacher.routes.js attendance.routes.js permission.routes.js academics.routes.js dashboard.routes.js',
 'useNavigationGuard.js':'AttendancePanel.jsx'
}
const internal={'import.service.js':['readRows','layout'],'auth.controller.js':['readSessionId','cookieOptions']}
const modules={},entries={},fields=[],allFiles=[],created=[],proofs={}
function walk(x,f){
 if(!x||typeof x!=='object')return
 if(x.type&&f(x)===false)return
 for(const [k,v] of Object.entries(x))if(!['loc','start','end'].includes(k))walk(v,f)
}
const files=['backend/src/modules','backend/src/shared','backend/src/config','frontend/src/api','frontend/src/hooks']
function scan(dir){
 for(const e of fs.readdirSync(path.join(root,dir),{withFileTypes:true})){
  if(e.name.startsWith('.')||['node_modules','dist','build','coverage','agent','generated'].includes(e.name))continue
  const file=dir+'/'+e.name
  if(e.isDirectory())scan(file)
  if(e.isFile()&&file.endsWith('.js'))allFiles.push(file)
 }
}
files.forEach(scan)
const parse=s=>acorn.parse(s,{ecmaVersion:'latest',locations:true,sourceType:'module'})
const key=x=>x.name||x.value
function infer(fn){
 const out=[]
 function pick(x){
  if(!x)return 'undefined'
  if(x.type==='Literal')return x.value===null?'null':typeof x.value
  if(x.type==='TemplateLiteral')return 'string'
  if(x.type==='ObjectExpression')return 'Object'
  if(x.type==='ArrayExpression')return 'Array'
  if(['ArrowFunctionExpression','FunctionExpression'].includes(x.type))return 'Function'
  if(x.type==='BinaryExpression'&&['===','!==','<','>','<=','>='].includes(x.operator))return 'boolean'
  if(x.type==='CallExpression'&&['String','Number','Boolean'].includes(x.callee.name))return x.callee.name.toLowerCase()
  return ''
 }
 if(fn.body.type==='BlockStatement')walk(fn.body,n=>{
  if(/Function/.test(n.type))return false
  if(n.type==='ReturnStatement')out.push(pick(n.argument))
 })
 else out.push(pick(fn.body))
 const t=!out.length?'void':out.every(v=>v&&v===out[0])?out[0]:''
 return fn.async?'Promise'+(t?'<'+t+'>':''):t
}
for(const file of allFiles.sort()){
 const src=read(file), ast=parse(src), base=path.basename(file),grp=group[file.split('/')[3]]||8
 const text=n=>src.slice(n.start,n.end).replace(/\s+/g,' ').trim()
 const newEntry=(name,line,cls)=>({name,file,grp,line,cls,attrs:[],ops:[],links:new Map(),src,ast})
 const mod=newEntry(base,1,false)
 let owner
 const method=(item,fn,name,mode='+',line=fn.loc.start.line)=>{
  const args=fn.params.map(text).join(', ')
  let type=name==='constructor'?'':infer(fn)
  if(name==='getPool'&&src.includes('mysql.createPool('))type='Pool'
  if(name==='createAttendanceController'&&src.includes('return handle;'))type='Function'
  if(name==='hashPassword'&&src.includes(".join('$')"))type='Promise<string>'
  if(name.endsWith('Router')&&/return router;?/.test(text(fn)))type='Router'
  item.ops.push({name,args,mode,line,type,async:!!fn.async})
 }
 for(const outer of ast.body){
  const exp=outer.type.startsWith('Export'),n=exp?outer.declaration:outer
  if(!n)continue
  if(n.type==='ClassDeclaration'){
   const item=newEntry(n.id.name,n.loc.start.line,true)
   if(entries[item.name])throw Error(item.name)
   entries[item.name]=item
   owner=item
   if(n.superClass)item.parent=text(n.superClass)
   for(const m of n.body.body){
    const name=key(m.key),access=m.key.type==='PrivateIdentifier'?'-':'+'
    if(m.type==='PropertyDefinition'){item.attrs.push({name,line:m.loc.start.line,access});continue}
    method(item,m.value,name,access,m.loc.start.line)
    if(m.kind==='constructor')walk(m.value.body,k=>{
      if(k.type!=='AssignmentExpression'||k.left.object?.type!=='ThisExpression')return
      const name=key(k.left.property),value=text(k.right),line=k.loc.start.line
      const attr={name,value,line,access:k.left.property.type==='PrivateIdentifier'?'-':'+'}
      item.attrs.push(attr)
      if(k.right.type==='NewExpression')attr.target=text(k.right.callee)
    })
   }
  } else if(n.type==='FunctionDeclaration'&&(exp||internal[base]?.includes(n.id.name))){
   method(mod,n,n.id.name,exp?'+':'~')
   if(base.endsWith('controller.js')){
    for(const child of n.body.body){
     if(child.type==='FunctionDeclaration')method(mod,child,child.id.name,'↳')
     if(child.type==='ReturnStatement'&&child.argument?.type==='ObjectExpression'){
      for(const p of child.argument.properties)if(p.method)method(mod,p.value,key(p.key),'↳',p.loc.start.line)
     }
    }
   }
  } else if(n.type==='VariableDeclaration'){
   for(const v of n.declarations){
    if(exp&&/FunctionExpression$/.test(v.init?.type))method(mod,v.init,v.id.name)
    else if(exp||base==='database.js'&&v.id.name==='pool'||base.endsWith('.routes.js')&&v.id.name==='router')
     mod.attrs.push({name:v.id.name,access:exp||src.includes('export default '+v.id.name)?'+':'~',line:v.loc.start.line})
   }
  }
 }
 if(mod.ops.length||mod.attrs.length){
  mod.line=Math.min(...[...mod.ops,...mod.attrs].map(x=>x.line))
  entries[base]=mod
 }
 modules[base]=owner?.name||base
}
const link=(a,b,t,reason)=>{
 if(!a||!b||a.name===b)return
 if(!a.links.has(b)||t!=='..>')a.links.set(b,{t,reason})
}
for(const f of [...new Set(wiring.concat(allFiles))]){
 const src=read(f)
 walk(parse(src),n=>{
  if(n.type==='NewExpression'&&n.callee.name&&entries[n.callee.name]){
    const args=n.arguments.map(a=>src.slice(a.start,a.end))
    created.push({name:n.callee.name,args,file:f,line:n.loc.start.line})
  }
 })
}
for(const a of Object.values(entries)){
 if(!notes[a.name])throw Error('Bổ sung trách nhiệm CRC cho '+a.name)
 if(a.parent)link(a,a.parent,'--|>','extends')
 const ctor=a.ops.find(o=>o.name==='constructor')
 for(const attr of a.attrs){
  if(!a.cls){if(attr.name==='router')attr.type='Router';continue}
  const info=created.filter(e=>e.name===a.name)
  const pos=ctor?.args.split(', ').indexOf(attr.value)
  const targets=info.map(e=>e.args[pos]).filter(Boolean)
  if(!attr.target&&targets.length){
   const candidate=bound[a.name+'.'+attr.name]||a.name.replace(/Service$/,'Repository')
   if(targets.every(t=>t==='getPool'))attr.target='database.js'
   else if(targets.some(t=>t.startsWith('new '+candidate+'('))||bound[a.name+'.'+attr.name])attr.target=candidate
  }
  if(attr.target){
   attr.type=attr.target==='database.js'?'Function':attr.target
   link(a,attr.target,attr.type==='Function'?'..>':'-->', 'this.'+attr.name+' = '+attr.value+' (L'+attr.line+')')
  }
 }
 const ranges=a.ast.body.filter(n=>((n.declaration||n).type==='ClassDeclaration')===a.cls&&n.type!=='ImportDeclaration')
 const used=new Set()
 for(const node of ranges)walk(node,n=>{if(n.type==='Identifier')used.add(n.name)})
 for(const imp of a.ast.body.filter(n=>n.type==='ImportDeclaration')){
  for(const sp of imp.specifiers){
   if(!used.has(sp.local.name))continue
   const base=path.basename(imp.source.value),symbol=sp.imported?.name
   const target=entries[symbol]?.cls?symbol:entries[base]?base:modules[base]||imp.source.value
   link(a,target,'..>','import '+sp.local.name+' (L'+imp.loc.start.line+')')
  }
 }
 for(const b of (ir[a.name]||'').split(' ').filter(Boolean))link(a,b,'..>',a.file.startsWith('frontend')?'HTTP hoặc tham chiếu giao diện':'Truyền đối tượng hoặc hàm gọi lại')
}

// Forward the return kind only for direct delegates whose every return has a verified target.
for(const a of Object.values(entries)){
 if(a.name==='CurrentYearService')link(a,'current-year.service.js','..>','chooseYear, schoolDay')
 if(a.name==='useNavigationGuard.js')a.grp=5
 if(a.name==='auth.js')a.grp=1
 if(['academic-years.js','classroom-export.service.js'].includes(a.name))a.grp=2
 if(a.name==='export.service.js')a.grp=6
}
for(let pass=0;pass<4;pass++)for(const a of Object.values(entries).filter(a=>a.cls)){
 const c=a.ast.body.map(n=>n.declaration||n).find(n=>n.type==='ClassDeclaration')
 for(const m of c.body.body){
  const op=a.ops.find(o=>o.name===key(m.key))
  if(!op||op.type||op.name==='constructor')continue
  const results=[]
  walk(m.value.body,node=>{
   if(/Function/.test(node.type))return false
   if(node.type!=='ReturnStatement')return
   const callee=node.argument?.callee, obj=callee?.object
   let target=obj?.type==='ThisExpression'?a:obj?.object?.type==='ThisExpression'?entries[a.attrs.find(f=>f.name===key(obj.property))?.target]:null
   results.push(target?.ops.find(o=>o.name===callee?.property?.name)?.type)
  })
  if(results.length&&results.every(t=>t===results[0]&&t))op.type=results[0]
 }
}
if(process.argv.includes('--inspect-model')){
for(const a of Object.values(entries))console.log(a.name,a.attrs.map(v=>v.name+'='+v.type).join(','),a.ops.length,[...a.links.keys()].join(','))
process.exit()
}

const byGroup=Object.values(entries).sort((a,b)=>a.grp-b.grp||a.file.localeCompare(b.file))
const slug=s=>s.replace(/\.js$/,'').replace(/([a-z])([A-Z])/g,'$1-$2').replace(/\./g,'-').toLowerCase()
const role=a=>!a.cls?'module':a.name.endsWith('Service')?'service':'repository'
const source=(file,n)=>'['+file+(n?'#L'+n:'')+'](../../../'+file+(n?'#L'+n:'')+')'
const style=(dpi=260,compact=false)=>'@startuml\n'+
'top to bottom direction'+'\nhide circle\nhide empty members\n'+
'skinparam shadowing false\nskinparam backgroundColor white\nskinparam packageStyle folder\nskinparam classAttributeIconSize 0\n'+
'skinparam defaultFontName Arial\nskinparam defaultFontColor Black\nskinparam defaultFontSize '+(compact?14:16)+'\n'+
'skinparam ClassFontSize '+(compact?15:18)+'\nskinparam ClassFontStyle bold\nskinparam stereotypeFontSize 12\n'+
'skinparam ArrowColor #222222\nskinparam ArrowThickness 1.1\nskinparam ClassBackgroundColor #F7F7F7\nskinparam ClassBorderColor #222222\n'+
'skinparam PackageBackgroundColor White\nskinparam PackageBorderColor #222222\nskinparam PackageFontStyle bold\n'+
'skinparam nodesep 20\nskinparam ranksep 27\nskinparam padding 3\nskinparam dpi '+dpi+'\n'
function sig(o){
 return (o.mode==='↳'?'[handler]':o.mode)+' '+o.name+'('+o.args+')'+(o.type?' : '+o.type:'')
}
const field=f=>f.access+' '+f.name+(f.type?' : '+f.type:'')
const alias=a=>'T'+byGroup.indexOf(a)
function box(a,detail,omitType=false){
 const rows=[]
 if(detail!==false){
  for(const f of a.attrs)rows.push(omitType?f.access+" "+f.name:field(f))
  for(const op of a.ops){
   if(detail!==true&&!detail.includes(op.name))continue
   const row=detail===true||op.args.length<=22?sig(op):op.mode+' '+op.name+'(…)'+(op.type?' : '+op.type:'')
   rows.push(row)
  }
 }
 return 'class "'+a.name+'" as '+alias(a)+' <<'+role(a)+'>>'+(!rows.length?'\n':' {\n'+rows.map(x=>'  '+x.replace(/[<>]/g,c=>c==='<'?'<U+003C>':'<U+003E>').replaceAll('{','<U+007B>').replaceAll('}','<U+007D>')).join('\n')+'\n}\n')
}
const outputs=new Map([[d4,new Map()],[d5,new Map()]])
function add(d,key,src){
 const coll=outputs.get(d)
 if(coll.has(key))throw Error(key)
 coll.set(key,src)
}
const intro='Các ký hiệu được đối chiếu với cấu trúc JavaScript. Dấu + chỉ thành viên công khai của lớp hoặc tên được xuất từ module. Dấu - dành cho thành viên riêng của lớp. Ký hiệu ~ đánh dấu khai báo nội bộ của tệp và [handler] đánh dấu hàm do hàm tạo bộ điều khiển cung cấp. Với module, các biến và hàm thuộc phạm vi tệp, không có constructor của lớp.\\n\\n'.replaceAll('\\n','\n')
let report4='## 4.4 Thiết kế chi tiết lớp\n\n'+
'Phần này mô tả '+byGroup.filter(a=>a.cls).length+' lớp JavaScript và '+byGroup.filter(a=>!a.cls).length+' module hỗ trợ các nhóm nghiệp vụ ở mục 4.3. Mỗi thẻ CRC gắn trách nhiệm với thành phần cộng tác. Bên dưới thẻ là chữ ký lấy từ mã nguồn, gồm cả tham số mặc định và tham số tách từ đối tượng. Các thành phần React viết bằng JSX đã được trình bày tại mục 4.3.\n\n'+intro+
'Kiểu sau dấu hai chấm chỉ xuất hiện khi xác định được từ mã. Promise biểu thị kết quả bất đồng bộ chưa xác định được kiểu giá trị bên trong. Kiểu Function ở thuộc tính getPool hoặc pool cho biết đối tượng giữ hàm lấy nhóm kết nối. Kiểu repository của StudentService và TeacherService tương ứng với cấu hình quản lý hồ sơ qua API. Khi kiểm tra dữ liệu Excel, hai dịch vụ nhận đối tượng thay thế có phương thức save (mục 4.5.8). Các hàm băm mật khẩu và chọn năm hiện hành được trình bày ở thẻ module riêng dù nằm cùng tệp với lớp dịch vụ.\n\n'
let map4='# Đối chiếu thiết kế chi tiết lớp\n\nSố dòng được xác định bằng AST. Các liên kết cộng tác gồm cả thư viện, hàm dùng chung, đối tượng truyền vào và điểm cuối HTTP. Vị trí khởi tạo nằm ở cuối tài liệu. Các quan hệ qua router và callback được khai báo trong bảng ir của script.\\n\\n'.replaceAll('\\n','\n')
let index=0,section=0
for(const a of byGroup){
 if(a.grp!==section){
  section=a.grp
  report4+='### 4.4.'+section+' '+(titles[section]||'Các thành phần dùng chung')+'\n\n'
  map4+='## '+(titles[section]||'Thành phần dùng chung')+'\n\n'
 }
 index++
 const filename=String(index).padStart(2,'0')+'-'+slug(a.name)
 a.fileId=filename
 add(d4,filename,style() + box(a,true)+'@enduml')
 const links=[...a.links.keys()].map(code).join(', ')||'Không có cộng tác trực tiếp với lớp nghiệp vụ khác.'
 report4+='#### '+a.name+'\n\n| '+(a.cls?'Tên lớp':'Tên module')+' | Trách nhiệm (Responsibilities) | Thành phần cộng tác (Collaborators) |\n|---|---|---|\n| '+code(a.name)+' | '+notes[a.name]+' | '+links+' |\n\n'+
 '!['+a.name+'](svg/'+filename+'.svg)\n\n*Hình 4.4.'+index+'. Thiết kế '+(a.cls?'lớp ':'module ')+a.name+'*\n\n'
 map4+='### '+a.name+'\n\n'+source(a.file,a.line)+' · [PlantUML](plantuml/'+filename+'.puml) · [SVG](svg/'+filename+'.svg) · [PNG](png/'+filename+'.png)\n\n'+
 '| Thành viên | Dòng | Căn cứ |\n|---|---|---|\n'
 for(const f of a.attrs)map4+='| '+code(field(f))+' | '+f.line+' | '+(f.value?code('this.'+f.name+' = '+f.value):'Biến phạm vi module')+' |\n'
 for(const op of a.ops)map4+='| '+code(sig(op)).replaceAll('|','&#124;')+' | '+op.line+' | '+(op.async?'async':op.name==='constructor'?'Khởi tạo':op.mode==='↳'?'Hàm được trả về':'Khai báo trong mã nguồn')+' |\n'
 map4+='\n'+[...a.links].map(([n,l])=>'- '+code(n)+' — '+l.reason).join('\n')+'\n\n'
}
map4+='## Các điểm khởi tạo được nhận diện\n\n'
for(const n of created)map4+='- '+source(n.file,n.line)+' — '+code('new '+n.name+'('+n.args.join(', ')+')')+'\n'
const paths=[...new Set(byGroup.map(a=>a.file))]
function render(d){
 const out=outputs.get(d)
 for(const sub of ['plantuml','svg','png'])fs.mkdirSync(path.join(d,sub),{recursive:true})
 for(const [name,code] of out)write(d,'plantuml/'+name+'.puml',code)
 function run(args){
  const p=spawnSync('java',['-Djava.awt.headless=true','-DPLANTUML_LIMIT_SIZE=8192','-jar',jar,'-charset','UTF-8','-nbthread','4',...args,...[...out.keys()].map(k=>'plantuml/'+k+'.puml')],{cwd:d,stdio:'inherit',windowsHide:true})
  if(p.error||p.status!==0)throw p.error||Error('PlantUML '+args.join(' '))
 }
 run(['-checkonly'])
 for(const fmt of ['svg','png'])run(['-failfast2','-t'+fmt,'-o','../'+fmt])
 for(const [key,s] of out){
  const svg=fs.readFileSync(path.join(d,'svg',key+'.svg'),'utf8')
  const png=fs.readFileSync(path.join(d,'png',key+'.png'))
  const labels=[...svg.matchAll(/<text\b[^>]*>([^<]+)<\/text>/g)].map(m=>m[1])
  const names=[...s.matchAll(/^class "([^"]+)" as T\d+/gm)].map(m=>m[1])
  if(!names.length||names.some(n=>!labels.includes(n))||labels.some(t=>/^T\d+$|&lt;U\+/.test(t))||png.toString('hex',0,8)!=='89504e470d0a1a0a')throw Error('Kiểm tra ảnh '+key)
 }
 console.log(path.basename(d),out.size,'SVG + PNG')
}
if(!process.argv.includes('--only45')){
 render(d4)
 write(d4,'report.md',report4)
 write(d4,'source-mapping.md',map4)
}


// The group definitions control emphasis, not declarations. A stale name or member is an error.
const view=[
'',
'auth.js:login auth.routes.js:createAuthRouter auth.controller.js:login,requireSession,requireAdmin session.service.js:startSession,endSession AuthService:verifyCredentials AccountRepository:findByUsername,findActiveById account.routes.js:accountRouter AccountService:change,update permission.routes.js:permissionRouter PermissionService:updatePermissions,assignRole PermissionRepository:withAdminLock,listEnabled database.js:getPool',
'academic-years.js:saveAcademicYear academics.routes.js:academicsRouter academic-year.routes.js academic-year.controller.js:create,update AcademicYearService:save AcademicYearRepository:save,validateEdit current-year.routes.js:currentYearRouter CurrentYearService:sync,designate PermissionRepository:runAsAdmin SemesterService:save SemesterRepository:withYear ClassroomService:list,save ClassroomRepository:list,detail',
'school-records.js:requestSchoolRecords,listHomeroomStudents student.routes.js:studentRouter enrollment.routes.js:enrollmentRouter StudentService:listForHomeroom,save EnrollmentService:list,save StudentRepository:listForHomeroom,save EnrollmentRepository:withEnrollmentContext,overlaps,hasAffectedAttendance,hasLockedAttendance date.validator.js:isValidDate database.js:getPool',
'school-records.js:requestSchoolRecords teacher.routes.js:teacherRouter homeroom.routes.js:homeroomRouter TeacherService:list,save TeacherRepository:list,remove HomeroomService:list,save HomeroomRepository:withClassroom,listPeriods,save management.js:request management.routes.js:managementRouter export.service.js:exportHomeroom ClassroomRepository:list database.js:getPool',
'school-records.js:getAttendanceScope,getAttendanceHistory,updateAttendance attendance.routes.js:attendanceRouter auth.controller.js:requireSession,requirePermission,requireAdmin attendance.controller.js:createAttendanceController,handle input.validator.js:readId AttendanceService:findScope,requireScope,mutate,save,lock,unlock,listHistory date.validator.js:isValidDate record-error.js:recordError AttendanceRepository:findScope,withScope,createSession,writeResult,setSessionStatus,countResults,log,listHistory database.js:getPool',
'school-records.js:requestSchoolRecords management.js:request management.routes.js:managementRouter dashboard.routes.js:dashboardRouter DashboardService:overview DashboardRepository:findOverview ClassroomRepository:list NotificationService:header NotificationRepository:profile,reminders report.routes.js:reportRouter ReportService:options,report ReportRepository:options,records export.service.js:exportReport database.js:getPool',
'management.js:request management.routes.js:managementRouter auth.controller.js:requireSession,requireAdmin audit-log.routes.js:auditRouter AuditLogRepository:logs import.routes.js:importRouter import.service.js:template,readRows,importWorkbook StudentService:save TeacherService:save PermissionRepository:runAsAdmin,log database.js:getPool'
]
const narrative=[
'Các đối tượng dịch vụ giữ tham chiếu đến đối tượng truy cập dữ liệu chuyên trách. Cách khởi tạo không hoàn toàn đồng nhất. Máy chủ truyền phần lớn cộng tác viên qua constructor, trong khi AccountService tự tạo AuthService từ đối tượng tài khoản nhận vào. Các lớp quản lý năm và lớp học cũng tạo đối tượng kiểm soát quyền bên trong constructor. Hình tổng quan giữ toàn bộ lớp nghiệp vụ và lược bỏ các chữ ký đã trình bày ở mục 4.4.',
'Khi đăng nhập, AuthService dùng AccountRepository để đối chiếu tài khoản. Middleware kiểm tra phiên đọc lại trạng thái và quyền, nên bộ quyền được lấy từ dữ liệu hiện hành. AccountService giữ AuthService để kiểm tra mật khẩu khi người dùng đổi thông tin xác thực. PermissionService dùng PermissionRepository để kiểm tra bộ quyền cũ và cập nhật trong phạm vi khóa quản trị.',
'AcademicYearService chuyển dữ liệu năm cùng các kỳ dự kiến sang AcademicYearRepository. Đối tượng này giữ CurrentYearService để đồng bộ năm ngay trong giao dịch. Với thao tác chỉ định riêng, currentYearRouter sử dụng dịch vụ năm hiện hành do máy chủ cung cấp. SemesterRepository khóa bản ghi năm khi kiểm tra lịch các kỳ. ClassroomRepository xác định sĩ số và người phụ trách theo ngày xem.',
'StudentService phục vụ cả hồ sơ toàn trường và danh sách thuộc phạm vi chủ nhiệm. EnrollmentService tách việc thay đổi giai đoạn học khỏi cập nhật hồ sơ. Khi chuyển lớp, dịch vụ dùng các phương thức của EnrollmentRepository trên cùng kết nối để kiểm tra trùng khoảng, xác định ảnh hưởng đến điểm danh và ghi lịch sử. Hai dịch vụ dùng chung phép kiểm tra ngày.',
'TeacherService và HomeroomService lần lượt giữ kho dữ liệu hồ sơ và kho dữ liệu phân công. Khi đổi người phụ trách, withClassroom tạo phạm vi giao dịch để kiểm tra lịch hiện có trước khi lưu hai giai đoạn tiếp giáp. Nhánh xuất danh sách sử dụng ClassroomRepository được truyền qua router quản trị để truy vấn tình trạng phân công tại ngày lựa chọn.',
'Router gắn từng đường dẫn với một thao tác do hàm handle chuyển tiếp. AttendanceService tập trung các thay đổi qua mutate, còn AttendanceRepository.withScope quản lý kết nối, khóa và giao dịch. Phương thức save kiểm tra kết quả cũ trước khi ghi từng dòng. Các phương thức lock và unlock cập nhật trạng thái buổi. Nhật ký được ghi trên cùng kết nối. Việc tự điền có mặt và cảnh báo rời màn hình thuộc giao diện đã trình bày ở mục 4.3.6.',
'NotificationService giữ DashboardService để lấy công việc quản trị khi tạo thông báo. DashboardRepository dùng lại ClassroomRepository trên cùng kết nối để tính số liệu lớp. ReportService tổng hợp dữ liệu theo phạm vi do ReportRepository truy vấn. Đường dẫn tải Excel truyền kết quả của cùng phương thức report vào hàm exportReport, nhờ đó thống nhất phạm vi dữ liệu giữa màn hình và tệp.',
'Router nhật ký gọi thẳng AuditLogRepository.logs. Ở nhánh nhập Excel, readRows tạo dịch vụ kiểm tra theo loại hồ sơ và truyền đối tượng có hàm save trả về dòng đã kiểm tra. Vì vậy lần kiểm tra không ghi dữ liệu qua StudentRepository hay TeacherRepository. Hàm importWorkbook thực thi SQL chèn hồ sơ và ghi nhật ký trong giao dịch của PermissionRepository.runAsAdmin.'
]
const skip=new Set(['teacher.routes.js:TeacherRepository','teacher.routes.js:HomeroomRepository','academics.routes.js:SemesterRepository','academic-year.routes.js:AcademicYearRepository','academic-year.routes.js:AcademicYearService','teacher.routes.js:database.js','export.service.js:record-error.js','auth.controller.js:database.js'])
const names=['overview','auth-authorization','school-management','students','teachers','attendance','reports','utilities']
const intro5='Hình tổng quan thể hiện các lớp triển khai nghiệp vụ trên máy chủ. Bảy hình tiếp theo sử dụng cùng tên lớp, bổ sung các module giao tiếp và các phương thức tiêu biểu. Chữ ký đầy đủ, tham số mặc định và vị trí khai báo được trình bày tại [mục 4.4](../4.4-class-design/report.md). Ký hiệu (…) rút gọn danh sách tham số dài.\n\nĐường liền có hướng biểu thị tham chiếu đối tượng được lưu trên thuộc tính. Mũi tên nét đứt biểu thị phụ thuộc qua lời gọi, import, kết nối hoặc API. Các module gọi HTTP được nối đến router tiếp nhận theo phạm vi nghiệp vụ. Mã nguồn hiện tại không khai báo quan hệ kế thừa giữa các lớp này. Việc tạo đối tượng bằng new hoặc nhận tham chiếu qua constructor chưa đủ để xác lập quan hệ toàn thể và bộ phận, nên các hình không sử dụng hình thoi.\n\n'
let report5='## 4.5 Sơ đồ lớp chi tiết\n\n'+intro5
let map5='# Đối chiếu các sơ đồ lớp với mã nguồn\n\nXem [chữ ký và dòng khai báo](../4.4-class-design/source-mapping.md) và [đường dẫn API theo nhóm](../4.3-package-design/source-mapping.md). Các lớp dùng lại giữ cùng tên ở mọi hình. Các đường ẩn chỉ điều chỉnh vị trí.\n\n'
for(let i=0;i<8;i++){
 const id='4.5.'+(i+1), file=id+'-'+names[i], active=new Map()
 if(i===0)for(const a of byGroup.filter(a=>a.cls||['import.service.js','audit-log.routes.js','attendance.controller.js'].includes(a.name)))active.set(a,false)
 else for(const spec of view[i].split(' ')){
  const [k,s='']=spec.split(':'),a=entries[k]
  if(!a)throw Error('Tên trong sơ đồ cần cập nhật: '+k)
  const chosen=s.split(',').filter(Boolean)
  for(const n of chosen)if(!a.ops.some(o=>o.name===n))throw Error(k+'.'+n)
  active.set(a,chosen)
 }
 let u=style(235,true), rel=[], rows=[], connections=''
 for(const [a,selection] of active){
  if(i){
   const isValidator=i===7&&['StudentService','TeacherService'].includes(a.name)
   u+=box(a,selection,isValidator)
  }
  rows.push('| '+code(a.name)+' | '+role(a)+' | '+source(a.file,a.line)+' |')
  for(const [target,{t,reason}] of a.links){
   const b=entries[target]
   if(!active.has(b)||skip.has(a.name+':'+target)||(!i&&['auth.controller.js','permission.repository.js'].includes(target)))continue
   if(i===6&&a.name==='export.service.js'&&target==='ClassroomRepository'||i===6&&a.name==='management.routes.js'&&target==='ClassroomRepository')continue
   connections+=alias(a)+' '+t+' '+alias(b)+'\n'
   rel.push('| '+code(a.name)+' | '+code(target)+' | '+(t==='-->'?'Liên kết':t==='--|>'?'Kế thừa':'Phụ thuộc')+' | '+reason+' |')
  }
 }
 if(!i){
  // Arrange independent clusters without giving the layout links business meaning.
  for(const a of active.keys())u+=box(a,false)
  const stacks=[
   'NotificationService NotificationRepository AcademicYearService AcademicYearRepository CurrentYearService PermissionRepository TeacherService TeacherRepository',
   'DashboardService DashboardRepository ClassroomService ClassroomRepository PermissionService AccountService AuthService AccountRepository',
   'ReportService ReportRepository SemesterService SemesterRepository EnrollmentService EnrollmentRepository StudentService StudentRepository',
   'attendance.controller.js AttendanceService AttendanceRepository audit-log.routes.js AuditLogRepository import.service.js HomeroomService HomeroomRepository'
  ]
  for(const line of stacks){
   const ids=line.split(' ').map(n=>alias(entries[n]))
   for(let j=1;j<ids.length;j++)if(!connections.includes(ids[j-1]+' --> '+ids[j]+'\n')&&!connections.includes(ids[j-1]+' ..> '+ids[j]+'\n'))u+=ids[j-1]+' -[hidden]down-> '+ids[j]+'\n'
  }
 }
 add(d5,file,u+connections+'@enduml')
 const title=id+' '+titles[i]
 report5+='### '+title+'\n\n'+(i?'Phạm vi '+uses[i]+'. ':'')+narrative[i]+'\n\n!['+titles[i]+'](svg/'+file+'.svg)\n\n*Hình '+id+'. '+(i?'Sơ đồ lớp của nhóm '+titles[i]:'Sơ đồ tổng quan các lớp nghiệp vụ')+'*\n\n'
 map5+='## '+title+' ('+uses[i]+')\n\n[PlantUML](plantuml/'+file+'.puml) · [SVG](svg/'+file+'.svg) · [PNG](png/'+file+'.png)\n\n| Thành phần | Loại | Khai báo |\n|---|---|---|\n'+rows.join('\n')+'\n\n| Bên sử dụng | Đích | Quan hệ | Căn cứ |\n|---|---|---|---|\n'+rel.join('\n')+'\n\n'
}
render(d5)
write(d5,'report.md',report5)
write(d5,'source-mapping.md',map5)
