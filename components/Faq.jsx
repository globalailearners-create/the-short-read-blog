export default function Faq({ items }) {
  return (
    <section className="faq" aria-labelledby="faqTitle">
      <h2 id="faqTitle">Questions people ask</h2>
      {items.map((item) => (
        <div className="faqItem" key={item.q}>
          <h3>{item.q}</h3>
          <p>{item.a}</p>
        </div>
      ))}
    </section>
  );
}
