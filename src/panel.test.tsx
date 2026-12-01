import { assert, mount, test } from 'orca/testing'
import * as panel from './panel'
import { snapshot } from './quota-snapshot'

test('shows both accounts and switches the quota display', async () => {
  const view = await mount(panel)
  for (const account of snapshot.accounts) {
    assert.ok(view.find({ text: account.name }))
    assert.ok(view.find({ text: `${100 - account.usedPercent}%` }))
  }
  assert.ok(view.find({ text: '默认' }))

  await view.press({ text: '已用' })
  for (const account of snapshot.accounts) {
    assert.ok(view.find({ text: `${account.usedPercent}%` }))
  }
  assert.deepEqual(view.errors, [])
  await view.unmount()
})
