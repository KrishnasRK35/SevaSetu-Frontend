import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StickerFormComponent } from './sticker-form';

describe('StickerFormComponent', () => {
  let component: StickerFormComponent;
  let fixture: ComponentFixture<StickerFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StickerFormComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(StickerFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
