import assert from 'node:assert/strict'
import { test } from 'node:test'
import { tasks } from './api.mjs'

test('Без параметров видны все задачи', () => {
  const result = tasks(new URL('http://localhost/api/tasks'))
  assert.deepEqual(result.map(item => item.id), [1, 2, 3])
})
