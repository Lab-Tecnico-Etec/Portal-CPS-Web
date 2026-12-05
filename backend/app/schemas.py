from pydantic import BaseModel, ConfigDict

class ProjectOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    id: int; slug: str; title: str; summary: str; description: str; category: str; unit_name: str; authors: str; image_url: str | None; is_demo: bool
class UnitOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    id: int; slug: str; name: str; city: str; description: str; is_demo: bool
class EventOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    id: int; slug: str; title: str; summary: str; starts_at: str; location: str; is_demo: bool
class OpportunityOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    id: int; slug: str; title: str; summary: str; organization: str; deadline: str; is_demo: bool

class CourseOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    id: int
    unit_id: int | None
    slug: str
    name: str
    area: str
    modality: str
    level: str
    description: str
    is_demo: bool
