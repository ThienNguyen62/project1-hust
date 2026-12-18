import { spawn, execFileSync } from 'node:child_process'
import { randomBytes, randomUUID } from 'node:crypto'
import { mkdir, writeFile, readFile, realpath, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join, dirname, basename } from 'node:path'
import { setTimeout as wait } from 'node:timers/promises'
import { once } from 'node:events'
import { createRequire } from 'node:module'
import assert from 'node:assert/strict'

export const backend = createRequire(new URL('../../backend/package.json', import.meta.url))
const mysql = backend('mysql2/promise')

// Always start a disposable instance. Never fall back to backend/.env.
export async function isolated(run) {
  const root = await realpath(tmpdir())
  const name = 'school-mvp-' + randomUUID().replaceAll('-', '')
  const dir = join(root, name)
  await mkdir(dir, {mode:0o700})
  const data = join(dir,'data')
  const init = join(dir,'init.sql')
  const exe = process.platform === 'win32'
    ? 'C:/Program Files/MySQL/MySQL Server 8.0/bin/mysqld.exe' : 'mysqld'
  const password = randomBytes(24).toString('hex')
  const port = 34000 + Math.floor(Math.random() * 2000)
  const args = ['--no-defaults','--datadir=' + data, '--mysqlx=OFF', '--bind-address=127.0.0.1',
    '--port=' + port, '--secure-file-priv=NULL', '--skip-log-bin', '--innodb-buffer-pool-size=32M']
  let proc, db
  try {
    execFileSync(exe,[...args,'--initialize-insecure','--console'],{cwd:dir,windowsHide:true,stdio:'pipe'})
    await writeFile(init, "ALTER USER 'root'@'localhost' IDENTIFIED BY '" + password + "';\n",{mode:0o600})
    proc = spawn(exe,[...args,'--init-file=' + init,'--console'],{cwd:dir,windowsHide:true,stdio:['ignore','ignore','pipe']})
    let log = ''
    proc.stderr.on('data',part=>{ log += part })
    for (let i=0; i<150 && proc.exitCode===null; i++) {
      await wait(200)
      if (!log.includes('ready for connections')) continue
      db = await mysql.createConnection({host:'127.0.0.1',port,user:'root',password,multipleStatements:true})
      break
    }
    assert(db, log.slice(-600).replaceAll(password,'***'))
    const [[server]] = await db.query('SELECT @@datadir dir, @@port port')
    assert.equal(await realpath(server.dir),await realpath(data))
    assert.equal(server.port,port)
    Object.assign(process.env,{DB_HOST:'127.0.0.1',DB_PORT:String(port),DB_USER:'root',DB_PASSWORD:password,
      DB_NAME:'school_management',CLIENT_ORIGIN:'http://localhost:5173',NODE_ENV:'test'})
    await db.query(await readFile(new URL('../../database/schema.sql',import.meta.url),'utf8'))
    await run(db)
  } finally {
    if (db) {
      await db.query('SHUTDOWN').catch(()=>{})
      db.destroy()
    }
    if (proc?.exitCode === null) {
      const stop = setTimeout(()=>proc.kill(), 6000)
      await once(proc,'exit')
      clearTimeout(stop)
    }
    const path = await realpath(dir)
    assert(dirname(path) === root && basename(path) === name && /^school-mvp-[a-f0-9]{32}$/.test(name))
    await rm(path,{recursive:true,maxRetries:4})
  }
}
