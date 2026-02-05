import UseState from "./hook/useState";
import UseEffect from "./hook/useEffect";
import UseReducer from "./hook/useReducer";
import UseRef from "./hook/useRef";
import UseMemo from "./hook/useMemo";
import UseCallback from "./hook/useCallback";



import FetchAPI from "./api/Fetchapi";
import AsyncAPI from "./api/AsyncAPI";
import AxiosAPI from "./api/AxiosAPI";
export default function App() {
  return (
    <div>
      
      <UseState />
      <UseEffect />
      <UseReducer />
      <UseRef />
      <UseMemo />
      <UseCallback />


    <FetchAPI />
      <AsyncAPI />
      <AxiosAPI />
    </div>
  );


}
