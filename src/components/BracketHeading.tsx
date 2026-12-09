type BracketHeadingProps = {
  children: React.ReactNode;
  id?: string;
  as?: 'h2' | 'h3';
};

/** Section title framed with the reference site's small corner brackets. */
export function BracketHeading({ children, id, as = 'h2' }: BracketHeadingProps) {
  const Tag = as;

  return (
    <Tag className="bracket-heading" id={id}>
      <span className="corner tl" aria-hidden="true" />
      <span className="corner tr" aria-hidden="true" />
      <span className="corner bl" aria-hidden="true" />
      <span className="corner br" aria-hidden="true" />
      {children}
    </Tag>
  );
}
