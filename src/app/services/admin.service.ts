import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { User } from '../models/user.model';

@Injectable({
  providedIn: 'root'
})
export class AdminService {

  private api = 'http://localhost:3000/admin';

  constructor(private http: HttpClient) {}

  getCourses() {
    return this.http.get(`${this.api}/courses`);
  }
  getDrivers() {
    return this.http.get(`${this.api}/drivers`);
  }

  validateDriver(id: number) {
    return this.http.post(`${this.api}/validate/${id}`, {});
  }

  blockDriver(id: number) {
    return this.http.post(`${this.api}/block/${id}`, {});
  }

  unblockDriver(id: number) {
    return this.http.post(`${this.api}/unblock/${id}`, {});
  }

  getDriverCourses(id: number) {
    return this.http.get(`${this.api}/driver-courses/${id}`);
  }

  getDriverRatings(id: number) {
    return this.http.get(`${this.api}/driver-ratings/${id}`);
  }

  getDriverStats(id: number) {
    return this.http.get(`${this.api}/driver-stats/${id}`);
  }

  getStats() {
    return this.http.get(`${this.api}/stats`);
  }

  getDailyRevenue() {
    return this.http.get(`${this.api}/revenue/daily`);
  }
}