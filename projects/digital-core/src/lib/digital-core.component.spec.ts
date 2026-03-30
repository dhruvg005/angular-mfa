import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DigitalCoreComponent } from './digital-core.component';

describe('DigitalCoreComponent', () => {
  let component: DigitalCoreComponent;
  let fixture: ComponentFixture<DigitalCoreComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DigitalCoreComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(DigitalCoreComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
