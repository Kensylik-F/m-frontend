import { useState } from 'react';
import '../../style/pageStyle.css';
import { SwiperItem } from './components/Swiper-item';
import { CategoryItem } from './components/Category-item';

export const Shop = () => {
  const [loading, setLoading] = useState(true)
  return (
    <section className="Section">
      <div className="PageCenter">
        <SwiperItem loading={loading}/>
        <CategoryItem loading={loading}/>
      </div>
    </section>
  );
};
