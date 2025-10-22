import { Redirect, Route } from 'react-router-dom';
import {
  IonApp,
  IonIcon,
  IonLabel,
  IonRouterOutlet,
  IonTabBar,
  IonTabButton,
  IonTabs,
  setupIonicReact
} from '@ionic/react';
import { IonReactRouter } from '@ionic/react-router';
import { ellipse, map, person, square, triangle } from 'ionicons/icons';
import '@ionic/react/css/core.css';
import '@ionic/react/css/normalize.css';
import '@ionic/react/css/structure.css';
import '@ionic/react/css/typography.css';
import '@ionic/react/css/padding.css';
import '@ionic/react/css/float-elements.css';
import '@ionic/react/css/text-alignment.css';
import '@ionic/react/css/text-transformation.css';
import '@ionic/react/css/flex-utils.css';
import '@ionic/react/css/display.css';

import '@ionic/react/css/palettes/dark.system.css';
setupIonicReact();
import SoundList from './pages/SoundList';
import { ItemProvider } from './pages/SoundProvider';
import SoundEdit from './pages/SoundEdit';

const App: React.FC = () => (
  <IonApp>
    <IonReactRouter>
      <ItemProvider>
        <IonTabs>
          <IonRouterOutlet>
            <Route path="/songs" component={SoundList} exact={true}/>
            <Route path="/song" component={SoundEdit} exact={true}/>
            <Route path="/song/:id" component={SoundEdit} exact={true}/>
            <Route exact path="/" render={() => <Redirect to="/songs"/>}/>
          </IonRouterOutlet>
          <IonTabBar slot="bottom">
            <IonTabButton tab="map" href="/map">
              <IonIcon aria-hidden="true" icon={map} />
              <IonLabel>Explore</IonLabel>
            </IonTabButton>
            <IonTabButton tab="songs" href="/songs">
              <IonIcon aria-hidden="true" icon={person} />
              <IonLabel>Profile</IonLabel>
            </IonTabButton>
          </IonTabBar>
        </IonTabs>
      </ItemProvider>
    </IonReactRouter>
  </IonApp>
);

export default App;
