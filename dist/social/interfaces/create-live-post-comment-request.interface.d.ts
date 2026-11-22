import type { TextOrStickerRequest } from '../../stickers';
/** Conserva la identidad de un envío de comentario ante reintentos. */
export interface CreateLivePostCommentRequest extends TextOrStickerRequest {
    operationId: string;
}
