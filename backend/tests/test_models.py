from sqlalchemy import create_engine, inspect

from app.models import Course, Event, Unit, User
from app.models.base import Base


def test_initial_content_models_create_expected_tables():
    engine = create_engine("sqlite+pysqlite:///:memory:")
    Base.metadata.create_all(engine)
    table_names = set(inspect(engine).get_table_names())
    assert {"courses", "units", "events", "course_units", "event_units", "users"} <= table_names
    assert Course.__tablename__ == "courses"
    assert Unit.__tablename__ == "units"
    assert Event.__tablename__ == "events"
    assert User.__tablename__ == "users"


def test_course_and_event_relations_reference_units():
    course_unit_columns = set(Base.metadata.tables["course_units"].columns.keys())
    event_unit_columns = set(Base.metadata.tables["event_units"].columns.keys())
    assert course_unit_columns == {"course_id", "unit_id"}
    assert event_unit_columns == {"event_id", "unit_id"}
