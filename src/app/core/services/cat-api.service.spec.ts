import { TestBed } from '@angular/core/testing';
import {
  HttpClientTestingModule,
  HttpTestingController,
} from '@angular/common/http/testing';
import { CatApiService } from './cat-api.service';
import { Breed, CatImage } from '../models/cat.model';

describe('CatApiService', () => {
  let service: CatApiService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [CatApiService],
    });

    service = TestBed.inject(CatApiService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should request list of breeds', () => {
    const mockBreeds: Breed[] = [
      { id: 'abys', name: 'Abyssinian' },
      { id: 'aege', name: 'Aegean' },
    ];

    service.getBreeds().subscribe((breeds) => {
      expect(breeds).toEqual(mockBreeds);
    });

    const req = httpMock.expectOne('http://localhost:3000/api/breeds');
    expect(req.request.method).toBe('GET');
    req.flush(mockBreeds);
  });

  it('should request images by breed id with limit param', () => {
    const mockImages: CatImage[] = [
      { id: '1', url: 'https://example.com/1.jpg' },
      { id: '2', url: 'https://example.com/2.jpg' },
    ];
    const breedId = 'abys';

    service.getImagesByBreedId(breedId, 2).subscribe((images) => {
      expect(images).toEqual(mockImages);
    });

    const req = httpMock.expectOne('http://localhost:3000/api/imagesbybreedid');
    expect(req.request.method).toBe('GET');
    expect(req.request.params.get('breed_id')).toBe(breedId);
    expect(req.request.params.get('limit')).toBe('2');
    req.flush(mockImages);
  });
});
