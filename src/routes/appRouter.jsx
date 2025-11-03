import { createBrowserRouter } from "react-router";
import Home from "../components/Home";

const appRouter = createBrowserRouter([
  {
    path: "/",
    element: <Home />,
  }
]);

export default appRouter;
