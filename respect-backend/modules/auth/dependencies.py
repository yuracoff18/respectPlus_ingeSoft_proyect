from fastapi import Depends, HTTPException, Request
from core.dependencies import get_store
from modules.auth.repository.repository import AuthRepository
from modules.auth.services.service import AuthService


def get_auth_service(store=Depends(get_store)):
    return AuthService(AuthRepository(store))


def current_user(request: Request, service=Depends(get_auth_service)):
    return service.current(request.cookies.get("respect_session", ""))


def optional_user(request: Request, service=Depends(get_auth_service)):
    token = request.cookies.get("respect_session", "")
    if not token:
        return None
    try:
        return service.current(token)
    except HTTPException as error:
        if error.status_code not in (401, 403):
            raise
        return None


def current_admin(user=Depends(current_user)):
    if user.get("role") != "admin":
        raise HTTPException(403, "Solo los administradores pueden acceder a este apartado.")
    return user
