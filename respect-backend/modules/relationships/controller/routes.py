from fastapi import APIRouter, Depends
from core.dependencies import get_store
from modules.auth.dependencies import current_user
from modules.relationships.repository.repository import RelationshipRepository
from modules.relationships.services.service import RelationshipService

router = APIRouter(prefix="/api/users", tags=["Seguimiento y conexiones"])


def get_service(store=Depends(get_store)):
    return RelationshipService(RelationshipRepository(store))


@router.post("/{identifier}/connect")
def request_connection(identifier: str, user=Depends(current_user), service=Depends(get_service)):
    return service.request(identifier, user)


@router.post("/{identifier}/connect/accept")
def accept_connection(identifier: str, user=Depends(current_user), service=Depends(get_service)):
    return service.accept(identifier, user)


@router.post("/{identifier}/connect/reject")
def reject_connection(identifier: str, user=Depends(current_user), service=Depends(get_service)):
    return service.clear_request(identifier, user, incoming=True)


@router.delete("/{identifier}/connect/request")
def cancel_request(identifier: str, user=Depends(current_user), service=Depends(get_service)):
    return service.clear_request(identifier, user)


@router.delete("/{identifier}/connect")
def disconnect(identifier: str, user=Depends(current_user), service=Depends(get_service)):
    return service.disconnect(identifier, user)


@router.post("/{identifier}/follow")
def follow(identifier: str, user=Depends(current_user), service=Depends(get_service)):
    return service.follow(identifier, user)


@router.delete("/{identifier}/follow")
def unfollow(identifier: str, user=Depends(current_user), service=Depends(get_service)):
    return service.follow(identifier, user, following=False)
