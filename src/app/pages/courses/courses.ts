import { Component, computed, signal } from '@angular/core';
import { AdminService } from '../../services/admin.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-courses',
  imports: [CommonModule, FormsModule],
  templateUrl: './courses.html',
  styleUrl: './courses.css',
})
export class Courses {
 courses = signal<any[]>([]);
  filterStatus = signal<string>('');

  constructor(private admin: AdminService) {}

  ngOnInit(): void {
    this.loadCourses();
  }

  loadCourses() {
    this.admin.getCourses().subscribe((res: any) => {
      this.courses.set(res);
    });
  }

  // 🔥 computed signal (remplace getter)
  filteredCourses = computed(() => {
    const status = this.filterStatus();
    const list = this.courses();

    if (!status) return list;
    return list.filter(c => c.status === status);
  });

  // actions UI
  setFilter(event: Event) {
    const value = (event.target as HTMLSelectElement).value;
    this.filterStatus.set(value);
  }
}