from datetime import datetime, timezone

from app.models import Course, Event, Unit


NOW = datetime(2026, 12, 12, 12, 0, tzinfo=timezone.utc)


def make_unit(**overrides):
    values = {
        "slug": "etec-itaquera",
        "official_name": "Etec de Itaquera",
        "unit_type": "ETEC",
        "city": "São Paulo",
        "state": "São Paulo",
        "region": "Zona Leste",
        "status": "published",
        "source_name": "Fonte institucional verificada",
        "published_at": NOW,
    }
    values.update(overrides)
    return Unit(**values)


def test_courses_endpoint_returns_only_published_courses(client, db_session):
    unit = make_unit()
    published = Course(
        slug="desenvolvimento-de-sistemas",
        title="Desenvolvimento de Sistemas",
        area="Tecnologia",
        summary="Criação de aplicações e serviços digitais.",
        status="published",
        source_name="Fonte institucional verificada",
        published_at=NOW,
        enrollment_status="unknown",
        units=[unit],
    )
    draft = Course(
        slug="curso-em-revisao",
        title="Curso em revisão",
        area="Tecnologia",
        summary="Conteúdo ainda não publicado.",
        status="draft",
        enrollment_status="unknown",
    )
    db_session.add_all([published, draft])
    db_session.commit()

    response = client.get(
        "/api/v1/courses",
        params={"q": "sistemas", "unitId": unit.id, "pageSize": 1},
    )

    assert response.status_code == 200
    payload = response.json()
    assert [item["slug"] for item in payload["items"]] == [
        "desenvolvimento-de-sistemas"
    ]
    assert payload["pagination"] == {
        "page": 1,
        "pageSize": 1,
        "totalItems": 1,
        "totalPages": 1,
    }
    assert payload["items"][0]["status"] == "published"


def test_units_endpoint_supports_search_and_region_filter(client, db_session):
    db_session.add_all(
        [
            make_unit(),
            make_unit(
                slug="etec-centro",
                official_name="Etec Centro",
                city="São Paulo",
                region="Centro",
            ),
            make_unit(
                slug="unidade-rascunho",
                official_name="Unidade em revisão",
                status="draft",
                source_name=None,
                published_at=None,
            ),
        ]
    )
    db_session.commit()

    response = client.get(
        "/api/v1/units",
        params={"q": "Itaquera", "region": "Zona Leste"},
    )

    assert response.status_code == 200
    payload = response.json()
    assert len(payload["items"]) == 1
    assert payload["items"][0]["slug"] == "etec-itaquera"
    assert payload["pagination"]["totalItems"] == 1


def test_events_endpoint_filters_dates_and_hides_unpublished(client, db_session):
    unit = make_unit()
    published = Event(
        slug="mostra-de-tecnologia",
        title="Mostra de Tecnologia",
        summary="Apresentação de projetos.",
        starts_at=datetime(2026, 12, 13, 10, 0, tzinfo=timezone.utc),
        ends_at=datetime(2026, 12, 13, 12, 0, tzinfo=timezone.utc),
        timezone="UTC",
        event_status="scheduled",
        status="published",
        source_name="Fonte institucional verificada",
        published_at=NOW,
        units=[unit],
    )
    draft = Event(
        slug="evento-rascunho",
        title="Evento em revisão",
        summary="Ainda não publicado.",
        starts_at=datetime(2026, 12, 13, 13, 0, tzinfo=timezone.utc),
        timezone="UTC",
        event_status="scheduled",
        status="draft",
    )
    db_session.add_all([published, draft])
    db_session.commit()

    response = client.get(
        "/api/v1/events",
        params={
            "from": "2026-12-13T00:00:00Z",
            "to": "2026-12-14T00:00:00Z",
            "region": "Zona Leste",
        },
    )

    assert response.status_code == 200
    payload = response.json()
    assert [item["slug"] for item in payload["items"]] == [
        "mostra-de-tecnologia"
    ]
    assert payload["items"][0]["eventStatus"] == "scheduled"


def test_events_endpoint_rejects_inverted_date_range(client):
    response = client.get(
        "/api/v1/events",
        params={
            "from": "2026-12-14T00:00:00Z",
            "to": "2026-12-13T00:00:00Z",
        },
    )

    assert response.status_code == 422


def test_public_detail_endpoints_return_published_content(client, db_session):
    unit = make_unit()
    course = Course(
        slug="administracao",
        title="Administração",
        area="Gestão",
        summary="Planejamento e gestão.",
        status="published",
        source_name="Fonte institucional verificada",
        published_at=NOW,
        enrollment_status="unknown",
        units=[unit],
    )
    event = Event(
        slug="feira-de-profissoes",
        title="Feira de Profissões",
        summary="Apresentação de cursos.",
        starts_at=datetime(2026, 12, 13, 10, 0, tzinfo=timezone.utc),
        timezone="UTC",
        event_status="scheduled",
        status="published",
        source_name="Fonte institucional verificada",
        published_at=NOW,
        units=[unit],
    )
    db_session.add_all([course, event])
    db_session.commit()

    course_response = client.get("/api/v1/courses/administracao")
    unit_response = client.get("/api/v1/units/etec-itaquera")
    event_response = client.get("/api/v1/events/feira-de-profissoes")

    assert course_response.status_code == 200
    assert course_response.json()["slug"] == "administracao"
    assert unit_response.status_code == 200
    assert unit_response.json()["slug"] == "etec-itaquera"
    assert event_response.status_code == 200
    assert event_response.json()["slug"] == "feira-de-profissoes"


def test_public_detail_endpoints_hide_drafts(client, db_session):
    unit = make_unit(
        slug="unidade-rascunho",
        official_name="Unidade em revisão",
        status="draft",
        source_name=None,
        published_at=None,
    )
    course = Course(
        slug="curso-rascunho",
        title="Curso em revisão",
        area="Tecnologia",
        summary="Ainda não publicado.",
        status="draft",
        enrollment_status="unknown",
    )
    event = Event(
        slug="evento-rascunho",
        title="Evento em revisão",
        summary="Ainda não publicado.",
        starts_at=datetime(2026, 12, 13, 10, 0, tzinfo=timezone.utc),
        timezone="UTC",
        event_status="scheduled",
        status="draft",
    )
    db_session.add_all([unit, course, event])
    db_session.commit()

    assert client.get("/api/v1/courses/curso-rascunho").status_code == 404
    assert client.get("/api/v1/units/unidade-rascunho").status_code == 404
    assert client.get("/api/v1/events/evento-rascunho").status_code == 404
