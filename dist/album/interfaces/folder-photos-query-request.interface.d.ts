import type { SortedPaginationRequest } from '../../common';
import type { FolderPieceKind } from '../enums';
/**
 * Comparte el parámetro entre el cliente y el DTO estricto del API. La ausencia
 * representa toda la carpeta y mantiene el comportamiento de clientes anteriores.
 */
export interface FolderPhotosQueryRequest extends SortedPaginationRequest {
    pieceKind?: FolderPieceKind;
}
