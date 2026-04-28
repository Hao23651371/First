export async function logout() {
	// Clear localStorage
	localStorage.removeItem('demo_token');
	localStorage.removeItem('demo_user');
	localStorage.removeItem('demo_role');

	// Call logout API
	try {
		await fetch('/api/auth/logout', {
			method: 'POST',
		});
	} catch (error) {
		console.error('Logout error:', error);
	}
}