/** Estado del directo sobre el post, sin credenciales ni metadatos del proveedor. */
export interface LivePostStatusResponse {
    state: 'preparing' | 'live' | 'reconnecting' | 'finishing' | 'finished';
}
