import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { App } from './app';
import { routes } from './app.routes';
import { UtilityService } from './core/services/utility.service';
import { computeLinearRegression } from './shared/utils/regression.util';

describe('EHOS Phase 1 App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter(routes)],
    }).compileComponents();
  });

  it('should create the root app shell', () => {
    const fixture = TestBed.createComponent(App);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should initialize UtilityService with the 4 Figma billing periods', () => {
    const utilityService = TestBed.inject(UtilityService);
    const records = utilityService.records();
    expect(records.length).toBe(4);
    expect(records[0].billingPeriod).toBe('December 2026');
    expect(records[0].combinedExpense).toBe(587800);
  });

  it('should compute accurate OLS linear regression projections', () => {
    const result = computeLinearRegression(
      [
        { label: 'M1', value: 100 },
        { label: 'M2', value: 200 },
        { label: 'M3', value: 300 },
      ],
      ['M4']
    );
    expect(result.slope).toBeCloseTo(100);
    expect(result.rSquared).toBeCloseTo(1);
    expect(result.nextValue).toBe(400);
    expect(result.trend).toBe('increasing');
  });
});
