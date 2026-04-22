from django.db import models


class User(models.Model):
    """Stores registered users. Password stored as plain text
    for simplicity; use Django's built-in auth in production."""
    
    username = models.CharField(max_length=100, unique=True)
    password = models.CharField(max_length=100)

    def __str__(self):
        return self.username


class Product(models.Model):
    """Represents a store product. image_url stores a link
    to an external image."""
    
    name = models.CharField(max_length=200)
    description = models.TextField()
    price = models.DecimalField(max_digits=10, decimal_places=2)
    image_url = models.URLField()
    category = models.CharField(max_length=100)

    def __str__(self):
        return self.name


class Order(models.Model):
    """Stores orders."""
    
    user = models.ForeignKey(User, on_delete=models.CASCADE)
    product = models.ForeignKey(Product, on_delete=models.CASCADE)
    ordered_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.user.username} ordered {self.product.name}"