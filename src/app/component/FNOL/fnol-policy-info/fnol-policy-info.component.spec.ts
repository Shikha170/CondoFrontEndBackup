import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FnolPolicyInfoComponent } from './fnol-policy-info.component';

describe('FnolPolicyInfoComponent', () => {
  let component: FnolPolicyInfoComponent;
  let fixture: ComponentFixture<FnolPolicyInfoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FnolPolicyInfoComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FnolPolicyInfoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
