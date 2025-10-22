import React, { useCallback, useContext, useEffect, useState } from 'react';
import {
  IonButton,
  IonButtons,
  IonContent,
  IonHeader,
  IonInput,
  IonItem,
  IonLabel,
  IonList,
  IonLoading,
  IonPage,
  IonSelect,
  IonSelectOption,
  IonTitle,
  IonToggle,
  IonToolbar
} from '@ionic/react';
import { getLogger } from '../logger';
import { ItemContext } from './SoundProvider';
import { RouteComponentProps } from 'react-router';
import { SoundTrackInt } from '../domain/SoundTrackInt';

const log = getLogger('SoundTrackEdit');

interface SoundTrackEditProps extends RouteComponentProps<{ id?: string }> {}

const SoundTrackEdit: React.FC<SoundTrackEditProps> = ({ history, match }) => {
  const { items, saving, savingError, saveItem } = useContext(ItemContext);
  const [track, setTrack] = useState<SoundTrackInt>({
    id: 0,
    title: '',
    artist: '',
    rarity: 'common',
    latitude: 0,
    longitude: 0,
    collectedAt: new Date(),
    isCollected: false,
    releaseDate: new Date(),
    imageUrl: '',
    weekEdition: false,
  });

  useEffect(() => {
    const routeId = match.params.id;
    if (routeId && items) {
      const existing = items.find(it => it.id === Number(routeId));
      if (existing) {
        setTrack(existing);
      }
    }
  }, [match.params.id, items]);

  const handleSave = useCallback(async () => {
    log('Saving track...');
    if (saveItem) {
      await saveItem(track);
      history.goBack();
    }
  }, [track, saveItem, history]);

  const handleChange = (field: keyof SoundTrackInt, value: any) => {
    setTrack({ ...track, [field]: value });
  };

  log('render');
  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>{track.id ? 'Edit Track' : 'Add Track'}</IonTitle>
          <IonButtons slot="end">
            <IonButton onClick={handleSave}>Save</IonButton>
          </IonButtons>
        </IonToolbar>
      </IonHeader>

      <IonContent>
        <IonList>
          <IonItem>
            <IonLabel position="stacked">Title</IonLabel>
            <IonInput
              value={track.title}
              onIonChange={e => handleChange('title', e.detail.value!)}
            />
          </IonItem>

          <IonItem>
            <IonLabel position="stacked">Artist</IonLabel>
            <IonInput
              value={track.artist}
              onIonChange={e => handleChange('artist', e.detail.value!)}
            />
          </IonItem>

          <IonItem>
            <IonLabel position="stacked">Rarity</IonLabel>
            <IonSelect
              value={track.rarity}
              onIonChange={e => handleChange('rarity', e.detail.value!)}
            >
              <IonSelectOption value="common">Common</IonSelectOption>
              <IonSelectOption value="uncommon">Uncommon</IonSelectOption>
              <IonSelectOption value="rare">Rare</IonSelectOption>
              <IonSelectOption value="legendary">Legendary</IonSelectOption>
            </IonSelect>
          </IonItem>

          <IonItem>
            <IonLabel position="stacked">Latitude</IonLabel>
            <IonInput
              type="number"
              value={track.latitude}
              onIonChange={e => handleChange('latitude', Number(e.detail.value))}
            />
          </IonItem>

          <IonItem>
            <IonLabel position="stacked">Longitude</IonLabel>
            <IonInput
              type="number"
              value={track.longitude}
              onIonChange={e => handleChange('longitude', Number(e.detail.value))}
            />
          </IonItem>

          <IonItem>
            <IonLabel position="stacked">Image URL</IonLabel>
            <IonInput
              value={track.imageUrl}
              onIonChange={e => handleChange('imageUrl', e.detail.value!)}
            />
          </IonItem>

          <IonItem>
            <IonLabel>Collected</IonLabel>
            <IonToggle
              checked={track.isCollected}
              onIonChange={e => handleChange('isCollected', e.detail.checked)}
            />
          </IonItem>

          <IonItem>
            <IonLabel position="stacked">Release Date</IonLabel>
            <IonInput
              type="date"
              value={track.releaseDate ? new Date(track.releaseDate).toISOString().split('T')[0] : ''}
              onIonChange={e => handleChange('releaseDate', new Date(e.detail.value!))}
            />
          </IonItem>
        </IonList>

        <IonItem>
            <IonLabel>Collected</IonLabel>
            <IonToggle
              checked={track.isCollected}
              onIonChange={e => handleChange('weekEdition', e.detail.checked)}
            />
          </IonItem>

        <IonLoading isOpen={saving} message="Saving..." />
        {savingError && <div style={{ color: 'red' }}>{savingError.message || 'Save failed'}</div>}
      </IonContent>
    </IonPage>
  );
};

export default SoundTrackEdit;
