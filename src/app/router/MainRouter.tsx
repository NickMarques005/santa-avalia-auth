import { RouterProvider } from 'react-router-dom';
import { useRootRouter } from './routes/RootRouter';
import MainProvider from '../contexts/MainProvider';

const MainRouter = () => {
    const RootRouter = useRootRouter();

    return (
        <MainProvider>
            <RouterProvider router={RootRouter}/>
        </MainProvider>
    );
}

export default MainRouter;