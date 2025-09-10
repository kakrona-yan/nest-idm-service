export interface StandardResponse<T = any> {
  code: string;
  title: string;
  message: string;
  data: T;
  traced_id: string;
}
