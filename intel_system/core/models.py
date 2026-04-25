from django.db import models

class Agent(models.Model):
    name = models.CharField(max_length=100)
    role = models.CharField(max_length=10)
    email = models.EmailField(unique=True)
    password = models.TextField()

class Location(models.Model):
    user = models.ForeignKey(Agent, on_delete=models.CASCADE)
    latitude = models.FloatField()
    longitude = models.FloatField()
    timestamp = models.DateTimeField(auto_now_add=True)

class Alert(models.Model):
    user = models.ForeignKey(Agent, on_delete=models.CASCADE)
    type = models.CharField(max_length=50)
    risk_score = models.FloatField()
    message = models.TextField()     

