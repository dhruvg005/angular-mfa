import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ButtonComponent } from '../../atoms/button/button.component';
import { InputComponent } from '../../atoms/input/input.component';

@Component({
  selector: 'dc-search-bar',
  standalone: true,
  imports: [CommonModule, FormsModule, ButtonComponent, InputComponent],
  templateUrl: './search-bar.component.html',
  styles: `
    .search-bar { display: flex; gap: 8px; align-items: flex-end; }
    .search-bar dc-input { flex: 1; }
  `
})
export class SearchBarComponent {
  @Input() placeholder = 'Search...';
  @Output() search = new EventEmitter<string>();

  query = '';

  onSearch() {
    this.search.emit(this.query.trim());
  }

  onKeyDown(event: KeyboardEvent) {
    if (event.key === 'Enter') this.onSearch();
  }
}
