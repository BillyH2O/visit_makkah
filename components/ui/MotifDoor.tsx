type Props = {
  side?: 'left' | 'right';
  /** false quand le motif continue celui de la section du dessus */
  fade?: boolean;
};

export const MotifDoor = ({
  side = 'left',
  fade = true
}: Props) => {
  const sidePos = side === 'left' ? 'left-0' : 'right-0';
  const sideBgAnchor = side === 'left' ? 'bg-left-top' : 'bg-right-top';
  // Responsive widths for the strip
  const widthClass = 'w-[12px] md:w-[45px] xl:w-[70px]';
  // Responsive background tile sizes matching widths
  const bgLengthClass =
    'bg-[length:12px_103px] md:bg-[length:45px_450px] xl:bg-[length:70px_600px]';
  const rotateClass = side === 'right' ? 'rotate-180' : '';
  // Le motif apparaît en fondu depuis le haut ; celui de droite est retourné, son haut est donc en bas
  const fadeClass = !fade ? '' : side === 'right'
    ? 'mask-[linear-gradient(to_top,transparent_80px,black_420px)]'
    : 'mask-[linear-gradient(to_bottom,transparent_80px,black_420px)]';

  return (
    <div
      aria-hidden
      className={`${rotateClass} ${fadeClass} absolute inset-y-0 ${sidePos} ${widthClass} opacity-[0.50] pointer-events-none bg-[url('/images/motif2.png')] contrast-200 saturate-200 bg-repeat-y ${sideBgAnchor} ${bgLengthClass}`}
    />
  );
};

export default MotifDoor;


