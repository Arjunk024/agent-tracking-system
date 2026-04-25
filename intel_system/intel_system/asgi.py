import os
from channels.routing import ProtocolTypeRouter, URLRouter
from django.core.asgi import get_asgi_application
from django.urls import path
from core.consumers import LocationConsumer

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'intel_system.settings')

application = ProtocolTypeRouter({
    "http": get_asgi_application(),
    "websocket": URLRouter([
        path("ws/locations/", LocationConsumer.as_asgi()),
    ]),
})