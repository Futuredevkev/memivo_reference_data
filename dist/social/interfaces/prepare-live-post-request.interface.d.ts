/**
 * El emisor genera un UUID por inicio y lo reutiliza si vuelve a pedir la
 * misma preparación. El servidor lo acota al álbum y a la cuenta autenticada.
 */
export interface PrepareLivePostRequest {
    operationId: string;
    description?: string | null;
}
