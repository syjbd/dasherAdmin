import request from '@/utils/http';

export const menuList = (): Promise<App.RequestTableResult> => {
  return request.get(`/dasher/menu/index`);
};
