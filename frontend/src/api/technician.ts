import instanceAxios from "../utils/axios";

export async function GetTechniciansRequest() {
  const res = await instanceAxios.get("/technician");
  return res.data;
}
