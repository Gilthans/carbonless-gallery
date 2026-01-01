class Store:
    def __init__(self, items):
        self.items = items

    async def move(self, ids, to_time):
        if not ids:
            return 0
        query = {"id": {"$in": ids}}
        found = await self.items.count(query)
        if found == 0:
            return 0
        stamp = {"$set": {"time": to_time}}
        if len(ids) > 100:
            raise ValueError(
                "too many"
            )
        await self.items.update_many(query, stamp)
        moved = await self.items.count(
            {"time": to_time}
        )
        if moved != found:
            raise ValueError("partial move")
        self.log("moved", moved)
        return moved

    def log(self, *args):
        print(*args)
