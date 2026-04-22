from django.urls import path
from . import views
urlpatterns = [
# ■■ User ■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■
path('register', views.register, name='register'),
path('login', views.login, name='login'),
# ■■ Product ■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■
path('products', views.get_products, name='get_products'),
path('products/add', views.add_product, name='add_product'),
path('products/update/<int:pk>', views.update_product, name='update_product'),
path('products/delete/<int:pk>', views.delete_product, name='delete_product'),
# ■■ Order ■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■
path('order', views.place_order, name='place_order'),
path('orders/<int:user_id>',views.get_orders, name='get_orders'),
]