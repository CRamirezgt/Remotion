
import {
  AbsoluteFill,
    interpolate,
      useCurrentFrame,
      } from "remotion";

      const escenas = [
        { titulo: "TODO COMIENZA", color: "#123b75", icono: "🔬" },
          { titulo: "UNA GRAN IDEA", color: "#155e75", icono: "💡" },
            { titulo: "EL DESCUBRIMIENTO", color: "#115e59", icono: "🧪" },
              { titulo: "LA INVESTIGACIÓN", color: "#365314", icono: "🔍" },
                { titulo: "NUEVAS PRUEBAS", color: "#854d0e", icono: "⚗️" },
                  { titulo: "EL RESULTADO", color: "#9a3412", icono: "📊" },
                    { titulo: "UN GRAN AVANCE", color: "#991b1b", icono: "🚀" },
                      { titulo: "EL IMPACTO", color: "#6b21a8", icono: "🌎" },
                        { titulo: "SIGUE APRENDIENDO", color: "#3730a3", icono: "✨" },
                        ];

                        export const Escenas = () => {
                          const frame = useCurrentFrame();

                            const duracion = 150;
                              const indice = Math.min(
                                  Math.floor(frame / duracion),
                                      escenas.length - 1
                                        );

                                          const escena = escenas[indice];
                                            const frameLocal = frame - indice * duracion;

                                              const opacity = interpolate(
                                                  frameLocal,
                                                      [0, 15, 135, 150],
                                                          [0, 1, 1, 0],
                                                              {
                                                                    extrapolateLeft: "clamp",
                                                                          extrapolateRight: "clamp",
                                                                              }
                                                                                );

                                                                                  const escala = interpolate(
                                                                                      frameLocal,
                                                                                          [0, 150],
                                                                                              [0.8, 1.1],
                                                                                                  { extrapolateRight: "clamp" }
                                                                                                    );

                                                                                                      return (
                                                                                                          <AbsoluteFill
                                                                                                                style={{
                                                                                                                        backgroundColor: escena.color,
                                                                                                                                justifyContent: "center",
                                                                                                                                        alignItems: "center",
                                                                                                                                                fontFamily: "Arial, sans-serif",
                                                                                                                                                        opacity,
                                                                                                                                                              }}
                                                                                                                                                                  >
                                                                                                                                                                        <div
                                                                                                                                                                                style={{
                                                                                                                                                                                          fontSize: 220,
                                                                                                                                                                                                    transform: `scale(${escala})`,
                                                                                                                                                                                                            }}
                                                                                                                                                                                                                  >
                                                                                                                                                                                                                          {escena.icono}
                                                                                                                                                                                                                                </div>

                                                                                                                                                                                                                                      <div
                                                                                                                                                                                                                                              style={{
                                                                                                                                                                                                                                                        marginTop: 80,
                                                                                                                                                                                                                                                                  width: "90%",
                                                                                                                                                                                                                                                                            textAlign: "center",
                                                                                                                                                                                                                                                                                      fontSize: 65,
                                                                                                                                                                                                                                                                                                fontWeight: "bold",
                                                                                                                                                                                                                                                                                                          color: "white",
                                                                                                                                                                                                                                                                                                                  }}
                                                                                                                                                                                                                                                                                                                        >
                                                                                                                                                                                                                                                                                                                                {escena.titulo}
                                                                                                                                                                                                                                                                                                                                      </div>
                                                                                                                                                                                                                                                                                                                                          </AbsoluteFill>
                                                                                                                                                                                                                                                                                                                                            );
                                                                                                                                                                                                                                                                                                                                            };
                                                                                                                                                                                                                                                                                                                                            