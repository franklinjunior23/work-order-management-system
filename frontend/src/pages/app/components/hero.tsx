import ButtonCreate from "./buttons/dialog-create";

export default function Hero() {
  return (
    <header className="sm:flex justify-between items-center mb-5  ">
      <div>
        <h2 className="text-3xl font-semibold">
          Gestión de Órdenes de Servicio
        </h2>
        <span className="block w-[80%] mt-2 text-gray-500 ">
          Centraliza el control, registro y seguimiento de todas las órdenes de
          servicio en una única plataforma.
        </span>
      </div>
      <div className="mt-5 sm:mt-0">
        <ButtonCreate />
      </div>
    </header>
  );
}
