from channels.generic.websocket import AsyncWebsocketConsumer
import json
from .models import Location

class LocationConsumer(AsyncWebsocketConsumer):
    async def connect(self):
        await self.accept()

        locations = list(Location.objects.values())

        await self.send(text_data=json.dumps(locations))