import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter } from '@angular/router';
import { ShipmentsListComponent } from './shipments-list.component';

const mockShipments = [
  {
    id: '1',
    trackingNumber: 'TRK001',
    destination: 'New York',
    status: 'In Transit',
    estimatedDelivery: '2024-01-15',
    carrier: 'UPS',
    weight: '2kg',
  },
  {
    id: '2',
    trackingNumber: 'TRK002',
    destination: 'Los Angeles',
    status: 'Delivered',
    estimatedDelivery: '2024-01-14',
    carrier: 'FedEx',
    weight: '5kg',
  },
];

describe('ShipmentsListComponent', () => {
  let component: ShipmentsListComponent;
  let fixture: ComponentFixture<ShipmentsListComponent>;
  let httpMock: HttpTestingController;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ShipmentsListComponent],
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        provideRouter([]),
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(ShipmentsListComponent);
    component = fixture.componentInstance;
    httpMock = TestBed.inject(HttpTestingController);
    fixture.detectChanges();
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should create', () => {
    httpMock.expectOne('/api/shipments').flush(mockShipments);
    expect(component).toBeTruthy();
  });

  it('should load shipments on init', () => {
    httpMock.expectOne('/api/shipments').flush(mockShipments);
    expect(component.allShipments.length).toBe(2);
    expect(component.rows.length).toBe(2);
  });

  it('should filter shipments by tracking number', () => {
    httpMock.expectOne('/api/shipments').flush(mockShipments);
    component.onSearch('TRK001');
    expect(component.rows.length).toBe(1);
  });

  it('should filter shipments by destination', () => {
    httpMock.expectOne('/api/shipments').flush(mockShipments);
    component.onSearch('Los Angeles');
    expect(component.rows.length).toBe(1);
  });

  it('should return all shipments when search is empty', () => {
    httpMock.expectOne('/api/shipments').flush(mockShipments);
    component.onSearch('');
    expect(component.rows.length).toBe(2);
  });

  it('should return no results for unmatched search', () => {
    httpMock.expectOne('/api/shipments').flush(mockShipments);
    component.onSearch('NOMATCH');
    expect(component.rows.length).toBe(0);
  });
});
