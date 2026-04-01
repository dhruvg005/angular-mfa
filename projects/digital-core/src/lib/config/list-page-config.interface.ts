import { TableColumn } from '../organisms/data-table/data-table.component';

export interface IListPageConfig {
  apiEndpoint: string;
  searchKeys: string[];
  columns: TableColumn[];
  detailRoute: string;
  pageTitle: string;
  pageSubtitle: string;
  emptyMessage: string;
  searchPlaceholder: string;
  // Optional condition — filters data after fetch without touching component or facade
  filterKey?: string;
  filterValue?: string;
}
