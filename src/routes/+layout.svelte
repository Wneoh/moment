<script>
	export let data;
</script>

<div class="app-layout">
	{#if data.user}
		<header class="app-bar">
			<div class="app-brand">
				<img src="/album_logo.png" alt="App Logo" class="logo" />
				<span class="brand-name">Moment</span>
			</div>

			<form method="post" action="/logout" style="cursor:pointer">
				<button class="logout-btn" type="submit">Logout</button>
			</form>
		</header>
	{/if}

	<main>
		<slot />
	</main>
</div>

<style lang="scss">

.app-layout {
	min-height: 100vh;
	display: flex;
	flex-direction: column;
}

.app-bar {
	display: flex;
	justify-content: space-between;
	align-items: center;
	padding: 1rem 2rem;
	background: #f1f5f9; // light gray nav bar for contrast
	border-bottom: 1px solid #cbd5e1;
	position: sticky;
	top: 0;
	z-index: 10;
	box-shadow: 0 1px 4px rgba(0, 0, 0, 0.05);
}

.app-brand {
	display: flex;
	align-items: center;
	gap: 0.5rem;

	.logo {
		width: 28px;
		height: 28px;
	}

	.brand-name {
		font-size: 1.4rem;
		font-weight: 600;
		color: #1e293b;
		letter-spacing: -0.5px;
	}
}

.logout-btn {
	background: transparent;
	border: 1px solid #64748b;
	color: #1e293b;
	padding: 0.4rem 0.9rem;
	border-radius: 5px;
	cursor: pointer;
	font-weight: 500;
	transition: all 0.2s ease-in-out;

	&:hover {
		background: #e2e8f0;
	}
}

main {
	flex: 1;
	padding: 2rem;
}
</style>
