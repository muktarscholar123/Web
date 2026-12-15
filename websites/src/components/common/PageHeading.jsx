import PageContainer from '../layout/PageContainer';

export default function PageHeading({ eyebrow, title, intro }) {
  return (
    <section className="page-heading" aria-labelledby="page-title">
      <PageContainer>
        {eyebrow ? <span className="page-heading__eyebrow">{eyebrow}</span> : null}
        <h1 id="page-title" className="page-heading__title">
          {title}
        </h1>
        {intro ? <p className="page-heading__intro">{intro}</p> : null}
      </PageContainer>
    </section>
  );
}
