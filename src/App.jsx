import {
  createBrowserRouter,
  createRoutesFromElements,
  Route,
  RouterProvider,
} from "react-router-dom";

import Mainlayout from "./layouts/MainLayout";

import HomePage from "./pages/HomePage";
import CategoriesPage from "./pages/CategoriesPage";
const App = () => {
  const router = createBrowserRouter(
    createRoutesFromElements(
      <Route path="/" element={<Mainlayout />}>
        <Route index element={<HomePage />} />
        <Route path="/categories" element={<CategoriesPage />} />
      </Route>
    )
  );
  return <RouterProvider router={router} />;
};

export default App;
