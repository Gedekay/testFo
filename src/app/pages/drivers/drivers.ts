import { Component, computed, signal } from '@angular/core';
import { AdminService } from '../../services/admin.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-drivers',
  imports: [CommonModule, FormsModule],
  templateUrl: './drivers.html',
  styleUrl: './drivers.css',
})
export class Drivers {
drivers = signal<any[]>([]);


  search = signal('');


  currentPage = signal(1);
  pageSize = 5;

  constructor(private admin: AdminService) {}

  ngOnInit(): void {
    this.load();
  }

  load() {
    this.admin.getDrivers().subscribe((res: any) => {
      this.drivers.set(res);
    });
  }

  filteredDrivers = computed(() => {
    const term = this.search().toLowerCase();

    return this.drivers().filter(d =>
      d.fullname.toLowerCase().includes(term) ||
      d.username.toLowerCase().includes(term)
    );
  });

 
  paginatedDrivers = computed(() => {
    const start = (this.currentPage() - 1) * this.pageSize;
    return this.filteredDrivers().slice(start, start + this.pageSize);
  });

  totalPages = computed(() => {
    return Math.ceil(this.filteredDrivers().length / this.pageSize);
  });

  nextPage() {
    if (this.currentPage() < this.totalPages()) {
      this.currentPage.update(p => p + 1);
    }
  }

  prevPage() {
    if (this.currentPage() > 1) {
      this.currentPage.update(p => p - 1);
    }
  }

  validate(id: number) {
    this.admin.validateDriver(id).subscribe(() => this.load());
  }

  block(id: number) {
    this.admin.blockDriver(id).subscribe(() => this.load());
  }

  unblock(id: number) {
    this.admin.unblockDriver(id).subscribe(() => this.load());
  }
}