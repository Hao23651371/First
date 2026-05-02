export async function logout() {
	// Call logout API
	try {
		await fetch('/api/auth/logout', {
			method: 'POST',
		});
	} catch (error) {
		console.error('Logout error:', error);
	}
}