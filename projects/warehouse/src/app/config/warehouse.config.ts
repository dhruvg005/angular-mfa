import { IListPageConfig } from 'digital-core';

export const WarehouseConfig: IListPageConfig = {
  apiEndpoint: '/api/warehouse',
  searchKeys: ['sku', 'name'],
  columns: [
    { key: 'id', label: '#', width: '60px' },
    { key: 'sku', label: 'SKU' },
    { key: 'name', label: 'Item Name' },
    { key: 'quantity', label: 'Quantity' },
    { key: 'location', label: 'Location' },
    { key: 'status', label: 'Status' },
  ],
  detailRoute: '/warehouse',
  pageTitle: 'Warehouse',
  pageSubtitle: 'Manage inventory and stock levels',
  emptyMessage: 'No items found',
  searchPlaceholder: 'Search by SKU or item name...',
};
