import { Provider } from "react-redux";
import { store } from "../redux";

export default function ReduxToolkitProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  return <Provider store={store}>{children}</Provider>;
}
