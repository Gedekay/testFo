import { Component, signal } from '@angular/core';
import { AdminService } from '../../services/admin.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import Chart from 'chart.js/auto';

@Component({
  selector: 'app-home',
  imports: [FormsModule, CommonModule],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  stats = signal<any>(null);
  revenue = signal<any>(null);

  chart: any;

  constructor(private admin: AdminService) {}

  ngOnInit(): void {
    this.loadStats();
    this.loadRevenue();
  }

  ngAfterViewInit(): void {}

  loadStats() {
    this.admin.getStats().subscribe(res => {
      this.stats.set(res);
    });
  }

  loadRevenue() {
    this.admin.getDailyRevenue().subscribe(res => {
      this.revenue.set(res);

      setTimeout(() => {
        this.initChart();
      }, 0);
    });
  }

  initChart() {
    if (this.chart) {
      this.chart.destroy();
    }

    const data = this.revenue();

    this.chart = new Chart('revenueChart', {
      type: 'line',
      data: {
        labels: data.days, // ex: ["Lun","Mar","Mer"...]
        datasets: [
          {
            label: 'Revenus ($)',
            data: data.values,
            borderColor: '#3b82f6',
            backgroundColor: 'rgba(59,130,246,0.1)',
            fill: true,
            tension: 0.4,
            pointRadius: 4,
          }
        ]
      },
      options: {
        responsive: true,
        plugins: {
          legend: {
            display: false
          }
        },
        scales: {
          x: {
            grid: { display: false }
          },
          y: {
            grid: { color: '#f1f5f9' }
          }
        }
      }
    });
  }
}