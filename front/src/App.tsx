import AppToolBar from './components/AppToolBar/AppToolBar';
import { Route, Routes } from 'react-router-dom';
import LoginUser from './features/User/LoginUser';
import SigninUser from './features/User/SigninUser';
import MarketItems from './features/Item/MarketItems';
import AddMarketItem from './features/Item/AddMarketItem';

function App() {
  return (
    <>
      <AppToolBar />
      <div className="m-4">
        <Routes>
          <Route path="/" element={<MarketItems />} />
          <Route path="/:categoryId" element={<MarketItems />} />
          <Route path="/addItem" element={<AddMarketItem />} />
          <Route path="/login" element={<LoginUser />} />
          <Route path="/signin" element={<SigninUser />} />
        </Routes>
      </div>
    </>
  );
}

export default App;
