from core.repository import DocumentRepository


class RelationshipRepository(DocumentRepository):
    collection = "users"

    def save_pair(self, first, second):
        self.save(first)
        self.save(second)
