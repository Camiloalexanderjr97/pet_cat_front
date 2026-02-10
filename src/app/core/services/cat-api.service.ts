import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Breed, CatImage } from '../models/cat.model';

@Injectable({ providedIn: 'root' })
export class CatApiService {
  private readonly baseUrl = 'http://localhost:3000/api';

  constructor(private readonly http: HttpClient) {}

  getBreeds(): Observable<Breed[]> {
    return this.http.get<Breed[]>(`${this.baseUrl}/breeds`);
  }

  getImagesByBreedId(breedId: string, limit = 5): Observable<CatImage[]> {
    return this.http.get<CatImage[]>(`${this.baseUrl}/imagesbybreedid`, {
      params: {
        breed_id: breedId,
        limit: limit.toString(),
      },
    });
  }
}
