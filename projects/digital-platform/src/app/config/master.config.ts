export const PAGE_KEYS = {
  shipments: 'shipments',
  warehouse: 'warehouse',
} as const;

export type PageKey = typeof PAGE_KEYS[keyof typeof PAGE_KEYS];

// Central registry — add a new MFE here and routing/nav picks it up automatically
export const MASTER_CONFIG: Record<PageKey, { route: string; label: string; icon: string }> = {
  [PAGE_KEYS.shipments]: {
    route: '/shipments',
    label: 'Shipments',
    icon: '📦',
  },
  [PAGE_KEYS.warehouse]: {
    route: '/warehouse',
    label: 'Warehouse',
    icon: '🏭',
  },
};
