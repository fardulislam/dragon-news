import { createBrowserRouter } from "react-router";
import Header from "../Component/Header";
import Home from "../Layout/HomeLayout";
import HomePages from "../pages/HomePages";
import CatagoryNows from "../pages/CatagoryNows";

const router = createBrowserRouter([
    {
        path:'/',
        element: <Home></Home> ,
        children:[
            {
                path:'',
                element:<HomePages></HomePages>
            },
            {
                path:'/category/:id',
                element:<CatagoryNows></CatagoryNows>,
                loader:()=> fetch('/news.json')
            },
        ]
    },
    {
        path:'/auth',
        element: <h1>this is auth</h1>,
    },
    {
        path:'/news',
        element: <h1>this is news</h1>,
    },
    {
        path:'/*',
        element:<h1> error 404</h1>
    }
]);
export default router ;