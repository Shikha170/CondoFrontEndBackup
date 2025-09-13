import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FnolIncidentDetailsComponent } from './fnol-incident-details.component';

describe('FnolIncidentDetailsComponent', () => {
  let component: FnolIncidentDetailsComponent;
  let fixture: ComponentFixture<FnolIncidentDetailsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FnolIncidentDetailsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FnolIncidentDetailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
