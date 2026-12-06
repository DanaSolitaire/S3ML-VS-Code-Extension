const assert = require('assert');
const vscode = require('vscode');

suite('Extension Test Suite', () => {
	test('registers s4 and s3ml languages', async () => {
		const languages = await vscode.languages.getLanguages();
		assert.ok(languages.includes('s4'), 's4 language should be registered');
		assert.ok(languages.includes('s3ml'), 's3ml language should be registered');
	});
});