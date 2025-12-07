import { Card, Skeleton } from 'antd-mobile';
import type { IProfileTypes } from '../../../types/index.types';

export const ContentProfile: React.FC<IProfileTypes> = ({ loading }) => {
  return (
    <Card style={{width:'100%', height:'100%'}}>
      <Card>
        {loading ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <Skeleton animated style={{ width: '100px', height: '15px', borderRadius: '6px' }} />
            <Skeleton
              animated
              title={'События'}
              style={{ width: '100%', height: '70px', borderRadius: '12px' }}
            />
          </div>
        ) : (
          <div>
            <p>События</p>
            <div style={{ width: '100%', height: '50px' }}></div>
          </div>
        )}
      </Card>
      <Card>
        {loading ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <Skeleton animated style={{ width: '100px', height: '15px', borderRadius: '6px' }} />
            <Skeleton
              animated
              title={'События'}
              style={{ width: '100%', height: '70px', borderRadius: '12px' }}
            />
          </div>
        ) : (
          <div>
            <p>Избранное</p>
            <div style={{ width: '300px', height: '50px' }}></div>
          </div>
        )}
      </Card>
    </Card>
  );
};
