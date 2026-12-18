import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { hostname, homedir } from 'node:os';
import { join } from 'node:path';
import { randomBytes } from 'node:crypto';
import { spawnSync } from 'node:child_process';
import assert from 'node:assert/strict';
import { getPool } from '../config/database.js';
import { hashPassword } from '../modules/auth/services/auth.service.js';

const dir = join(homedir(), 'ProjectI-local');
const stamp = Date.now();
const env = process.env;
const reset = process.argv.includes('--reset-dev');
const tables = ['CHI_TIET_DIEM_DANH','BUOI_DIEM_DANH','PHAN_CONG_CHU_NHIEM','XEP_LOP',
  'HOC_SINH','LOP_HOC','HOC_KY','NAM_HOC','GIAO_VIEN','NHAT_KY_THAO_TAC'];

async function backup(names) {
  const file = join(dir, 'school_management-' + stamp + '.sql');
  const dump = process.platform === 'win32'
    ? 'C:/Program Files/MySQL/MySQL Server 8.0/bin/mysqldump.exe' : 'mysqldump';
  const result = spawnSync(dump, ['--no-defaults','--host=127.0.0.1','--port=3306',
    '--user=' + env.DB_USER,'--single-transaction','--no-tablespaces','--set-gtid-purged=OFF',
    '--hex-blob','--default-character-set=utf8mb4','--result-file=' + file,'school_management'],
    { windowsHide: true, env: { ...env, MYSQL_PWD: env.DB_PASSWORD } });
  if (result.error) throw result.error;
  if (result.status) throw new Error(result.stderr.toString());
  const sql = (await readFile(file,'utf8')).toLowerCase();
  assert(sql.includes('-- dump completed') && sql.includes('insert into `tai_khoan`'));
  for (const name of names) assert(sql.includes('create table `' + name + '`'));
  console.log('Backup OK', file);
}

const pool = getPool();
let db;
try {
  db = await pool.getConnection();
  const rows = async sql => (await db.query(sql))[0];
  const [server] = await rows('SELECT DATABASE() db, @@hostname host, @@port port, @@foreign_key_checks fk');
  assert(env.DB_HOST === '127.0.0.1' && server.db === 'school_management' && server.fk === 1 &&
    Number(env.DB_PORT || 3306) === 3306 && server.port === 3306 &&
    hostname().toLowerCase() === server.host.toLowerCase() &&
    (!env.NODE_ENV || env.NODE_ENV === 'development') && env.CLIENT_ORIGIN === 'http://localhost:5173',
    'Only local development is supported');
  const names = (await rows("SELECT LOWER(TABLE_NAME) name FROM information_schema.tables WHERE table_schema=DATABASE() AND engine='InnoDB'")).map(t => t.name);
  assert.deepEqual(names.sort(), [...tables,'TAI_KHOAN','PHIEN_DANG_NHAP','VAI_TRO','VAI_TRO_QUYEN'].map(t=>t.toLowerCase()).sort());
  const admins = await rows("SELECT * FROM TAI_KHOAN WHERE MaVaiTro='ADMIN' ORDER BY TaiKhoanID");
  const populated = (await rows([...tables,'TAI_KHOAN'].map(t => 'SELECT COUNT(*) n FROM ' + t).join(' UNION ALL '))).some(r => r.n);
  if (process.argv.includes('--year-2025')) {
    assert(!reset, 'Cannot combine year supplement with reset');
    const sql = await readFile(new URL('../../../database/seeds/2025-2026.sql', import.meta.url), 'utf8');
    await db.beginTransaction();
    const [year] = await rows("SELECT NamHocID FROM NAM_HOC WHERE MaNamHoc='2025-2026' AND TuNgay='2025-09-01' AND DenNgay='2026-05-31' FOR UPDATE");
    assert(year, 'Expected standard 2025-2026 dates');
    if ((await rows(`SELECT 1 FROM LOP_HOC WHERE NamHocID=${year.NamHocID} LIMIT 1`)).length) {
      console.log('2025-2026 already has classes. No changes.');
    } else {
      const counts = [];
      for (const statement of sql.split(/^-- seed:statement[ \t]*\r?$/m)) {
        const result = await rows(statement);
        if (result.warningStatus) throw new Error(JSON.stringify(await rows('SHOW WARNINGS')));
        counts.push(result.affectedRows);
      }
      assert.deepEqual(counts, [15,75,75,15,30,150]);
      console.log('2025-2026 inserted', counts);
    }
    await db.commit();
  } else if (populated && !reset) {
    console.log('Database populated. No changes.');
  } else {
    const script = await readFile(new URL('../../../database/seed.sql', import.meta.url), 'utf8');
    await mkdir(dir, {recursive:true,mode:0o700});
    if (populated) {
      assert(admins.some(a=>a.TrangThai === 'ACTIVE'), 'Missing active Admin');
      await backup(names);
    }
    const password = randomBytes(15).toString('base64url');
    const accounts = [];
    for(let i=1;i<=18;i++) accounts.push(['GVCN','gv'+String(i).padStart(3,'0'),
      await hashPassword(password),i===18?'LOCKED':'ACTIVE']);
    const secrets = {teacher: password};
    if (!admins.length) {
      secrets.admin = randomBytes(15).toString('base64url');
      accounts.push(['ADMIN','admin-demo',await hashPassword(secrets.admin),'ACTIVE']);
    }
    const file = join(dir, 'accounts-' + stamp + '.json');
    await writeFile(file, JSON.stringify(secrets), {flag:'wx',mode:0o600});
    await db.beginTransaction();
    if (populated) {
      for(const t of tables) await db.query('DELETE FROM ' + t);
      await db.query("DELETE p FROM PHIEN_DANG_NHAP p JOIN TAI_KHOAN t USING(TaiKhoanID) WHERE MaVaiTro='GVCN'");
      await db.query("DELETE FROM TAI_KHOAN WHERE MaVaiTro='GVCN'");
    }
    for(const sql of script.split(/^-- seed:statement[ \t]*\r?$/m)) {
      const [result] = await db.query(sql, sql.includes('VALUES ?') ? [accounts] : []);
      if (result.warningStatus) throw new Error(JSON.stringify(await rows('SHOW WARNINGS')));
    }
    if (admins.length) assert.deepEqual(await rows("SELECT * FROM TAI_KHOAN WHERE MaVaiTro='ADMIN' ORDER BY TaiKhoanID"),admins);
    const sizes = await rows('SELECT MaLop,COUNT(*) n FROM LOP_HOC JOIN XEP_LOP USING(LopHocID) GROUP BY MaLop ORDER BY MaLop');
    assert.deepEqual(sizes.map(r=>r.n),[5,7,9,6,10,8,5,10,7,6,9,6,8,10,7]);
    for(const [table,n] of Object.entries({NAM_HOC:3,HOC_KY:6,LOP_HOC:15,HOC_SINH:113,XEP_LOP:113,
      GIAO_VIEN:18,PHAN_CONG_CHU_NHIEM:12,BUOI_DIEM_DANH:13,CHI_TIET_DIEM_DANH:95,NHAT_KY_THAO_TAC:107})) {
      assert.equal((await rows('SELECT COUNT(*) n FROM '+table))[0].n,n,table);
    }
    await db.commit();
    console.log('Seed OK',file);
  }
} catch(error) {
  if(db) await db.rollback();
  console.error(error.code || error.message);
  process.exitCode=1;
} finally {
  db?.release();
  await pool.end();
}
