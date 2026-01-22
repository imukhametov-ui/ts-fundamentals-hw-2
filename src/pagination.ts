// src/pagination.ts

const PER_PAGE = 15;

export default class Pagination {
  private readonly perPage: number;
  private page: number;

  constructor(perPage: number = PER_PAGE) {
    this.perPage = perPage;
    this.page = 1;
  }

  getPage(): number {
    return this.page;
  }

  getPerPage(): number {
    return this.perPage;
  }

  nextPage(): void {
    this.page += 1;
  }

  resetPage(): void {
    this.page = 1;
  }

  calculateTotalPages(totalHits: number): number {
    return Math.ceil(totalHits / this.perPage);
  }

  hasMorePages(totalHits: number): boolean {
    return this.page < this.calculateTotalPages(totalHits);
  }
}