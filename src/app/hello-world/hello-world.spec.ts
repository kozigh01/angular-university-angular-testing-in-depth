import { beforeEach, describe, expect, it } from 'vitest';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HelloWorld } from './hello-world';
import { DebugElement } from '@angular/core';

describe.only('HelloWorld', () => {
  let fixture: ComponentFixture<HelloWorld>;
  let de: DebugElement;
  let el: HTMLElement;
  let component: HelloWorld;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HelloWorld],
    }).compileComponents();

    fixture = TestBed.createComponent(HelloWorld);
    de = fixture.debugElement;
    el = de.nativeElement;
    component = fixture.componentInstance;

    fixture.detectChanges();
  });

  it('should create the component', () => {
    expect(fixture.componentInstance).toBeDefined();
  });

  it('should display the message', () => {
    const h1 = el.querySelector('h1');
    expect(h1).toBeDefined();

    const content = h1?.textContent;
    expect(content).toBe(component.message);
  });
});
