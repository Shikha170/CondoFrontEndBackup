import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FnolReviewSubmitComponent } from './fnol-review-submit.component';

describe('FnolReviewSubmitComponent', () => {
  let component: FnolReviewSubmitComponent;
  let fixture: ComponentFixture<FnolReviewSubmitComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FnolReviewSubmitComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FnolReviewSubmitComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
