import request from '@/utils/http';
import { IUserItem } from './type';

export const adminLogin = (params: any): Promise<App.RequestTableResult<IUserItem>> => {
  return request.post(`/dasher/account/login`, params);
};
