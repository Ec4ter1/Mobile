import React from 'react';
import {
  IonItem,
  IonAvatar,
  IonLabel,
  IonBadge,
  IonIcon
} from '@ionic/react';
import { calendar } from 'ionicons/icons';
import { SoundTrackInt } from './SoundTrackInt';

interface SoundTrackProps {
  track: SoundTrackInt;
  onEdit?: (id: number) => void;
}

const SoundTrack: React.FC<SoundTrackProps> = ({ track, onEdit }) => {

  const getRarityColor = (rarity: string): string => {
    switch (rarity) {
      case 'legendary':
        return '#FFD700';
      case 'rare':
        return '#FF6B00';
      case 'uncommon':
        return '#9C27B0';
      case 'common':
        return '#4CAF50';
      default:
        return '#999';
    }
  };

  const formatDate = (date: Date | undefined): string => {
    if (!date) return 'N/A';
    return new Date(date).toLocaleDateString('ro-RO');
  };

  return (
    <IonItem button onClick={() => onEdit && onEdit(track.id)} className="soundtrack-item">
      <IonAvatar slot="start">
        <img alt={track.title} src={track.imageUrl} />
      </IonAvatar>
      <IonLabel>
        <h2>{track.title}</h2>
        <p>{track.artist}</p>
        <div className="track-meta">
          <IonIcon icon={calendar} style={{ marginRight: '4px' }} />
          {formatDate(track.collectedAt)}
        </div>
      </IonLabel>
      <IonBadge
        slot="end"
        style={{ 
          backgroundColor: getRarityColor(track.rarity),
          color: track.rarity === 'legendary' ? '#000' : '#fff'
        }}
      >
        {track.rarity.toUpperCase()}
      </IonBadge>
    </IonItem>
  );
};

export default SoundTrack;
