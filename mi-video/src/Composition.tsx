
import {
  CalculateMetadataFunction,
  Composition,
} from "remotion";

import { Escenas } from "./Escenas";

// Propiedades de nuestra composición
type Props = Record<string, never>;

// Configuración de metadatos
const calculateMetadata: CalculateMetadataFunction<Props> = () => {
  return {};
};

// Configuración principal del video
export const MyComposition = () => {
  return (
    <Composition
      id="MyComp"
      component={MyComponent}
      durationInFrames={1350}
      fps={30}
      width={1080}
      height={1920}
      calculateMetadata={calculateMetadata}
      defaultProps={{}}
    />
  );
};

// Contenido del video
export const MyComponent: React.FC<Props> = () => {
  return <Escenas />;
};
