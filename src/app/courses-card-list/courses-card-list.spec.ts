import { ComponentFixture, TestBed } from '@angular/core/testing';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { CoursesCardList } from './courses-card-list';
import { DebugElement } from '@angular/core';
import { MOCK_COURSES } from '../testing/testing-data';
import { By } from '@angular/platform-browser';
import { provideRouter } from '@angular/router';
import { E } from '@angular/cdk/keycodes';
import { CoursesDialog } from '../courses-dialog/courses-dialog';

describe('CoursesCardList tests', () => {
  let fixture: ComponentFixture<CoursesCardList>;
  let de: DebugElement;
  let component: CoursesCardList;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CoursesCardList, CoursesDialog],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(CoursesCardList);
    de = fixture.debugElement;
    component = fixture.componentInstance;

    fixture.componentRef.setInput('courses', MOCK_COURSES);
    fixture.detectChanges();
  });

  it('should create CoursesCardList', () => {
    expect(de).toBeDefined();
  });

  it('should display the course list', () => {
    const courses = de.queryAll(By.css('.course-card'));

    expect(courses).toHaveLength(2);

    const titleEl1 = courses[0].query(By.css('.card-title')).nativeElement;
    expect(titleEl1.textContent).toContain('Beginner Course');
    const descriptionEl1 = courses[0].query(By.css('.card-content')).nativeElement;
    expect(descriptionEl1.textContent).toContain('Theory');

    const titleEl2 = courses[1].query(By.css('.card-title')).nativeElement;
    expect(titleEl2.textContent).toContain('Advanced Course');
    const descriptionEl2 = courses[1].query(By.css('.card-content')).nativeElement;
    expect(descriptionEl2.textContent).toContain('Practice');
  });

  it('should display message when no courses available', () => {
    fixture.componentRef.setInput('courses', []);
    fixture.detectChanges();

    const emptyEl = de.query(By.css('.no-courses'));
    expect(emptyEl).toBeTruthy();
    const msg = emptyEl.nativeElement.textContent.trim();
    expect(msg).toBe('No courses found.');
  });

  it.only('should open dialog when clicking the edit button', () => {
    const spy = vi.spyOn(component, 'editCourse');

    // const card1 = de.query(By.css('.course-card:first-child'));
    // const btn1: HTMLButtonElement = card1.query(By.css('.edit-btn')).nativeElement;
    // expect(btn1).toBeTruthy();

    const editBtn: HTMLButtonElement = de.query(By.css('button img[alt*="Edit"]')).nativeElement;
    expect(editBtn).toBeTruthy();

    editBtn.click();
    fixture.detectChanges();

    expect(spy).toHaveBeenCalledTimes(1);

    const courseForm = de.parent?.query(By.css('.course-form'));
    // const courseForm = document.querySelectorAll('.course-form')[0];
    expect(courseForm, "The edit course form should be visible").toBeTruthy();

    const title = courseForm?.query(By.css('.modal-title')).nativeElement;
    expect(title).toBeTruthy();
    expect(title.textContent).toBe('Beginner Course')
  });
});
