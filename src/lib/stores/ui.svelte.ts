class UiStore {
	sidebarOpen = $state(false);
	/** Number of in-flight async tasks that should show the top loading bar. */
	pending = $state(0);
	loading = $derived(this.pending > 0);

	toggleSidebar = () => {
		this.sidebarOpen = !this.sidebarOpen;
	};

	closeSidebar = () => {
		this.sidebarOpen = false;
	};

	/** Shows the loading bar while `task` runs. */
	track = async <T>(task: Promise<T>) => {
		this.pending++;
		try {
			return await task;
		} finally {
			this.pending--;
		}
	};
}

export const ui = new UiStore();
