import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { BreedExplorerComponent } from './breed-explorer.component';
import { CatApiService } from '../../core/services/cat-api.service';
import { Breed } from '../../core/models/cat.model';

describe('BreedExplorerComponent', () => {
  let component: BreedExplorerComponent;
  let fixture: ComponentFixture<BreedExplorerComponent>;
  let catApiServiceSpy: jasmine.SpyObj<CatApiService>;

  beforeEach(async () => {
    catApiServiceSpy = jasmine.createSpyObj<CatApiService>('CatApiService', [
      'getBreeds',
      'getImagesByBreedId',
    ]);

    catApiServiceSpy.getBreeds.and.returnValue(of([]));

    await TestBed.configureTestingModule({
      imports: [BreedExplorerComponent],
      providers: [{ provide: CatApiService, useValue: catApiServiceSpy }],
    }).compileComponents();

    fixture = TestBed.createComponent(BreedExplorerComponent);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should load breeds on init', () => {
    fixture.detectChanges();
    expect(catApiServiceSpy.getBreeds).toHaveBeenCalled();
  });

  it('should filter breeds by term', () => {
    const breeds: Breed[] = [
      { id: '1', name: 'Abyssinian', origin: 'Egypt', temperament: 'Active' },
      { id: '2', name: 'Bengal', origin: 'United States', temperament: 'Alert' },
    ];

    component.breeds = breeds;
    component.filteredBreeds = breeds.slice();

    component.filterText = 'bengal';
    component.applyFilter();

    expect(component.filteredBreeds.length).toBe(1);
    expect(component.filteredBreeds[0].name).toBe('Bengal');
  });
});
