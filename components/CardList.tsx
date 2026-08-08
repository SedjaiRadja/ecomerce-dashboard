import { Card } from "@/components/ui/card";

type Order = {
  _id: string;
  totalPrice: number;
  status: string;
  createdAt: string;
  user: {
    name: string;
    email: string;
  };
};

type Props = {
  title: string;
  orders: Order[];
};

export const CardList = ({ title, orders }: Props) => {
  return (
    <div>
      <h1 className="font-medium text-lg mb-6">{title}</h1>

      <div className="flex flex-col gap-3">
        {orders.map((order) => (
          <Card
            key={order._id}
            className="flex flex-row items-center justify-between p-4"
          >
            <div className="flex flex-col">
              <p className="font-medium text-sm">{order.user.name}</p>

              <p className="text-xs text-muted-foreground">
                {order.user.email}
              </p>
            </div>

            <div className="flex flex-col items-end">
              <p className="font-medium">{order.totalPrice} DA</p>

              <p className="text-xs capitalize text-muted-foreground">
                {order.status}
              </p>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};
