<script>
	import { enhance } from '$app/forms';
	let { form } = $props();
</script>

<div class="register-page">
	<div class="register-card">
		<img src="/album_logo.png" alt="App Logo" class="logo" />
		<h1>Register</h1>

		<form method="post" action="?/register"  use:enhance>
			<label>
				Username
				<input name="username" required />
			</label>
			<label>
				Password
				<input type="password" name="password" required />
			</label>
			<label>
				Confirm Password
				<input type="password" name="confirmPassword" required />
			</label>
			<button type="submit">Register</button>
		</form>

		{#if form?.message}
			<p class="error">{form.message}</p>
		{/if}

		<p class="login-link">
			Already have an account? <a href="/login">Login here</a>
		</p>
	</div>
</div>

<style lang="scss">
:global(html, body) {
	margin: 0;
	padding: 0;
	height: 100%;
	overflow: hidden;
	font-family: 'Inter', sans-serif;
	background: linear-gradient(135deg, #f0f4f8, #d9e2ec);
}

.register-page {
	height: 100vh;
	display: flex;
	align-items: center;
	justify-content: center;
	padding: 2rem;
}

.register-card {
	background: white;
	padding: 2rem;
	border-radius: 10px;
	box-shadow: 0 10px 25px rgba(0, 0, 0, 0.08);
	max-width: 360px;
	width: 100%;
	text-align: center;
}

.logo {
	display: block;
	margin: 0 auto 1rem;
	width: 80px;
	height: auto;
}

h1 {
	font-size: 1.75rem;
	margin-bottom: 1.5rem;
	color: #333;
	font-weight: 600;
}

form {
	display: flex;
	flex-direction: column;
	gap: 1rem;

	label {
		text-align: left;
		font-weight: 600;
		color: #444;

		input {
			padding: 0.6rem;
			border: 1px solid #ccc;
			border-radius: 6px;
			margin-top: 0.4rem;
			font-size: 1rem;
			width: 100%;
			font-family: inherit;
		}
	}

	button {
		padding: 0.75rem;
		background-color: #007acc;
		color: white;
		border: none;
		border-radius: 6px;
		cursor: pointer;
		font-size: 1rem;
		font-weight: 600;
		transition: background-color 0.2s ease;

		&:hover {
			background-color: #005fa3;
		}
	}
}

.error {
	color: #e63946;
	margin-top: 1rem;
	font-weight: 500;
}

.login-link {
	margin-top: 1rem;
	font-size: 0.95rem;
	color: #555;

	a {
		color: #007acc;
		font-weight: 600;
		text-decoration: none;

		&:hover {
			text-decoration: underline;
		}
	}
}
</style>
