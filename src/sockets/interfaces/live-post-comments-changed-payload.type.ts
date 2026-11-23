import type { PostDeletedPayload } from './post-deleted-payload.interface';

/** Identifica el hilo que el cliente debe volver a leer por REST. */
export type LivePostCommentsChangedPayload = PostDeletedPayload;
