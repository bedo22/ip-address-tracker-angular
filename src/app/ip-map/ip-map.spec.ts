import { ComponentFixture, TestBed } from '@angular/core/testing';
import { IpMap } from './ip-map';

describe('IpMap', () => {
  let component: IpMap;
  let fixture: ComponentFixture<IpMap>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IpMap],
    }).compileComponents();

    fixture = TestBed.createComponent(IpMap);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
