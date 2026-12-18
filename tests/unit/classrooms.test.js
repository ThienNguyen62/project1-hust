import test from 'node:test'
import assert from 'node:assert/strict'
import { ClassroomService } from '../../backend/src/modules/academics/services/classroom.service.js'

const valid = {code:'Tự do',name:'Lớp mẫu',grade:10}
for (const input of [{...valid,code:''},{...valid,name:''},{...valid,code:'a'.repeat(21)},{...valid,name:'a'.repeat(61)},... [9,13,'10',null].map(grade => ({...valid,grade}))]) {
  test('CL validation '+JSON.stringify(input), async () => {
    await assert.rejects(new ClassroomService({}).save(1,input),e => e.recordStatus === 400)
  })
}
test('CL trims free code and forwards actor',async () => {
  const service = new ClassroomService({save:async (...args) => args})
  assert.deepEqual(await service.save(1,{...valid,code:' Tự do '},2,3),[1,valid,2,3])
})
test('CL cannot change year',async () => {
  await assert.rejects(new ClassroomService({}).save(1,{...valid,yearId:2},3),e => e.recordStatus === 400)
})
test('CL rejects invalid date',() => {
  assert.throws(() => new ClassroomService({}).list(1,'2026-02-30'))
})
