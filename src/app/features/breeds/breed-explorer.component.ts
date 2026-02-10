import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CatApiService } from '../../core/services/cat-api.service';
import { Breed, CatImage } from '../../core/models/cat.model';

@Component({
  selector: 'app-breed-explorer',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './breed-explorer.component.html',
  styleUrl: './breed-explorer.component.scss',
})
export class BreedExplorerComponent implements OnInit {
  breeds: Breed[] = [];
  filteredBreeds: Breed[] = [];
  selectedBreedId: string | null = null;
  selectedBreed: Breed | null = null;
  images: CatImage[] = [];
  currentImageIndex = 0;
  filterText = '';
  isLoadingBreeds = false;
  isLoadingImages = false;
  errorMessage = '';
  pageSize = 10;
  currentPage = 1;

  constructor(private readonly catApiService: CatApiService) {}

  ngOnInit(): void {
    this.loadBreeds();
  }

  loadBreeds(): void {
    this.isLoadingBreeds = true;
    this.errorMessage = '';
    this.catApiService.getBreeds().subscribe({
      next: (breeds) => {
        this.breeds = breeds;
        this.filteredBreeds = breeds;
        this.currentPage = 1;
      },
      error: () => {
        this.errorMessage = 'Error cargando las razas de gatos.';
      },
      complete: () => {
        this.isLoadingBreeds = false;
      },
    });
  }

  onBreedChange(): void {
    this.selectedBreed = this.breeds.find((b) => b.id === this.selectedBreedId) ?? null;
    this.currentImageIndex = 0;
    if (this.selectedBreedId) {
      this.loadImages(this.selectedBreedId);
    } else {
      this.images = [];
    }
  }

  loadImages(breedId: string): void {
    this.isLoadingImages = true;
    this.images = [];
    this.currentImageIndex = 0;
    this.catApiService.getImagesByBreedId(breedId, 8).subscribe({
      next: (images) => {
        this.images = images;
        this.currentImageIndex = 0;
      },
      error: () => {
        this.errorMessage = 'Error cargando las imágenes de la raza seleccionada.';
      },
      complete: () => {
        this.isLoadingImages = false;
      },
    });
  }

  get currentImage(): CatImage | null {
    if (!this.images.length) {
      return null;
    }
    return this.images[this.currentImageIndex] ?? this.images[0];
  }

  nextImage(): void {
    if (!this.images.length) {
      return;
    }
    this.currentImageIndex = (this.currentImageIndex + 1) % this.images.length;
  }

  prevImage(): void {
    if (!this.images.length) {
      return;
    }
    this.currentImageIndex =
      (this.currentImageIndex - 1 + this.images.length) % this.images.length;
  }

  selectImage(index: number): void {
    if (!this.images.length) {
      return;
    }
    this.currentImageIndex = index;
  }

  get totalPages(): number {
    if (!this.filteredBreeds.length) {
      return 1;
    }
    return Math.ceil(this.filteredBreeds.length / this.pageSize);
  }

  get pageStartIndex(): number {
    if (!this.filteredBreeds.length) {
      return 0;
    }
    return (this.currentPage - 1) * this.pageSize + 1;
  }

  get pageEndIndex(): number {
    if (!this.filteredBreeds.length) {
      return 0;
    }
    return Math.min(this.currentPage * this.pageSize, this.filteredBreeds.length);
  }

  private clampCurrentPage(): void {
    if (this.currentPage > this.totalPages) {
      this.currentPage = this.totalPages;
    }
    if (this.currentPage < 1) {
      this.currentPage = 1;
    }
  }

  nextPage(): void {
    if (this.currentPage < this.totalPages) {
      this.currentPage += 1;
    }
  }

  prevPage(): void {
    if (this.currentPage > 1) {
      this.currentPage -= 1;
    }
  }

  get pagedBreeds(): Breed[] {
    if (!this.filteredBreeds.length) {
      return [];
    }
    this.clampCurrentPage();
    const start = (this.currentPage - 1) * this.pageSize;
    return this.filteredBreeds.slice(start, start + this.pageSize);
  }

  applyFilter(): void {
    const term = this.filterText.trim().toLowerCase();
    if (!term) {
      this.filteredBreeds = this.breeds;
      this.currentPage = 1;
      return;
    }

    this.filteredBreeds = this.breeds.filter((breed) => {
      const name = breed.name?.toLowerCase() ?? '';
      const origin = breed.origin?.toLowerCase() ?? '';
      const temperament = breed.temperament?.toLowerCase() ?? '';
      return (
        name.includes(term) ||
        origin.includes(term) ||
        temperament.includes(term)
      );
    });
    this.currentPage = 1;
  }

  onPageSizeChange(size: number): void {
    this.pageSize = size || 10;
    this.currentPage = 1;
  }
}
