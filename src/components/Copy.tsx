// A paragraph of project copy. Two marks in the text:
// - *a few words*: the paragraph's one Garamond italic phrase. Garamond runs small next to
//   Schibsted, so it is set 1.14 times larger (as in the Notes paragraphs).
// - _a few words_: the phrase Ziwen underlined by hand; its note sits in the margin (TextNote).
// - ~a few words~: a second phrase in the same paragraph, underlined after the first is marked.
export default function Copy({
  text,
  markRef,
  underline,
  secondRef,
  second,
}: {
  text: string;
  markRef?: React.Ref<HTMLSpanElement>;
  underline?: React.ReactNode;
  secondRef?: React.Ref<HTMLSpanElement>;
  second?: React.ReactNode;
}) {
  return (
    <p>
      {text.split(/(_\*.+?\*_|\*.+?\*|_.+?_|~.+?~)/).map((t, i) => {
        if (t.startsWith("*") && t.endsWith("*") && t.length > 2)
          return (
            <em key={i} className="whitespace-nowrap font-serif italic [font-size:1.14em] [line-height:1]">
              {t.slice(1, -1)}
            </em>
          );
        if (t.startsWith("_") && t.endsWith("_") && t.length > 2)
          return (
            <span key={i} ref={markRef} className="relative whitespace-nowrap">
              {/* _*word*_: the marked phrase can also be the Garamond phrase. */}
              {/^\*.+\*$/.test(t.slice(1, -1)) ? (
                <em className="font-serif italic [font-size:1.14em] [line-height:1]">{t.slice(2, -2)}</em>
              ) : (
                t.slice(1, -1)
              )}
              {underline}
            </span>
          );
        if (t.startsWith("~") && t.endsWith("~") && t.length > 2)
          return (
            <span key={i} ref={secondRef} className="relative whitespace-nowrap">
              {t.slice(1, -1)}
              {second}
            </span>
          );
        return t;
      })}
    </p>
  );
}
