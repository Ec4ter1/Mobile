export interface SoundTrackInt {
  id: number;               
  title: string;              
  artist: string;               
  rarity: 'common' | 'uncommon' | 'rare' | 'legendary'; 
  latitude: number;             
  longitude: number;            
  collectedAt?: Date;         
  isCollected: boolean;       
  releaseDate: Date;            
  imageUrl: string;            
  weekEdition?: boolean;        
}