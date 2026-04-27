import { ComponentFixture, TestBed } from '@angular/core/testing';
import { beforeEach, describe, expect, it } from 'vitest';
import { Courses } from './courses';
import { CoursesService } from '../services/courses.service';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter } from '@angular/router';
import { DebugElement } from '@angular/core';
import { MOCK_COURSES } from '../testing/testing-data';
import { By } from '@angular/platform-browser';
import { afterEach } from 'node:test';

describe('Courses tests', () => {
  let component: Courses;
  let fixture: ComponentFixture<Courses>;
  let de: DebugElement;
  let httpMock: HttpTestingController;

  beforeEach(async () => {
    TestBed.configureTestingModule({
      imports: [Courses],
      providers: [
        CoursesService,
        provideHttpClient(),
        provideHttpClientTesting(),
        provideRouter([]),
      ],
    });

    afterEach(() => {
      httpMock.verify();
    });

    fixture = TestBed.createComponent(Courses);
    de = fixture.debugElement;
    component = fixture.componentInstance;
    httpMock = TestBed.inject(HttpTestingController);
    fixture.detectChanges();
  });

  it('should create courses component', () => {
    expect(de).toBeTruthy();
  });

  it('should load courses and filter by category', async () => {
    const req = httpMock.expectOne('/api/courses');
    req.flush({ payload: MOCK_COURSES });
    await fixture.whenStable(); // all pending asynchronous actions are finished
    fixture.detectChanges();

    const courseTitles = de.queryAll(By.css('.course-card .card-title'));
    expect(courseTitles).toHaveLength(1);
    const titleEl = courseTitles[0].nativeElement as HTMLElement;
    expect(titleEl.textContent).toBe('Beginner Course');
  });

  it('should show advanced courses when tab clicked', async () => {
    const req = httpMock.expectOne('/api/courses');
    req.flush({ payload: MOCK_COURSES });
    await fixture.whenStable();
    fixture.detectChanges();

    const tabs = de.queryAll(By.css('.tab-link'));
    const advancedTabs = tabs.filter((t) => t.nativeElement.textContent.trim() == 'Advanced');
    expect(advancedTabs).toHaveLength(1);

    const advancedTab: HTMLButtonElement = advancedTabs[0].nativeElement;
    advancedTab.click();
    fixture.detectChanges();

    const courses = de.queryAll(By.css('courses-card-list .card-title'));
    expect(courses).toHaveLength(1);
    const advancedCourse = courses[0].nativeElement as HTMLElement;
    expect(advancedCourse.textContent.trim()).toBe('Advanced Course');
  });
});
