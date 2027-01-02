import { InstanceStatus, TCPHelper } from '@companion-module/base'

const DEVICE_TYPE = 0x05
const PARAMETERS = 9
const COMMANDS = { switchInput: 0x00, brightness: 0x16, freeze: 0x29 }

/** Protocol: "LVP615 RS232 serial control command" */
export class Lvp {
	#tcp
	#events
	#serialNumber

	/**
	 * @param {{ host: string, port: number, serialNumber: number }} options
	 * @param {{ onStatus: Function, onLog: Function }} events
	 */
	constructor({ host, port, serialNumber }, events) {
		this.#events = events
		this.#serialNumber = serialNumber
		if (!host) {
			events.onStatus(InstanceStatus.BadConfig, 'Enter the address of the LVP615')
			return
		}
		events.onStatus(InstanceStatus.Connecting)
		this.#tcp = new TCPHelper(host, port)
		this.#tcp.on('status_change', (status, message) => events.onStatus(status, message))
		this.#tcp.on('error', (err) => events.onStatus(InstanceStatus.ConnectionFailure, err.message))
	}

	destroy() {
		this.#tcp?.destroy()
	}

	switchInput(input, fade) {
		this.#send(COMMANDS.switchInput, fade, input)
	}

	setBrightness(brightness) {
		this.#send(COMMANDS.brightness, brightness)
	}

	/** @param {number} state 1 to freeze, 0 to unfreeze */
	setFreeze(state) {
		this.#send(COMMANDS.freeze, state)
	}

	#send(command, ...parameters) {
		if (!this.#tcp?.isConnected) {
			this.#events.onLog('warn', 'Not connected, so the command was not sent')
			return
		}
		const message = Buffer.alloc(PARAMETERS + 4)
		// The device type is also accepted as the checksum
		message.set([DEVICE_TYPE, this.#serialNumber, command, ...parameters])
		message[message.length - 1] = DEVICE_TYPE
		this.#tcp.sendAsync(message).catch((err) => this.#events.onLog('warn', `Sending failed: ${err.message}`))
	}
}
