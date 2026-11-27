from fastapi import HTTPException
from modules.players.services.views import own_user
from store import lock


def is_player(user):
    return user.get("role", "player") == "player" and user.get("account_type", "player") == "player"


class RelationshipService:
    def __init__(self, repository):
        self.repository = repository

    def pair(self, identifier, actor, active=True, players_only=False):
        current = self.repository.require_active(actor["id"])
        target = self.repository.require_active(identifier) if active else self.repository.require(identifier)
        if current["id"] == target["id"]:
            raise HTTPException(400, "No puedes seguirte ni enviarte una solicitud a ti mismo.")
        if players_only and (not is_player(current) or not is_player(target)):
            raise HTTPException(403, "Las conexiones se establecen entre cuentas de jugadores.")
        return current, target

    @staticmethod
    def append(user, field, identifier):
        user[field] = list(dict.fromkeys([*user.get(field, []), identifier]))

    @staticmethod
    def remove(user, field, identifier):
        user[field] = [value for value in user.get(field, []) if value != identifier]

    def request(self, identifier, actor):
        with lock:
            current, target = self.pair(identifier, actor, players_only=True)
            if identifier in current.get("connections", []) and current["id"] in target.get("connections", []):
                raise HTTPException(409, "Ya están conectados.")
            if identifier in current.get("incoming_requests", []):
                raise HTTPException(409, "Ya recibiste una solicitud de este jugador. Puedes aceptarla o rechazarla.")
            self.append(current, "outgoing_requests", identifier)
            self.append(target, "incoming_requests", current["id"])
            self.repository.save_pair(current, target)
            return own_user(current)

    def accept(self, identifier, actor):
        with lock:
            current, target = self.pair(identifier, actor, players_only=True)
            if identifier not in current.get("incoming_requests", []) or current["id"] not in target.get("outgoing_requests", []):
                raise HTTPException(409, "No tienes una solicitud pendiente de este jugador.")
            self.remove(current, "incoming_requests", identifier)
            self.remove(target, "outgoing_requests", current["id"])
            self.append(current, "connections", identifier)
            self.append(target, "connections", current["id"])
            self.repository.save_pair(current, target)
            return own_user(current)

    def clear_request(self, identifier, actor, incoming=False):
        with lock:
            current, target = self.pair(identifier, actor, active=False)
            own_field, other_field = ("incoming_requests", "outgoing_requests") if incoming else ("outgoing_requests", "incoming_requests")
            if identifier not in current.get(own_field, []):
                raise HTTPException(409, "Esta solicitud ya no está pendiente.")
            self.remove(current, own_field, identifier)
            self.remove(target, other_field, current["id"])
            self.repository.save_pair(current, target)
            return own_user(current)

    def disconnect(self, identifier, actor):
        with lock:
            current, target = self.pair(identifier, actor, active=False)
            self.remove(current, "connections", identifier)
            self.remove(target, "connections", current["id"])
            self.repository.save_pair(current, target)
            return own_user(current)

    def follow(self, identifier, actor, following=True):
        with lock:
            current, target = self.pair(identifier, actor, active=following)
            if following and not is_player(target):
                raise HTTPException(404, "Solo puedes seguir perfiles de jugadores disponibles.")
            if following:
                self.append(current, "following", identifier)
            else:
                self.remove(current, "following", identifier)
            return own_user(self.repository.save(current))
