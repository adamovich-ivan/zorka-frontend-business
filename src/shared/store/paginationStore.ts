import { defineStore } from 'pinia';

export const usePaginationStore = defineStore('paginationStore', {
  state: () => ({
    // Default value
    perPage: 20 as number,
  }),
  actions: {
    // Initialize perPage from localStorage
    initPerPage() {
      const storedPerPage = localStorage.getItem('auditsTable.perPage');
      if (storedPerPage) {
        this.perPage = parseInt(storedPerPage, 10);
      }
    },

    // Update perPage and save it to localStorage
    setPerPage(value: number) {
      this.perPage = value;
      localStorage.setItem('auditsTable.perPage', String(value));
    },
  },
});
