import type { ReactNode } from "react";
import MotifDoor from "./MotifDoor";

/** Contenu bordé des barres décoratives, en fondu depuis le haut */
const MotifFrame = ({ children, className = "" }: { children: ReactNode; className?: string }) => (
  <div className={`relative w-full ${className}`}>
    {children}
    <MotifDoor side="left" />
    <MotifDoor side="right" />
  </div>
);

export default MotifFrame;
