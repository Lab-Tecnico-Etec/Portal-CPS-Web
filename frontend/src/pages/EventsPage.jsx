const events=[
 ["24 MAI","Mostra de Robótica","Tecnologia e inovação em ação."],
 ["31 MAI","Feira de Profissões","Explore possibilidades de futuro."],
 ["07 JUN","Palestra: Carreiras Tech","Tendências e oportunidades no setor."],
 ["14 JUN","Workshop de Programação","Mãos na massa com projetos reais."],
 ["21 JUN","Sustentabilidade na Prática","Ideias que transformam o amanhã."],
 ["28 JUN","Semana de Tecnologia","Palestras, oficinas e desafios."],
 ["05 JUL","Encontro com Egressos","Histórias que inspiram trajetórias."],
 ["12 JUL","Maratona de Inovação","Crie soluções para o mundo real."],
];
export default function EventsPage(){return <section className="catalog-page section-wrap">
  <p className="eyebrow">AGENDA · ETEC ITAQUERA</p><h1>Próximos<br/><em>eventos.</em></h1>
  <p className="page-lead">Participe, aprenda e conecte-se com o que acontece na Etec Itaquera.</p>
  <div className="cps-events-list">{events.map(([date,title,description])=><article key={title}><time>{date}</time><div><h2>{title}</h2><p>{description}</p></div><span>Saiba mais →</span></article>)}</div>
  <p className="account-help">Datas e eventos reproduzidos do protótipo Canva; confirmar e substituir pelos dados oficiais antes da publicação institucional.</p>
</section>}
