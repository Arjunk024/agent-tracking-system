from django.contrib import admin
from .models import Location
from .models import Agent, Location

admin.site.register(Agent)
admin.site.register(Location)

