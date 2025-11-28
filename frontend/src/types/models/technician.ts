import type { IOrder } from "./order";

export interface Itechnician {
  id: number;
  name: string;
  email: string;
  specialty: string;
  active: boolean;

  orders?: IOrder[];
}
