import ExcelJS from 'exceljs';
import { sheet } from './export.service.js';
import { recordError } from '../../../shared/errors/record-error.js';

export async function exportClasses(service, yearId, {date,grade='',teacher='',teacherCode='',search=''} = {}) {
  if (!['','10','11','12'].includes(grade) || typeof teacherCode !== 'string' || (teacherCode && teacher) || typeof teacher !== 'string' || typeof search !== 'string') {
    throw recordError(400,'Bộ lọc không hợp lệ.');
  }
  const rows = (await service.list(yearId,date)).filter(row =>
    (!grade || row.grade === Number(grade)) &&
    (!teacherCode || row.teacherCode === teacherCode) &&
    (!teacher || (teacher === 'none' ? !row.teacherCode : row.teacherCode === teacher)) &&
    [row.code,row.name].some(value => value.toLocaleLowerCase('vi').includes(search.trim().toLocaleLowerCase('vi'))));
  const book = new ExcelJS.Workbook();
  sheet(book,'Lớp học',['STT','Mã lớp','Tên lớp','Khối','Năm học','Sĩ số','GVCN'],
    rows.map((r,i) => [i+1,r.code,r.name,r.grade,r.yearCode,r.size,r.teacher || 'Chưa phân công']));
  return book.xlsx.writeBuffer();
}
