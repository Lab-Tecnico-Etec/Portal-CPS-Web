from sqlalchemy import select
from sqlalchemy.orm import Session
from app.models import Event, Opportunity, Project, Unit

PROJECTS = [
 Project(slug="horta-inteligente",title="Horta inteligente",summary="Monitoramento experimental de umidade para cultivo escolar.",description="Projeto demonstrativo fictício para validar a experiência.",category="Tecnologia e sustentabilidade",unit_name="Unidade demonstrativa",authors="Equipe fictícia A",is_demo=True),
 Project(slug="mobilidade-acessivel",title="Mobilidade acessível",summary="Estudo de protótipo para orientação em espaços públicos.",description="Estudo demonstrativo; não representa solução homologada.",category="Design e impacto social",unit_name="Unidade demonstrativa",authors="Equipe fictícia B",is_demo=True),
 Project(slug="laboratorio-criativo",title="Laboratório criativo",summary="Experimentos de fabricação digital e prototipagem.",description="Conteúdo fictício de demonstração.",category="Computação gráfica",unit_name="Unidade demonstrativa",authors="Equipe fictícia C",is_demo=True)]
UNITS=[Unit(slug="unidade-demonstrativa",name="Unidade demonstrativa",city="São Paulo",description="Cadastro fictício.",is_demo=True)]
EVENTS=[Event(slug="mostra-projetos-demo",title="Mostra de projetos (demonstração)",summary="Exemplo de evento, não é chamada real.",starts_at="Data a definir",location="Local demonstrativo",is_demo=True)]
OPPORTUNITIES=[Opportunity(slug="desafio-inovacao-demo",title="Desafio de inovação (demonstração)",summary="Exemplo de oportunidade, não é chamada real.",organization="Organização demonstrativa",deadline="Prazo a definir",is_demo=True)]

def seed_demo_data(db: Session):
    for model, records in [(Project,PROJECTS),(Unit,UNITS),(Event,EVENTS),(Opportunity,OPPORTUNITIES)]:
        if db.scalar(select(model.id).limit(1)) is None: db.add_all(records)
    db.commit()
