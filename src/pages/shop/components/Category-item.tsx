// components/HorizontalSkeletonList.tsx
import React from 'react';
import { Skeleton } from 'antd-mobile';
import '../style/index.css';
type Props = {
  loading: boolean;
  count?: number;          
  itemWidth?: number
  height?: number;
};

export const CategoryItem: React.FC<Props> = ({
  loading,
  count = 12,
  itemWidth = 100,
  height = 50,
}) => {
  const items = Array.from({ length: count }).map((_, i) => (
    <div key={i} className="hs-item">
      <Skeleton
        animated
        style={
          {
            '--width': `min(${itemWidth}px, 100%)`,
            '--height': `${height}px`,
            '--border-radius': '12px',
          } as React.CSSProperties
        }
        title={false}
        paragraph={false}
      />
      <div className="hs-caption">
        <Skeleton animated style={{ '--width': '60px' } as React.CSSProperties} />
      </div>
    </div>
  ));

  return (
    <div
      className="hs-container"
      // чтобы global SwipeNavigator не срабатывал при свайпе по горизонтальному списку
      data-swipe-ignore
      aria-busy={loading}
    >
      {loading ? items : null}
    </div>
  );
};
