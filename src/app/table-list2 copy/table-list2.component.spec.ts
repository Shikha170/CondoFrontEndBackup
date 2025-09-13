import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TableList2Component2 } from './table-list2.component';

describe('TableList2Component', () => {
  let component: TableList2Component2;
  let fixture: ComponentFixture<TableList2Component2>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TableList2Component2]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TableList2Component2);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
