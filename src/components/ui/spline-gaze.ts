import type { Application } from '@splinetool/runtime';

/**
 * Hacia dónde puede mirar el bot:
 * - `free`: lo decide la escena, siguiendo el cursor (hero).
 * - `chat`: de frente o hacia la derecha de la pantalla, donde está la ventana del chat.
 * - `widget`: de frente-izquierda hacia la izquierda de la pantalla, con los brazos quietos.
 */
export type BotGaze = 'free' | 'chat' | 'widget';

// Giro horizontal de la cabeza en radianes [cursor a la izquierda, cursor a la derecha].
// 0 = de frente; negativo = izquierda de la pantalla; positivo = derecha.
const YAW: Record<Exclude<BotGaze, 'free'>, readonly [number, number]> = {
  chat: [0, 0.45],
  widget: [-0.6, -0.08],
};
// Giro vertical [cursor arriba, cursor abajo]; positivo = hacia abajo.
const PITCH: readonly [number, number] = [-0.05, 0.5];

// Piezas que la animación propia de la escena mueve (saludo con los brazos).
const ARM_PARTS = new Set(['Hand LEFT', 'arm', 'forearm']);

interface SceneNode {
  rotation: { x: number; y: number; z: number };
  updateMatrix: () => void;
  updateMatrixWorld: (force?: boolean) => void;
}

/** Cursor como fracción de la ventana (0 a 1). */
export interface Pointer {
  x: number;
  y: number;
}

const lerp = ([from, to]: readonly [number, number], t: number) => from + (to - from) * t;

/** Ajusta una pieza justo antes de dibujarla, después de las animaciones de la escena. */
function beforeRender(node: SceneNode, apply: () => boolean) {
  const original = node.updateMatrixWorld.bind(node);
  node.updateMatrixWorld = (force) => {
    if (apply()) node.updateMatrix();
    original(force);
  };
}

export function attachGaze(
  app: Application,
  gaze: { readonly current: BotGaze },
  pointer: { readonly current: Pointer }
) {
  // `_scene` no es API pública de Spline: si cambiara, el bot sigue funcionando sin límites
  const scene = (app as unknown as {
    _scene?: { getObjectByProperty: (key: string, value: string) => SceneNode | undefined };
  })._scene;
  if (!scene) return;

  for (const part of app.getAllObjects()) {
    const isHead = part.name === 'Head';
    if (!isHead && !ARM_PARTS.has(part.name)) continue;
    const node = scene.getObjectByProperty('uuid', part.uuid);
    if (!node) continue;

    if (isHead) {
      let yaw = node.rotation.y;
      let pitch = node.rotation.x;
      beforeRender(node, () => {
        const mode = gaze.current;
        if (mode === 'free') {
          yaw = node.rotation.y;
          pitch = node.rotation.x;
          return false;
        }
        yaw += (lerp(YAW[mode], pointer.current.x) - yaw) * 0.14;
        pitch += (lerp(PITCH, pointer.current.y) - pitch) * 0.14;
        node.rotation.y = yaw;
        node.rotation.x = pitch;
        return true;
      });
    } else {
      const { x, y, z } = node.rotation;
      beforeRender(node, () => {
        if (gaze.current !== 'widget') return false;
        node.rotation.x = x;
        node.rotation.y = y;
        node.rotation.z = z;
        return true;
      });
    }
  }
}
