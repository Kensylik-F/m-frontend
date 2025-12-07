import React from 'react';
import { Card, Image, Skeleton } from 'antd-mobile';
import type { IProfileTypes } from '../../../types/index.types';

export const HeaderProfile: React.FC<IProfileTypes> = ({ loading, user }) => {
  return (
    <Card style={{ width: '100%' }}>
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 8,
          padding: 12,
        }}
      >
        {loading ? (
          <Skeleton
            animated
            style={
              {
                '--width': '96px',
                '--height': '96px',
                '--border-radius': '48px',
              } as React.CSSProperties
            }
          />
        ) : (
          <Image
            src={user?.photo_url}
            width={96}
            height={96}
            fit="cover"
            style={{ borderRadius: 999 }}
          />
        )}

        {loading ? (
          <Skeleton
            animated
            title={{ width: '140px' }}
            style={{ width: '150px', height: '20px', borderRadius: '6px' }}
            paragraph={false}
          />
        ) : (
          <div style={{ fontWeight: 600, fontSize: 16 }}>
            {user?.username ?? `${user?.first_name ?? '---'} ${user?.last_name ?? ''}`}
          </div>
        )}
        {loading ? (
          <Skeleton
            animated
            title={false}
            paragraph={{ rows: 1, width: ['90%'] }}
            style={{ width: '200px', height: '20px', borderRadius: '6px' }}
          />
        ) : (
          <div style={{ color: '#777' }}>email или ник</div>
        )}
      </div>
    </Card>
  );
};
