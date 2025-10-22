import React, { useContext } from 'react';
import { RouteComponentProps } from 'react-router';
import {
  IonContent,
  IonFab,
  IonFabButton,
  IonHeader,
  IonIcon,
  IonList, IonLoading,
  IonPage,
  IonTitle,
  IonToolbar
} from '@ionic/react';
import { add } from 'ionicons/icons';
import SoundTrack from '../domain/SoundTrack';
import { getLogger } from '../logger';
import { ItemContext } from './SoundProvider';
import { SoundTrackInt } from '../domain/SoundTrackInt';

const log = getLogger('ItemList');
const SoundTrackList: React.FC<RouteComponentProps> = ({ history }) => {
  const { items, fetching, fetchingError } = useContext(ItemContext);

  log('render');

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>My Sound Tracks</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent fullscreen>
        <IonLoading isOpen={fetching} message="Fetching tracks..." />

        {items && items.length > 0 ? (
          <IonList>
            {items.map((track: SoundTrackInt) => (
              <SoundTrack
                key={track.id}
                track={track}
                onEdit={(id) => history.push(`/song/${id}`)}
              />
            ))}
          </IonList>
        ) : (
          !fetching && <div style={{ padding: '1rem' }}>No tracks collected yet.</div>
        )}

        {fetchingError && (
          <div style={{ color: 'red', padding: '1rem' }}>
            {fetchingError.message || 'Failed to fetch tracks'}
          </div>
        )}

        <IonFab vertical="bottom" horizontal="end" slot="fixed">
          <IonFabButton onClick={() => history.push('/song/new')}>
            <IonIcon icon={add} />
          </IonFabButton>
        </IonFab>
      </IonContent>
    </IonPage>
  );
};

export default SoundTrackList;