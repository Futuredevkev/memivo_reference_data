/** La credencial se entrega únicamente con un transporte que admite corte individual. */
export type LivePostViewerAdmission = {
    state: 'unavailable';
} | {
    state: 'ready';
    serverUrl: string;
    token: string;
};
