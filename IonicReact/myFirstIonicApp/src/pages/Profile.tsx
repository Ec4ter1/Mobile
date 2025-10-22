// src/pages/ProfilePage.tsx
{/*import {
  IonContent,
  IonHeader,
  IonPage,
  IonTitle,
  IonToolbar,
  IonList,
  IonItem,
  IonAvatar,
  IonLabel,
  IonBadge,
  IonIcon,
} from '@ionic/react';
import { star, calendar } from 'ionicons/icons';
import { useState, useEffect } from 'react';


const Profile: React.FC = () => {
  const [collectedTracks, setCollectedTracks] = useState<SoundTrack[]>([]);

  useEffect(() => {
    // Simuleaza incarcarea pieselor colectate din backend/storage
    const collected = SAMPLE_TRACKS.filter(track => track.isCollected);
    setCollectedTracks(collected);
  }, []);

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
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>My Collection</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent fullscreen>
        <IonHeader collapse="condense">
          <IonToolbar>
            <IonTitle size="large">My Collection</IonTitle>
          </IonToolbar>
        </IonHeader>

        <div className="profile-stats">
          <div className="stat-card">
            <h2>{collectedTracks.length}</h2>
            <p>Tracks Collected</p>
          </div>
        </div>

        <IonList>
          {collectedTracks.map((track) => (
            <IonItem key={track.id} className="track-item">
              <IonAvatar slot="start">
                <img alt={track.title} src={track.imageUrl} />
              </IonAvatar>
              <IonLabel>
                <h2>{track.title}</h2>
                <p>{track.artist}</p>
                <div className="track-meta">
                  <span className="meta-item">
                    <IonIcon icon={calendar} className="meta-icon" />
                    {formatDate(track.collectedAt)}
                  </span>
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
          ))}
        </IonList>

        {collectedTracks.length === 0 && (
          <div className="empty-state">
            <p>No tracks collected yet. Explore the map to find some!</p>
          </div>
        )}
      </IonContent>
    </IonPage>
  );
};

export default Profile;*/}