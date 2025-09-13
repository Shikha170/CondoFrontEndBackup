import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdjDashboardComponent } from './adj-dashboard.component';

describe('AdjDashboardComponent', () => {
  let component: AdjDashboardComponent;
  let fixture: ComponentFixture<AdjDashboardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdjDashboardComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AdjDashboardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
