export interface Course {
  id?: number;
  depart_lat: number;
  depart_long: number;
  arrivee_lat: number;
  arrivee_long: number;
  prix: number;
  duree: number;
  status: string;

  driver?: any;
  client?: any;
}