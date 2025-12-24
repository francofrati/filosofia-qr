// import img2 from "../assets/aristoteles-2.jpg";

const Aristotle = () => {
  return (
    <main className="min-h-screen flex justify-center px-4 py-10  text-bg-[rgb(var(--primary))] ">
      <section className="max-w-3xl w-full space-y-8">
        {/* Header */}
        <header className="text-center space-y-4">
          <h1 className="text-4xl md:text-5xl font-bold text-[rgb(var(--accent))]">
            Aristóteles
          </h1>
          <p className="text-slate-300 text-lg">
            Filósofo griego · 384 a.C – 322 a.C
          </p>
        </header>

        {/* Imagen principal */}
        <img
          src={
            "https://upload.wikimedia.org/wikipedia/commons/thumb/a/ae/Aristotle_Altemps_Inv8575.jpg/960px-Aristotle_Altemps_Inv8575.jpg"
          }
          alt="Aristóteles"
          className="w-full rounded-2xl shadow-lg object-cover max-h-200"
        />

        {/* Texto */}
        <article className="space-y-4 text-slate-200 leading-relaxed text-base md:text-lg">
          <p>
            Aristóteles fue uno de los filósofos más influyentes de la historia.
            Discípulo de Platón y maestro de Alejandro Magno, su pensamiento
            abarcó disciplinas como la lógica, la ética, la política, la
            biología y la metafísica.
          </p>

          <p>
            A diferencia de su maestro, Aristóteles creía que el conocimiento
            comienza con la experiencia. Para él, observar el mundo era esencial
            para comprender la realidad.
          </p>

          <blockquote className="border-l-4 border-[rgb(var(--accent))] pl-4 italic text-slate-300">
            “La felicidad depende de nosotros mismos.”
          </blockquote>

          <p>
            Su legado sigue vigente hoy en día y forma la base de gran parte del
            pensamiento occidental.
          </p>
        </article>

        {/* Galería */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <img
            src={
              "https://thumbs.dreamstime.com/b/thessaloniki-escultura-de-arist%C3%B3teles-69983475.jpg"
            }
            alt="Escultura de Aristóteles"
            className="rounded-xl object-cover h-60 w-full"
          />
          <img
            src={
              "https://media.istockphoto.com/id/1633935450/es/vector/arist%C3%B3teles-fil%C3%B3sofo-y-erudito-griego-antiguo-personaje-ilustraci%C3%B3n-de-dibujos-animados.jpg?s=612x612&w=0&k=20&c=QPnJK9o0mw_hP6jThcn_eWG2a1IZWzUx7RuMJ4vT_lI="
            }
            alt="Ilustración de Aristóteles"
            className="rounded-xl object-cover h-60 w-full"
          />
        </div>

        {/* Footer */}
        <footer className="text-center text-sm text-slate-400 pt-6">
          Escaneado desde una prenda · Filosofía para llevar puesta
        </footer>
      </section>
    </main>
  );
};

export default Aristotle;
