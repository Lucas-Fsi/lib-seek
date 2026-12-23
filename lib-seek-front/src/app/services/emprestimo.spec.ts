import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';

import { EmprestimoService } from './emprestimo';

describe('EmprestimoService', () => {
  let service: EmprestimoService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient()]
    });
    service = TestBed.inject(EmprestimoService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
