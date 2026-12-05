from sqlalchemy import select
from sqlalchemy.orm import Session
from app.models import Event, Opportunity, Project, Unit

PROJECTS = [
    Project(slug="horta-inteligente", title="Horta inteligente", summary="Monitoramento experimental de umidade para cultivo escolar.", description="Projeto demonstrativo que combina sensores, programação e sustentabilidade. Conteúdo fictício para validar a experiência.", category="Tecnologia e sustentabilidade", unit_name="Unidade demonstrativa", authors="Equipe fictícia A", is_demo=True),
    Project(slug="mobilidade-acessivel", title="Mobilidade acessível", summary="Estudo de protótipo para melhorar a orientação em espaços públicos.", description="Estudo demonstrativo multidisciplinar. Não representa solução homologada.", category="Design e impacto social", unit_name="Unidade demonstrativa", authors="Equipe fictícia B", is_demo=True),
    Project(slug="laboratorio-criativo", title="Laboratório criativo", summary="Experimentos de fabricação digital e prototipagem.", description="Coleção fictícia de experimentos para apresentação do Showcase.", category="Computação gráfica", unit_name="Unidade demonstrativa", authors="Equipe fictícia C", is_demo=True),
]
UNITS = [Unit(slug="unidade-demonstrativa", name="Unidade demonstrativa", city="São Paulo", description="Cadastro fictício para demonstração.", is_demo=True)]
EVENTS = [Event(slug="mostra-de-projetos-demo", title="Mostra de projetos (demonstração)", summary="Exemplo de evento para validar a listagem.", starts_at="Data a definir", location="Local demonstrativo", is_demo=True)]
OPPORTUNITIES = [Opportunity(slug="desafio-de-inovacao-demo", title="Desafio de inovação (demonstração)", summary="Exemplo de oportunidade; não é uma chamada real.", organization="Organização demonstrativa", deadline="Prazo a definir", is_demo=True)]


def seed_demo_data(db: Session) -> None:
    if db.scalar(select(Project.id).limit(1)) is None:
        db.add_all(PROJECTS)
    if db.scalar(select(Unit.id).limit(1)) is None:
        db.add_all(UNITS)
    if db.scalar(select(Event.id).limit(1)) is None:
        db.add_all(EVENTS)
    if db.scalar(select(Opportunity.id).limit(1)) is None:
        db.add_all(OPPORTUNITIES)
    db.commit()
