export default function Faq({ items }) {
  return (
    <section className="faq" aria-labelledby="faqTitle">
      <h2 id="faqTitle">Questions people ask</h2>
      {items.map((item) => (
        <div className="faqItem" key={item.q || item.question}>
          <h3>{item.q || item.question}</h3>
          <p>{item.a || item.answer}</p>
        </div>
      ))}
    </section>
  );
}
