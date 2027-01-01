// Companion counts how many of these have run, so only ever append to this list
export const UpgradeScripts = [
	// 2.0.0: numbers were text, and the brightness could contain variables
	(_context, { actions }) => {
		const updatedActions = actions.filter(({ options }) => {
			let changed = false
			for (const option of Object.values(options)) {
				if (option?.isExpression || typeof option?.value !== 'string') continue
				const text = option.value.trim()
				if (/^\d+$/.test(text)) option.value = Number(text)
				else if (/^\$\([^()]+\)$/.test(text)) Object.assign(option, { isExpression: true, value: text })
				else continue
				changed = true
			}
			return changed
		})
		return { updatedConfig: null, updatedActions, updatedFeedbacks: [] }
	},
]
