import { TestBed } from '@angular/core/testing';

import { MultaService } from './multa';
import { provideHttpClient } from '@angular/common/http';

describe('Multa', () => {
  let service: MultaService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient()]
    });
    service = TestBed.inject(MultaService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
