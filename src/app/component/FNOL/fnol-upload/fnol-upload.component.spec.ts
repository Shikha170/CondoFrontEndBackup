import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FnolUploadComponent } from './fnol-upload.component';

describe('FnolUploadComponent', () => {
  let component: FnolUploadComponent;
  let fixture: ComponentFixture<FnolUploadComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FnolUploadComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FnolUploadComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
