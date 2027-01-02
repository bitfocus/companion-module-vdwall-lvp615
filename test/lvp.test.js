import assert from 'node:assert/strict'
import { once } from 'node:events'
import net from 'node:net'
import { test } from 'node:test'
import { Lvp } from '../src/lvp.js'
import { UpgradeScripts } from '../src/upgrades.js'

test('sends 13 byte commands', async (t) => {
	const server = net.createServer().listen(0, '127.0.0.1')
	await once(server, 'listening')
	const connected = Promise.withResolvers()
	const device = new Lvp(
		{ host: '127.0.0.1', port: server.address().port, serialNumber: 3 },
		{ onStatus: (status) => status === 'ok' && connected.resolve(), onLog: () => {} },
	)
	const [socket] = await once(server, 'connection')
	t.after(() => {
		device.destroy()
		socket.destroy()
		server.close()
	})
	await connected.promise
	device.switchInput(4, 2)
	assert.equal((await once(socket, 'data'))[0].toString('hex'), '05030002040000000000000005')
	device.setBrightness(80)
	assert.equal((await once(socket, 'data'))[0].toString('hex'), '05031650000000000000000005')
	device.setFreeze(1)
	assert.equal((await once(socket, 'data'))[0].toString('hex'), '05032901000000000000000005')
})

test('numbers saved as text and variables are converted', () => {
	const action = (value, isExpression = false) => ({
		actionId: 'brightness',
		options: { value: { isExpression, value } },
	})
	const actions = [action('40'), action('$(internal:custom_level)'), action(''), action(5)]
	assert.deepEqual(UpgradeScripts[0]({}, { actions }).updatedActions, [
		action(40),
		action('$(internal:custom_level)', true),
	])
})
