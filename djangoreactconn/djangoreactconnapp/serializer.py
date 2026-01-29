from rest_framework.serializers import ModelSerializer
from .models import Std_info

class studentserializer(ModelSerializer):
    class Meta:
        model = Std_info
        fields = '__all__'