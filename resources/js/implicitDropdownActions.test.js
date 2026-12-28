import assert from 'node:assert/strict'
import test from 'node:test'
import { hasImplicitDropdownActions } from './implicitDropdownActions.js'

const detail = { parentFile: 'DetailActionDropdown.vue' }
const row = { parentFile: 'InlineActionDropdown.vue' }

const none = {
  authorizedToView: true,
  previewHasFields: false,
  authorizedToReplicate: false,
  authorizedToImpersonate: false,
  authorizedToDelete: false,
  authorizedToRestore: false,
  authorizedToForceDelete: false,
  softDeleted: false,
}

test('detail keeps the menu for delete on a record that is not deleted', () => {
  assert.equal(hasImplicitDropdownActions({ ...none, authorizedToDelete: true }, detail), true)
  assert.equal(hasImplicitDropdownActions({ ...none, authorizedToDelete: true, softDeleted: true }, detail), false)
})

test('detail keeps the menu for restore only on a deleted record', () => {
  assert.equal(hasImplicitDropdownActions({ ...none, authorizedToRestore: true, softDeleted: true }, detail), true)
  assert.equal(hasImplicitDropdownActions({ ...none, authorizedToRestore: true }, detail), false)
})

test('detail keeps the menu for force delete', () => {
  assert.equal(hasImplicitDropdownActions({ ...none, authorizedToForceDelete: true }, detail), true)
})

test('index row ignores delete, restore and force delete', () => {
  assert.equal(hasImplicitDropdownActions({ ...none, authorizedToDelete: true, authorizedToForceDelete: true }, row), false)
  assert.equal(hasImplicitDropdownActions({ ...none, authorizedToRestore: true, softDeleted: true }, row), false)
})

test('preview, replicate and impersonate keep the menu everywhere', () => {
  for (const context of [detail, row]) {
    assert.equal(hasImplicitDropdownActions({ ...none, previewHasFields: true }, context), true)
    assert.equal(hasImplicitDropdownActions({ ...none, authorizedToReplicate: true }, context), true)
    assert.equal(hasImplicitDropdownActions({ ...none, authorizedToImpersonate: true }, context), true)
  }
})

test('no resource and no authorization means no implicit menu', () => {
  assert.equal(hasImplicitDropdownActions(null, detail), false)
  assert.equal(hasImplicitDropdownActions(none, detail), false)
})
