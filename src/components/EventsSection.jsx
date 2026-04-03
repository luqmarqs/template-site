function formatDate(value) {
  const date = new Date(`${value}T10:00:00`)
  return date.toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  })
}

function EventsSection({ title, intro, events, onAction }) {
  return (
    <section className="section">
      <div className="container">
        <div className="section-head">
          <h1>{title}</h1>
          <p>{intro}</p>
        </div>

        <div className="event-list">
          {events.map((eventItem) => (
            <article key={eventItem.id} className="event-card">
              <div>
                <h2>{eventItem.title}</h2>
                <p>{eventItem.description}</p>
                <small>
                  {formatDate(eventItem.date)} | {eventItem.location}
                </small>
              </div>
              <button
                type="button"
                className="button button-primary"
                onClick={() => onAction(eventItem)}
              >
                {eventItem.ctaLabel}
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default EventsSection
