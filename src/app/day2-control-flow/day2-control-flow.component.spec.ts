import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Day2ControlFlowComponent } from './day2-control-flow.component';

describe('Day2ControlFlowComponent', () => {
  let component: Day2ControlFlowComponent;
  let fixture: ComponentFixture<Day2ControlFlowComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Day2ControlFlowComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Day2ControlFlowComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
