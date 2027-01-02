export function getConfigFields() {
	return [
		{
			type: 'textinput',
			id: 'host',
			label: 'Address of the LVP615',
			width: 6,
			default: '192.168.1.8',
			minLength: 1,
		},
		{ type: 'number', id: 'port', label: 'Port', width: 3, default: 7, min: 1, max: 65535 },
		{
			type: 'number',
			id: 'sn',
			label: 'Serial number',
			description: '0 controls all devices',
			width: 3,
			default: 0,
			min: 0,
			max: 255,
		},
	]
}
