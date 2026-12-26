import React from 'react';
import { useParams } from 'react-router-dom';
import { CatalogView, COLLECTION_IDS } from '../views/CatalogView';
import { PATHS, collectionPath } from '../routes/paths';
import NotFoundPage from './NotFoundPage';

/** /catalogo (oficial) y /catalogo/:coleccion (temporadas). Colección inexistente -> 404. */
const CatalogPage: React.FC = () => {
  const { coleccion } = useParams<{ coleccion?: string }>();
  const collection = coleccion ? COLLECTION_IDS.find((id) => collectionPath(id) === `${PATHS.catalog}/${coleccion}`) : 'normal';
  if (!collection) return <NotFoundPage />;
  return (
    <div className="view-top-pad">
      <CatalogView collection={collection} />
    </div>
  );
};

export default CatalogPage;
