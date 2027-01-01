import { InstanceBase } from '@companion-module/base'
import { getActions } from './actions.js'
import { getConfigFields } from './config.js'
import { Lvp } from './lvp.js'
import { UpgradeScripts } from './upgrades.js'

export { UpgradeScripts }

export default class Lvp615Instance extends InstanceBase {
	/** @type {Lvp | undefined} */
	device

	async init(config) {
		this.setActionDefinitions(getActions(this))
		await this.configUpdated(config)
	}

	async configUpdated(config) {
		await this.destroy()
		this.device = new Lvp(
			{ host: config.host, port: config.port ?? 7, serialNumber: config.sn ?? 0 },
			{
				onStatus: (status, message) => this.updateStatus(status, message),
				onLog: (level, message) => this.log(level, message),
			},
		)
	}

	async destroy() {
		this.device?.destroy()
		this.device = undefined
	}

	getConfigFields() {
		return getConfigFields()
	}
}
