export function JsonLd(props: { data: unknown | unknown[] }) {
  const items = Array.isArray(props.data) ? props.data : [props.data];

  return (
    <>
      {items.map((item, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(item) }}
        />
      ))}
    </>
  );
}
