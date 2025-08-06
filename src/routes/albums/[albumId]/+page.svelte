<script>
	import { enhance } from '$app/forms';
	import { invalidateAll } from '$app/navigation';

	let { data } = $props();
	let showUpload = $state(false);
	let formStatus = $state('');
	let deleteStatus = $state('');
	let selectedPhoto = $state(null);

	const openPreview = (photo) => {
		selectedPhoto = photo;
	};
	const closePreview = () => {
		selectedPhoto = null;
	};
</script>

<nav class="breadcrumb">
	<a href="/albums">My Albums</a> &raquo;
	<span>{data.album?.title}</span> &raquo;
	<span>Photos</span>
</nav>

<h1>{data.album?.title} - Photos</h1>

<button class="add-btn" onclick={() => (showUpload = true)}> + Add Photos </button>

{#if formStatus === 'success'}
	<p class="alert success">Photos uploaded successfully!</p>
{:else if formStatus === 'error'}
	<p class="alert error">Failed to upload photos. Please try again.</p>
{/if}

{#if deleteStatus === 'success'}
	<p class="alert success">Photo deleted successfully!</p>
{:else if deleteStatus === 'error'}
	<p class="alert error">Failed to delete photo. Please try again.</p>
{/if}

{#if data.photos?.length > 0}
	<ul class="photo-grid">
		{#each data.photos as photo}
			<li class="photo-card">
				<img src={photo.imageUrl} alt={photo.title} onclick={() => openPreview(photo)} />
				<p>{photo.title}</p>

				<form
					method="post"
					action="?/delete"
					use:enhance={() => {
						return async ({ result, update }) => {
							if (result.type === 'success') {
								deleteStatus = 'success';
								await invalidateAll();
							} else {
								deleteStatus = 'error';
							}
							setTimeout(() => (deleteStatus = ''), 3000);
						};
					}}
				>
					<input type="hidden" name="photoId" value={photo.id} />
					<button type="submit" class="delete-btn"> Delete </button>
				</form>
			</li>
		{/each}
	</ul>
{:else}
	<p class="empty">No photos yet in this album.</p>
{/if}

{#if showUpload}
	<div class="modal-backdrop" onclick={() => (showUpload = false)}></div>
	<div class="modal">
		<h2>Upload Photos</h2>
		<form
			method="post"
			enctype="multipart/form-data"
			use:enhance={() => {
				return async ({ result, update }) => {
					if (result.type === 'success') {
						formStatus = 'success';
						showUpload = false;
						await update({ reset: true });
					} else {
						formStatus = 'error';
						await update({ reset: false });
					}
					setTimeout(() => (formStatus = ''), 3000);
				};
			}}
		>
			<input type="hidden" name="albumId" value={data.album.id} />

			<div class="form-group">
				<label for="titles"> Titles (comma separated) (optional): </label>
				<input type="text" name="titles" id="titles" />
			</div>

			<div class="form-group">
				<label for="images">Select Images:</label>
				<input type="file" name="images" id="images" multiple required accept="image/*" />
			</div>

			<div class="modal-actions">
				<button type="submit" formaction="?/upload" class="submit-btn"> Upload </button>
				<button type="button" class="cancel-btn" onclick={() => (showUpload = false)}>
					Cancel
				</button>
			</div>
		</form>
	</div>
{/if}

{#if selectedPhoto}
	<div class="preview-backdrop" onclick={closePreview}></div>
	<div class="preview-modal">
		<button class="close-btn" onclick={closePreview}>×</button>
		<img src={selectedPhoto.imageUrl} alt={selectedPhoto.title} class="preview-img" />
	</div>
{/if}

<style lang="scss">
	.breadcrumb {
		margin-bottom: 1rem;
		color: #555;
		font-size: 0.9rem;

		a {
			color: #007acc;
			text-decoration: underline;

			&:hover {
				text-decoration: none;
			}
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
		position: absolute;
		top: 85px;
		left: 35%;
		z-index: 20;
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

	h1 {
		margin-top: 0;
		color: #1e293b;
	}

	.add-btn {
		background: #007acc;
		color: white;
		border: none;
		padding: 0.5rem 1.2rem;
		border-radius: 6px;
		cursor: pointer;
		font-size: 1rem;
		font-weight: bold;
		transition: background 0.2s;

		&:hover {
			background: #005fa3;
		}
	}

	.photo-grid {
		display: flex;
		flex-wrap: wrap;
		gap: 1.5rem;
		padding: 1rem 0;

		.photo-card {
			list-style: none;
			width: 180px;
			background: white;
			box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
			border-radius: 10px;
			overflow: hidden;
			text-align: center;
			transition: transform 0.2s;
			cursor: pointer;

			&:hover {
				transform: translateY(-3px);
			}

			img {
				width: 100%;
				height: 180px;
				object-fit: cover;
			}

			p {
				margin: 0.5rem;
				font-size: 0.95rem;
				color: #333;
			}
		}
	}

	.empty {
		text-align: center;
		color: #888;
		font-style: italic;
		padding: 2rem 0;
	}

	.modal-backdrop {
		position: fixed;
		inset: 0;
		background: rgba(0, 0, 0, 0.5);
		z-index: 100;
	}

	.modal {
		position: fixed;
		top: 50%;
		left: 50%;
		transform: translate(-50%, -50%);
		background: white;
		padding: 2rem;
		width: 90%;
		max-width: 420px;
		z-index: 101;
		border-radius: 10px;
		box-shadow: 0 0 20px rgba(0, 0, 0, 0.25);

		h2 {
			margin-bottom: 1rem;
			text-align: center;
			color: #1e293b;
		}
	}

	.form-group {
		display: flex;
		flex-direction: column;
		margin-bottom: 1rem;

		label {
			margin-bottom: 0.5rem;
			font-weight: 600;
			color: #333;
		}

		input {
			padding: 0.5rem;
			border: 1px solid #ccc;
			border-radius: 5px;
		}
	}

	.modal-actions {
		display: flex;
		justify-content: space-between;
		margin-top: 1rem;

		button {
			flex: 1;
			margin: 0 0.5rem;
			padding: 0.6rem;
			border: none;
			border-radius: 5px;
			font-weight: bold;
			cursor: pointer;
			transition: background 0.2s;
		}

		.submit-btn {
			background: #007acc;
			color: white;

			&:hover {
				background: #005fa3;
			}
		}

		.cancel-btn {
			background: #e2e8f0;
			color: #1e293b;

			&:hover {
				background: #cbd5e1;
			}
		}
	}

	.error-message {
		color: red;
		text-align: center;
		margin-top: 1rem;
	}
	.photo-card {
		position: relative;
		padding-bottom: 2.5rem;
	}

	.delete-btn {
		position: absolute;
		bottom: 0.5rem;
		left: 50%;
		transform: translateX(-50%);
		background: #e53e3e;
		color: white;
		border: none;
		padding: 0.3rem 0.6rem;
		border-radius: 4px;
		font-size: 0.85rem;
		cursor: pointer;
		transition: background 0.2s;
	}
	.delete-btn:hover {
		background: #c53030;
	}

	/* preview lightbox */
	.preview-backdrop {
		position: fixed;
		inset: 0;
		background: #fff;
		z-index: 20;
	}
	.preview-modal {
		position: fixed;
		top: 50%;
		left: 50%;
		transform: translate(-50%, -50%);
		z-index: 21;
		max-width: 500px;
		max-height: 500px;
		display: flex;
		align-items: center;
		justify-content: center;
	}
	.preview-img {
		max-width: 500px;
		max-height: 500px;
	}
	.close-btn {
		position: absolute;
		top: -1rem;
		right: -1rem;
		background: white;
		border: none;
		font-size: 1.5rem;
		line-height: 1;
		border-radius: 50%;
		width: 2rem;
		height: 2rem;
		cursor: pointer;
	}
</style>
