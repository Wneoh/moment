<script>
	import { enhance } from '$app/forms';

	let { form, data } = $props();
	let showModal = $state(false);
	let formStatus = $state('');
	let deleteStatus = $state('');

	const handleBackdropKey = (e) => {
		if (e.key === 'Escape') showModal = false;
	};
</script>

<h1>Your Albums</h1>

<button class="create-btn" type="button" onclick={() => (showModal = true)}>
	+ Create Album
</button>

{#if formStatus === 'success'}
	<p class="alert success">Album created successfully!</p>
{:else if formStatus === 'error'}
	<p class="alert error">Failed to create album. Please try again.</p>
{/if}

{#if deleteStatus === 'success'}
	<p class="alert success">Album deleted successfully!</p>
{:else if deleteStatus === 'error'}
	<p class="alert error">Failed to delete album. Please try again.</p>
{/if}

{#if data.albums.length > 0}
	<ul class="album-grid">
		{#each data.albums as album}
			<li>
				<a href={`/albums/${album.id}`} class="album-card">
					<img src={album.coverUrl} alt={album.title} />
					<h2>{album.title}</h2>
				</a>
				<form
					method="post"
					use:enhance={({ formData }) => {
						return async ({ result, update }) => {
							if (result.type === 'success') {
								deleteStatus = 'success';
								await update({ reset: true });
							} else {
								deleteStatus = 'error';
								await update({ reset: false });
							}
							setTimeout(() => (deleteStatus = ''), 3000);
						};
					}}
				>
					<input type="hidden" name="albumId" value={album.id} />
					<input type="hidden" name="coverUrl" value={album.coverUrl} />
					<button formaction="?/delete" class="delete">Delete</button>
				</form>
			</li>
		{/each}
	</ul>
{:else}
	<p class="empty-text">No albums yet.</p>
{/if}

{#if showModal}
	<div
		class="modal-backdrop"
		role="button"
		tabindex="0"
		aria-label="Close modal"
		onclick={() => (showModal = false)}
		onkeydown={handleBackdropKey}
	></div>

	<div class="modal modal-show" role="dialog" aria-modal="true">
		<h2>Create New Album</h2>
		<form
			method="post"
			action="?/add"
			enctype="multipart/form-data"
			use:enhance={({ formData, cancel }) => {
				if (!formData.get('cover')?.size) {
					cancel();
				}
				return async ({ result, update }) => {
					if (result.type === 'success') {
						formStatus = 'success';
						showModal = false;
						await update({ reset: true });
					} else {
						formStatus = 'error';
						await update({ reset: false });
					}
					setTimeout(() => (formStatus = ''), 3000);
				};
			}}
		>
			<label>
				Title:
				<input name="title" required />
			</label>

			<label>
				Cover Photo:
				<input type="file" name="cover" accept="image/*" required />
			</label>

			<div class="modal-actions">
				<button type="submit">Create</button>
				<button type="button" onclick={() => (showModal = false)}>Cancel</button>
			</div>

			{#if form?.message}
				<p class="error">{form.message}</p>
			{/if}
		</form>
	</div>
{/if}

<style lang="scss">
	h1 {
		text-align: center;
		margin-top: 2rem;
		color: #333;
		font-size: 2rem;
	}

	.create-btn {
		display: block;
		width: fit-content;
		margin: 1rem auto;
		background: linear-gradient(135deg, #007acc, #005fa3);
		color: white;
		padding: 0.6rem 1.2rem;
		font-size: 1rem;
		font-weight: bold;
		border-radius: 6px;
		border: none;
		box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
		transition:
			background 0.3s,
			transform 0.2s;
		cursor: pointer;

		&:hover {
			transform: scale(1.05);
			background: linear-gradient(135deg, #005fa3, #004080);
		}
	}

	.alert {
		text-align: center;
		padding: 0.75rem 1rem;
		margin: 1rem auto;
		width: fit-content;
		border-radius: 5px;
		font-weight: bold;
		font-size: 0.95rem;

		&.success {
			color: #155724;
			background-color: #d4edda;
			border: 1px solid #c3e6cb;
		}

		&.error {
			color: #721c24;
			background-color: #f8d7da;
			border: 1px solid #f5c6cb;
		}
	}

	.album-grid {
		display: flex;
		flex-wrap: wrap;
		justify-content: center;
		gap: 1.5rem;
		padding: 2rem;

		li {
			list-style: none;
			background: white;
			border-radius: 12px;
			overflow: hidden;
			text-align: center;
			box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
			transition: transform 0.2s ease;
			cursor: pointer;
			width: 200px;

			&:hover {
				transform: translateY(-4px);
			}

			img {
				width: 100%;
				height: 200px;
				object-fit: contain;
			}

			h2 {
				margin: 0.5rem 0;
				font-size: 1rem;
				color: #444;
				padding: 0 0.5rem;
				word-break: break-word;
			}

			form {
				margin-top: 0.5rem;
			}

			.delete {
				background: crimson;
				color: white;
				border: none;
				padding: 0.4rem 0.8rem;
				cursor: pointer;
				border-radius: 4px;
				font-size: 0.9rem;

				&:hover {
					background: darkred;
				}
			}
		}
	}

	.empty-text {
		text-align: center;
		color: #666;
		font-style: italic;
		margin-top: 2rem;
	}

	.modal-backdrop {
		position: fixed;
		top: 0;
		left: 0;
		right: 0;
		bottom: 0;
		background: rgba(0, 0, 0, 0.4);
		backdrop-filter: blur(2px);
		z-index: 100;
	}

	.modal {
		position: fixed;
		top: 50%;
		left: 50%;
		transform: translate(-50%, -50%) scale(0.95);
		background: white;
		padding: 2rem;
		width: 90%;
		max-width: 400px;
		z-index: 101;
		border-radius: 8px;
		box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
		opacity: 0;
		transition:
			transform 0.3s ease,
			opacity 0.3s ease;
	}

	.modal-show {
		transform: translate(-50%, -50%) scale(1);
		opacity: 1;
	}

	.modal h2 {
		margin-bottom: 1rem;
		text-align: center;
		font-size: 1.5rem;
	}

	form {
		display: flex;
		flex-direction: column;
		gap: 1rem;

		label {
			font-weight: bold;
			display: flex;
			flex-direction: column;

			input {
				margin-top: 0.5rem;
				padding: 0.5rem;
				border: 1px solid #ccc;
				border-radius: 4px;
			}
		}

		.modal-actions {
			display: flex;
			justify-content: space-between;

			button {
				flex: 1;
				margin: 0 0.5rem;
				padding: 0.6rem;
				border-radius: 4px;
				border: none;
				cursor: pointer;
				font-weight: bold;
			}

			button[type='submit'] {
				background: #007acc;
				color: white;

				&:hover {
					background: #005fa3;
				}
			}

			button[type='button'] {
				background: #ccc;

				&:hover {
					background: #aaa;
				}
			}
		}
	}

	.error {
		color: red;
		text-align: center;
		margin-top: 1rem;
	}
</style>
