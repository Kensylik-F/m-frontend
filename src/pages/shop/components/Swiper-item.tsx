// SwiperItem.tsx
import React from 'react';
import { Card, Skeleton, Swiper, Toast } from 'antd-mobile';
import type { IProfileTypes } from '../../../types/index.types';

export const SwiperItem: React.FC<IProfileTypes> = ({ loading }) => {
  const mapping = ['1', '2', '3', '4'];

  const itemsLoading = mapping.map((item, index) => (
    <Swiper.Item key={index}>
      <div
        style={{
          // важно: задаём фиксированную / минимальную высоту и растягиваем по ширине
          minHeight: 140,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '12px',
          width: '100%',
          boxSizing: 'border-box',
        }}
        onClick={() => {
          Toast.show(`${index + 1}`);
        }}
      >
        <div style={{ width: '100%'}}>
          {/* Примитивный заголовок справа/слева */}
          {/* <div style={{ marginBottom: 10, opacity: 0.85 }}>{`item ${item}`}</div> */}
          <Skeleton
            animated
            style={
              {
                '--width': '100%',
                '--height': '140px',
                '--border-radius': '12px',
              } as React.CSSProperties
            }
            title={false}
            paragraph={false}
          />
        </div>
      </div>
    </Swiper.Item>
  ));

  const itemsReady = mapping.map((item, index) => (
    <Swiper.Item key={'ready-' + index}>
      <div
        style={{
          minHeight: 140,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: 12,
          width: '100%',
          boxSizing: 'border-box',
        }}
        onClick={() => Toast.show(`real ${index + 1}`)}
      >
        <div style={{ width: '100%' }}>
          <div style={{ marginBottom: 8, fontWeight: 600 }}>{`Реальный контент ${item}`}</div>
          <div style={{ height: 100, background: '#fafafa', borderRadius: 12 }} />
        </div>
      </div>
    </Swiper.Item>
  ));

  return (
    <Card style={{width:'100%'}}>
      <Swiper
        loop
        autoplay
        // интервал автоплея (мс) — при необходимости явно указываем
        autoplayInterval={3000}
        onIndexChange={(i) => {
          // для отладки
          // console.log('index', i);
        }}
        style={{ width: '100%' }}
      >
        {/* Рендерим skeleton'ы когда loading=true, иначе — реальные элементы */}
        {loading ? itemsLoading : itemsReady}
      </Swiper>
    </Card>
  );
};
