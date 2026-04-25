from rest_framework.decorators import api_view
from rest_framework.response import Response

@api_view(['GET'])
def get_locations(request):
    data = [
        {"id": 1, "user_id": 1, "latitude": 18.52, "longitude": 73.85},
        {"id": 2, "user_id": 2, "latitude": 18.55, "longitude": 73.52},
        {"id": 3, "user_id": 3, "latitude": 18.48, "longitude": 83.97},
    ]
    return Response(data)