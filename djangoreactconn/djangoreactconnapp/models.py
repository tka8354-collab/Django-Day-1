from django.db import models



# Create your models here.
class Std_info(models.Model):
    sid = models.IntegerField(primary_key=True)
    sname = models.CharField(max_length=250)
    email = models.EmailField(max_length=250)

    class Meta:
        db_table = 'std_info'