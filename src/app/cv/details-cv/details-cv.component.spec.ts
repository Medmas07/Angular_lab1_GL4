import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { ActivatedRoute, provideRouter } from '@angular/router';
import { ToastrService } from '@openng/ngx-toastr';
import { of } from 'rxjs';
import { CvService } from '../services/cv.service';

import { DetailsCvComponent } from './details-cv.component';

describe('DetailsCvComponent', () => {
  let component: DetailsCvComponent;
  let fixture: ComponentFixture<DetailsCvComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
    imports: [DetailsCvComponent],
    providers: [
      provideHttpClient(),
      provideRouter([]),
      { provide: ActivatedRoute, useValue: { snapshot: { params: { id: 1 } } } },
      { provide: CvService, useValue: { getCvById: () => of(null) } },
      { provide: ToastrService, useValue: { success: () => {}, error: () => {} } },
    ]
})
    .compileComponents();

    fixture = TestBed.createComponent(DetailsCvComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
