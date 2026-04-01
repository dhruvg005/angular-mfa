import { HttpClient } from '@angular/common/http';
import { Injector } from '@angular/core';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { IListPageConfig } from '../config/list-page-config.interface';

export interface IListHtmlBindings {
  isLoading: boolean;
  isEmpty: boolean;
  totalCount: number;
  rows: Record<string, unknown>[];
}

export abstract class BaseListFacade<T = Record<string, unknown>> {

  // 1. All UI state in one object — component just binds to this
  htmlBindings: IListHtmlBindings = {
    isLoading: false,
    isEmpty: false,
    totalCount: 0,
    rows: [],
  };

  // 2. Subjects for reactive output
  onUpdate$ = new Subject<T[]>();
  ngUnsubscribe$!: Subject<void>;

  // 3. Services resolved via Injector (not constructor DI directly)
  protected http: HttpClient;
  protected allItems: T[] = [];

  constructor(protected injector: Injector) {
    this.http = injector.get(HttpClient);
  }

  // 4. Config that drives all behaviour — subclass provides this
  abstract get config(): IListPageConfig;

  // 5. Methods that orchestrate service calls + update htmlBindings
  loadData(): void {
    this.htmlBindings.isLoading = true;
    this.http.get<T[]>(this.config.apiEndpoint)
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe(data => {
        const filtered = this.config.filterKey && this.config.filterValue
          ? data.filter(item => (item as Record<string, unknown>)[this.config.filterKey!] === this.config.filterValue)
          : data;
        this.allItems = filtered;
        this.htmlBindings.isLoading = false;
        this.htmlBindings.isEmpty = filtered.length === 0;
        this.htmlBindings.totalCount = filtered.length;
        this.htmlBindings.rows = filtered as unknown as Record<string, unknown>[];
        this.onUpdate$.next(filtered);
      });
  }

  search(query: string): void {
    if (!query.trim()) {
      this.htmlBindings.rows = this.allItems as unknown as Record<string, unknown>[];
      return;
    }
    const q = query.toLowerCase();
    this.htmlBindings.rows = this.allItems.filter(item =>
      this.config.searchKeys.some(key => String((item as Record<string, unknown>)[key]).toLowerCase().includes(q))
    ) as unknown as Record<string, unknown>[];
  }
}
