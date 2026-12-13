"""Schemas comuns de paginação e metadados da API."""

from typing import Generic, TypeVar

from pydantic import BaseModel, ConfigDict, Field


ItemT = TypeVar("ItemT")


class PaginationMeta(BaseModel):
    model_config = ConfigDict(populate_by_name=True)

    page: int = Field(ge=1)
    page_size: int = Field(default=20, alias="pageSize", ge=1, le=100)
    total_items: int = Field(default=0, alias="totalItems", ge=0)
    total_pages: int = Field(default=0, alias="totalPages", ge=0)


class ApiMeta(BaseModel):
    api_version: str = Field(default="v1", alias="apiVersion")
    generated_at: str = Field(alias="generatedAt")


class PaginatedResponse(BaseModel, Generic[ItemT]):
    items: list[ItemT]
    pagination: PaginationMeta
    meta: ApiMeta
