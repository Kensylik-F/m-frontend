import { useEffect, useState } from 'react';
import '../../style/pageStyle.css';
import { useTelegram } from '../../hooks/useTelegram';
import { HeaderProfile } from './components/HeaderProfile';
import { ContentProfile } from './components/ContentProfile';

export const Profile = () => {
  const [loading, setLoading] = useState(true);
  const { user } = useTelegram();

  // Симуляция загрузки — в реале делай fetch/useTelegram
  useEffect(() => {
    const t = setTimeout(() => setLoading(true), 800);
    return () => clearTimeout(t);
  }, []);

  return (
    <section className="Section">
      <div className="PageCenter">
        <HeaderProfile loading={loading} user={user} />
        <ContentProfile loading={loading} />
        <ContentProfile loading={loading} />
      </div>
    </section>
  );
};
