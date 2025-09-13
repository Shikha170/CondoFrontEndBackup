import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TableList2Component } from './table-list2.component';

describe('TableList2Component', () => {
  let component: TableList2Component;
  let fixture: ComponentFixture<TableList2Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TableList2Component]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TableList2Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
