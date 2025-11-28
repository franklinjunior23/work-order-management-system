import { useState } from "react";
import { IOrderPriority } from "../../../types/models/order";

import { Input } from "../../../components/ui/input";
import Textarea from "../../../components/ui/textarea";
import { Select } from "../../../components/ui/select";
import Button from "../../../components/ui/button";
import { useAppDispatch, useAppSelector } from "../../../redux";
import { createOrder } from "../../../redux/order/orderThunks";
import {
  createOrderSchema,
  type CreateOrderInput,
} from "../schema/create-order-schema";
import { OrderPriorityLabels } from "../../../constants/order";

type PriorityType = keyof typeof IOrderPriority;

export default function FormOrder() {
  const dispatch = useAppDispatch();
  const { technicians } = useAppSelector((state) => state.technicians);
  const [formdata, setFormdata] = useState<CreateOrderInput>({
    title: "",
    description: "",
    client: "",
    priority: "low",
    technicianId: undefined,
  });
  const [errors, setErrors] = useState<
    Partial<Record<keyof CreateOrderInput, string>>
  >({});

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;

    setFormdata((prev) => ({ ...prev, [name]: value }));
    const fieldSchema = createOrderSchema.shape[name as keyof CreateOrderInput];
    const result = fieldSchema.safeParse(value);

    setErrors((prev) => ({
      ...prev,
      [name]: result.success ? undefined : result.error.issues[0].message,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    e.stopPropagation();

    const result = createOrderSchema.safeParse(formdata);
    if (!result.success) {
      const fieldErrors: Partial<Record<keyof CreateOrderInput, string>> = {};
      result.error.issues.forEach((issue) => {
        const field = issue.path[0] as keyof CreateOrderInput;
        fieldErrors[field] = issue.message;
      });
      setErrors(fieldErrors);
      return;
    }
    dispatch(createOrder(result.data));
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3">
      <Input
        label="Título"
        name="title"
        value={formdata.title}
        onChange={handleChange}
        error={errors.title}
      />
      <Textarea
        label="Descripción"
        name="description"
        value={formdata.description}
        onChange={handleChange}
        error={errors.description}
      />
      <Input
        label="Cliente"
        name="client"
        value={formdata.client}
        onChange={handleChange}
        error={errors.client}
      />
      <div className="flex justify-between items-center">
        <Select
          options={Object.keys(OrderPriorityLabels).map((priority) => ({
            value: priority,
            label: OrderPriorityLabels[priority as PriorityType],
          }))}
          value={formdata.priority}
          onChange={(value) =>
            setFormdata((prev) => ({
              ...prev,
              priority: value as PriorityType,
            }))
          }
          label="Prioridad"
          error={errors.priority}
        />
        <Select
          label="Técnico Asignado"
          error={errors.technicianId}
          options={[
            { value: null, label: "Sin Asignar" },
            ...technicians.map((tech) => ({
              value: tech.id,
              label: tech.name,
            })),
          ]}
          value={formdata.technicianId ?? null}
          onChange={(value) =>
            setFormdata((prev) => ({ ...prev, technicianId: value as number }))
          }
        />
      </div>

      <Button type="submit" className="self-start mt-2">
        Crear Orden
      </Button>
    </form>
  );
}
