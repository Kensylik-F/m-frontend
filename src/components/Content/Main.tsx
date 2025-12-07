import { Navigate, Route, Routes } from 'react-router-dom';
import { Profile, Shop, Workshop } from '../../pages';
import './style.css';
import { SwipeNavigator } from '../../utils/SwipeNavigator.utils';
export default function Main() {
  const orderedRoutes = ['/shop', '/workshops', '/profile'];

  return (
    <main className="Content">
      <SwipeNavigator routes={orderedRoutes} allowWrap={false} threshold={80}>
        <Routes>
          <Route path="/" element={<Navigate to="/shop" replace />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/workshops" element={<Workshop />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="*" element={<Navigate to="/shop" replace />} />
        </Routes>
      </SwipeNavigator>
    </main>
  );
}
