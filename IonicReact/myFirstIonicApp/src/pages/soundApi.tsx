import { getLogger } from '../logger';
import { SoundTrackInt } from '../domain/SoundTrackInt';
import axios from 'axios';

const log = getLogger('itemApi');

const baseUrl = 'http://localhost:3000';
const wsUrl = 'ws://localhost:3000'
const itemUrl = `${baseUrl}/profile`;

interface ResponseProps<T> {
  data: T;
}

function withLogs<T>(promise: Promise<ResponseProps<T>>, fnName: string): Promise<T> {
  log(`${fnName} - started`);
  return promise
    .then(res => {
      log(`${fnName} - succeeded`);
      return Promise.resolve(res.data);
    })
    .catch(err => {
      log(`${fnName} - failed`);
      return Promise.reject(err);
    });
}

const config = {
  headers: {
    'Content-Type': 'application/json'
  }
};

export const getItems: () => Promise<SoundTrackInt[]> = () => {
  return withLogs(axios.get(itemUrl, config), 'getItems');
}

export const createItem: (item: SoundTrackInt) => Promise<SoundTrackInt[]> = item => {
  return withLogs(axios.post(itemUrl, item, config), 'createItem');
}

export const updateItem: (item: SoundTrackInt) => Promise<SoundTrackInt[]> = item => {
  return withLogs(axios.put(`${itemUrl}/${item.id}`, item, config), 'updateItem');
}

interface MessageData {
  event: string;
  payload: {
    item: SoundTrackInt;
  };
}

export const newWebSocket = (onMessage: (data: MessageData) => void) => {
  const ws = new WebSocket(wsUrl);
  ws.onopen = () => {
    log('web socket onopen');
  };
  ws.onclose = () => {
    log('web socket onclose');
  };
  ws.onerror = error => {
    log('web socket onerror');
  };
  ws.onmessage = messageEvent => {
    log('web socket onmessage');
    onMessage(JSON.parse(messageEvent.data));
  };
  return () => {
    ws.close();
  }
}
