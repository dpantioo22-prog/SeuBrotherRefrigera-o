export interface Review {
  id: string;
  name: string;
  rating: number;
  comment: string;
  date: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  highlight?: boolean;
}

export interface ScheduleForm {
  name: string;
  phone: string;
  service: string;
  date: string;
  time: string;
  street: string;
  number: string;
  complement?: string;
  neighborhood: string;
  city: string;
  notes?: string;
}
