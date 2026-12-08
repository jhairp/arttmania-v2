import React from 'react';
import { useParams } from 'react-router-dom';
import { CatalogView, COLLECTION_IDS } from '../views/CatalogView';
import NotFoundPage from './NotFoundPage';

/** /catalogo (oficial) y /catalogo/:coleccion (temporadas). Colección inexistente -> 404. */
const CatalogPage: React.FC = () => {
  const { coleccion } = useParams<{ coleccion?: string }>();
  if (coleccion && !COLLECTION_IDS.includes(coleccion)) return <NotFoundPage />;
  return (
    <div className="view-top-pad">
      <CatalogView collection={coleccion ?? 'normal'} />
    </div>
  );
};

export default CatalogPage;
