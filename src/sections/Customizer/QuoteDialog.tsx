import React, { useEffect, useRef, useState } from 'react';
import { Download, Loader2, MessageCircle, Share2, X } from 'lucide-react';

export interface QuoteState {
  status: 'saving' | 'ready' | 'failed';
  preview?: { blob: Blob; url: string };
  whatsappUrl?: string;
  link?: string;
}

const FILE_NAME = 'mi-diseno-arttmania.jpg';

export const QuoteDialog: React.FC<{ state: QuoteState; onClose: () => void }> = ({ state, onClose }) => {
  const dialog = useRef<HTMLDialogElement>(null);
  const [canShare, setCanShare] = useState(false);
  const { status, preview, whatsappUrl, link } = state;

  useEffect(() => { dialog.current?.showModal(); }, []);
  useEffect(() => {
    if (!preview) return;
    const file = new File([preview.blob], FILE_NAME, { type: 'image/jpeg' });
    setCanShare(Boolean(navigator.canShare?.({ files: [file] })));
  }, [preview]);

  const share = async () => {
    if (!preview) return;
    const file = new File([preview.blob], FILE_NAME, { type: 'image/jpeg' });
    try {
      await navigator.share({ files: [file], text: link ? `Mi diseño en ARTTMANIA: ${link}` : 'Mi diseño en ARTTMANIA' });
    } catch { /* la persona cerró el menú de compartir */ }
  };

  return (
    <dialog ref={dialog} className="pz-dialog" onClose={onClose} aria-labelledby="pz-dialog-title" onClick={(e) => e.target === dialog.current && dialog.current?.close()}>
      <div className="pz-dialog-body">
        <button type="button" className="pz-dialog-close" onClick={() => dialog.current?.close()} aria-label="Cerrar"><X size={20} /></button>
        <div className="pz-dialog-photo">
          {preview ? <img src={preview.url} alt="Imagen final de tu producto personalizado" /> : <Loader2 className="pz-spin" size={28} />}
        </div>
        <div className="pz-dialog-info" aria-live="polite">
          {status === 'saving' && (<>
            <h2 id="pz-dialog-title">Guardando tu diseño</h2>
            <p>Estamos creando el enlace para que nuestro equipo lo vea tal como lo hiciste.</p>
            <button type="button" className="btn btn-whatsapp" disabled><Loader2 className="pz-spin" size={18} /><span>Un momento</span></button>
          </>)}
          {status === 'ready' && (<>
            <h2 id="pz-dialog-title">Tu diseño está listo</h2>
            <p>Envíanos el mensaje por WhatsApp y te respondemos con la cotización.</p>
            <a className="btn btn-whatsapp" href={whatsappUrl} target="_blank" rel="noopener noreferrer"><MessageCircle size={18} /><span>Abrir WhatsApp</span></a>
          </>)}
          {status === 'failed' && (<>
            <h2 id="pz-dialog-title">No pudimos crear el enlace</h2>
            <p>Tu diseño sigue aquí. {canShare ? 'Comparte' : 'Descarga'} la imagen y adjúntala en el chat de WhatsApp para cotizar.</p>
            <a className="btn btn-whatsapp" href={whatsappUrl} target="_blank" rel="noopener noreferrer"><MessageCircle size={18} /><span>Abrir WhatsApp</span></a>
          </>)}
          {preview && (
            <div className="pz-dialog-more">
              {canShare && <button type="button" className="btn btn-secondary" onClick={share}><Share2 size={17} /><span>Compartir imagen</span></button>}
              <a className="btn btn-secondary" href={preview.url} download={FILE_NAME}><Download size={17} /><span>Descargar imagen</span></a>
            </div>
          )}
        </div>
      </div>
    </dialog>
  );
};
