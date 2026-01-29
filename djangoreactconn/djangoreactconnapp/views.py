from django.shortcuts import render
from rest_framework.decorators import api_view
from rest_framework.response import Response
from .models import Std_info
from .serializer import studentserializer

# Create your views here.
@api_view(["GET"])
def FeatchallStudent(request):
    sdb = Std_info.objects.all()
    seri = studentserializer(sdb, many= True)
    response = Response(seri.data)
    return response

