/** Тип события для афиши на сайте (цвет плаката и фильтр) */
export type EventCategory = 'MASTER' | 'MUSIC' | 'GAME' | 'TALK';

export interface IEvent {
  id: string;
  title: string;
  content: string;
  phone: string;
  age: number;
  place: string;
  eventTime: string;
  /** Время окончания (необязательное); null — не указано */
  eventTimeEnd?: string | null;
  /** null — тип не указан (старые события); сайт угадывает его по названию */
  category?: EventCategory | null;
  isDeleted: boolean;
  /** Ссылка на покупку билета (касса) */
  ticketUrl?: string | null;
  /** Билет можно купить по Пушкинской карте */
  isPushkin: boolean;
}

export interface EventQuery {
  isDeleted?: boolean;
  limit?: number;
  page?: number;
  search?: string;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}
