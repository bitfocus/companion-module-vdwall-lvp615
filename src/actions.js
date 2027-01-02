const choices = (labels) => labels.map((label, id) => ({ id, label }))

const INPUTS = choices(['V1', 'V2', 'VGA1', 'VGA2', 'HDMI', 'DVI', 'DP', 'EXT', 'YPBPR'])
const FADES = choices(['0.0s', '0.5s', '1.0s', '1.5s'])

export function getActions(instance) {
	return {
		input_switch: {
			name: 'Input Switch',
			options: [
				{ type: 'dropdown', id: 'input', label: 'Input', default: 0, choices: INPUTS },
				{ type: 'dropdown', id: 'fade', label: 'Fade', default: 0, choices: FADES },
			],
			callback: ({ options }) => instance.device?.switchInput(options.input, options.fade),
		},
		brightness: {
			name: 'Brightness Level',
			options: [
				{
					type: 'number',
					id: 'value',
					label: 'Value',
					description: '0 to 64 or 0 to 100, depending on the settings of the LVP615',
					default: 0,
					min: 0,
					max: 100,
				},
			],
			callback: ({ options }) => instance.device?.setBrightness(options.value),
		},
		freeze: {
			name: 'Freeze',
			options: [
				{
					type: 'dropdown',
					id: 'state',
					label: 'Freeze',
					default: 1,
					choices: [
						{ id: 1, label: 'On' },
						{ id: 0, label: 'Off' },
					],
				},
			],
			callback: ({ options }) => instance.device?.setFreeze(options.state),
		},
	}
}
