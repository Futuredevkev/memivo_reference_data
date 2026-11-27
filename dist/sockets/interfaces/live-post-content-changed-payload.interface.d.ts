import type { PostDeletedPayload } from './post-deleted-payload.interface';
/** Identifica qué lectura autorizada debe reconciliar el cliente. */
export interface LivePostContentChangedPayload extends PostDeletedPayload {
    scope: 'comments' | 'description' | 'state' | 'ended';
}
