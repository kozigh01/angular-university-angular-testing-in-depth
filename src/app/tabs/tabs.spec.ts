import { beforeEach, describe, expect, it, vi } from 'vitest';
import { TabsComponent } from './tabs';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TabData } from './tabs.model';
import { MOCK_TABS } from '../testing/testing-data';
import { DebugElement } from '@angular/core';
import { By } from '@angular/platform-browser';

describe('TabsComponent', () => {
  let component: TabsComponent;
  let fixture: ComponentFixture<TabsComponent>;
  let de: DebugElement;
  const mockTabs: TabData[] = MOCK_TABS;

  beforeEach(async () => {
    try {
      await TestBed.configureTestingModule({
        imports: [TabsComponent],
      }).compileComponents();

      fixture = TestBed.createComponent(TabsComponent);
      fixture.componentRef.setInput('tabs', mockTabs);
      fixture.detectChanges();
      component = fixture.componentInstance;
      de = fixture.debugElement;
    } catch (error) {
      console.error('Before EACH ERROR: ', error);
      throw error;
    }
  });

  it('should create the tabs component', () => {
    expect(component).toBeDefined();
  });

  it('should render the correct number of tab buttons', () => {
    const tabButtons = de.queryAll(By.css('.tab-link'));
    expect(tabButtons.length).toBe(2);

    const button1: HTMLElement = tabButtons[0].nativeElement;
    expect(button1.textContent.trim()).toEqual('Beginner');

    const button2: HTMLElement = tabButtons[1].nativeElement;
    expect(button2.textContent.trim()).toEqual('Advanced');
  });

  it('should apply the active class to the selected tab', () => {
    fixture.componentRef.setInput('activeTab', 'advanced');
    fixture.detectChanges();

    const button = de.query(By.css('.tab-link.active'));
    const ne: HTMLButtonElement = button.nativeElement;
    console.log(button);
    expect(button).not.toBeNull();
    expect(ne.textContent.trim()).toBe('Advanced');
    expect(ne.classList).toContain("active");
  });

  it('should emit activeTab when a tab is clicked', () => {
    const button = de.query(By.css(".tab-link:last-child"));
    const buttonEl: HTMLButtonElement = button.nativeElement;

    expect(buttonEl.classList).not.toContain('active');
    expect(component.activeTab()).not.toBe('advanced');
    
    button.nativeElement.click();
    fixture.detectChanges();
    
    expect(buttonEl.classList).toContain('active');
    expect(component.activeTab()).toBe('advanced');
  });

  it('should emit tabChanged when a tab is clicked', () => {
    const tabChangedSpy = vi.spyOn(component.tabChanged, "emit");

    const button = de.query(By.css(".tab-link:last-child"));
    const buttonEl: HTMLButtonElement = button.nativeElement;

    buttonEl.click();
    fixture.detectChanges();

    expect(tabChangedSpy).toHaveBeenCalledTimes(1);
  });
});
