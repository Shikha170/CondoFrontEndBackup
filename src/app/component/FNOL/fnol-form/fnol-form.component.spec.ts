import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FnolFormComponent } from './fnol-form.component';

describe('FnolFormComponent', () => {
  let component: FnolFormComponent;
  let fixture: ComponentFixture<FnolFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FnolFormComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FnolFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
