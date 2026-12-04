import { useApi } from './index';
import { API_ENDPOINTS } from '../endpoints';

/** Почему просмотров нет: не настроено, не авторизовалось, запрос не прошёл */
export type ViewsStatus = 'not-configured' | 'ok' | 'auth-failed' | 'request-failed';

/** Ответ бэкенда: просмотры по путям за N дней */
export interface MetricsViews {
  days: number;
  views: Record<string, number>;
  status: ViewsStatus;
  error?: string;
}

export const useMetricsApi = () => {
  const api = useApi();

  return {
    /** Просмотры по путям: `{ '/post/<slug>': 3054 }` */
    getViews: (days = 30) =>
      api.getWithoutPagination<MetricsViews>(API_ENDPOINTS.metricsViews, {
        params: { days },
      }),
  };
};
