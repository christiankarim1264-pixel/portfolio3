'use client';
import { useRef, type MouseEvent, type PointerEvent } from 'react';

// Closes a popup when the dark background around it is clicked, but ONLY if the press also started there.
//
// Why: if you press INSIDE the popup (dragging a chess piece off the board, selecting text) and let go on the
// background, the browser fires a "click" on the background, because that's the closest thing both the press and
// the release happened on. A plain onClick={onClose} closed the popup then (and lost the chess game).
//
// Use: const backdrop = useBackdropClose(onClose);
//      <div {...backdrop} className='...backdrop...'> <div role='dialog'>...</div> </div>
export function useBackdropClose(onClose: () => void) {
  const pressedOnBackdrop = useRef(false);
  return {
    onPointerDown: (e: PointerEvent<HTMLElement>) => {
      // e.target = what was pressed; e.currentTarget = the backdrop. Equal = the press started on the backdrop itself.
      pressedOnBackdrop.current = e.target === e.currentTarget;
    },
    onClick: (e: MouseEvent<HTMLElement>) => {
      if (pressedOnBackdrop.current && e.target === e.currentTarget) onClose();
      pressedOnBackdrop.current = false;
    },
  };
}
