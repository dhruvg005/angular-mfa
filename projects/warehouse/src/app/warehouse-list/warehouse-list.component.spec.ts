import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter } from '@angular/router';
import { WarehouseListComponent } from './warehouse-list.component';

const mockItems = [
  {
    id: '1',
    sku: 'SKU001',
    name: 'Widget A',
    quantity: 100,
    location: 'A1',
    status: 'In Stock',
    category: 'Electronics',
  },
  {
    id: '2',
    sku: 'SKU002',
    name: 'Widget B',
    quantity: 50,
    location: 'B2',
    status: 'Low Stock',
    category: 'Hardware',
  },
];

describe('WarehouseListComponent', () => {
  let component: WarehouseListComponent;
  let fixture: ComponentFixture<WarehouseListComponent>;
  let httpMock: HttpTestingController;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [WarehouseListComponent],
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        provideRouter([]),
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(WarehouseListComponent);
    component = fixture.componentInstance;
    httpMock = TestBed.inject(HttpTestingController);
    fixture.detectChanges();
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should create', () => {
    httpMock.expectOne('/api/warehouse').flush(mockItems);
    expect(component).toBeTruthy();
  });

  it('should load warehouse items on init', () => {
    httpMock.expectOne('/api/warehouse').flush(mockItems);
    expect(component.allItems.length).toBe(2);
    expect(component.rows.length).toBe(2);
  });

  it('should filter items by SKU', () => {
    httpMock.expectOne('/api/warehouse').flush(mockItems);
    component.onSearch('SKU001');
    expect(component.rows.length).toBe(1);
  });

  it('should filter items by name', () => {
    httpMock.expectOne('/api/warehouse').flush(mockItems);
    component.onSearch('Widget B');
    expect(component.rows.length).toBe(1);
  });

  it('should return all items when search is empty', () => {
    httpMock.expectOne('/api/warehouse').flush(mockItems);
    component.onSearch('');
    expect(component.rows.length).toBe(2);
  });

  it('should return no results for unmatched search', () => {
    httpMock.expectOne('/api/warehouse').flush(mockItems);
    component.onSearch('NOMATCH');
    expect(component.rows.length).toBe(0);
  });
});
