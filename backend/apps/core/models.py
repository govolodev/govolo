from django.db import models


class Destination(models.Model):
    name = models.CharField(max_length=120)
    slug = models.SlugField(unique=True)
    region = models.CharField(max_length=80)
    short_description = models.TextField()
    hero_image = models.URLField()
    seo_title = models.CharField(max_length=150, blank=True)
    seo_description = models.TextField(blank=True)

    def __str__(self):
        return self.name


class TourPackage(models.Model):
    destination = models.ForeignKey(Destination, on_delete=models.CASCADE, related_name='packages')
    title = models.CharField(max_length=180)
    slug = models.SlugField(unique=True)
    duration_days = models.PositiveIntegerField()
    starting_price = models.DecimalField(max_digits=10, decimal_places=2)
    highlights = models.JSONField(default=list)
    inclusions = models.JSONField(default=list)
    exclusions = models.JSONField(default=list)
    hero_image = models.URLField()
    is_featured = models.BooleanField(default=False)
    seo_title = models.CharField(max_length=150, blank=True)
    seo_description = models.TextField(blank=True)

    def __str__(self):
        return self.title


class ItineraryDay(models.Model):
    tour_package = models.ForeignKey(TourPackage, on_delete=models.CASCADE, related_name='itinerary_days')
    day_number = models.PositiveIntegerField()
    title = models.CharField(max_length=180)
    activities = models.TextField()
    accommodation_notes = models.TextField(blank=True)

    class Meta:
        ordering = ['day_number']


class Testimonial(models.Model):
    name = models.CharField(max_length=100)
    location = models.CharField(max_length=100)
    rating = models.PositiveSmallIntegerField(default=5)
    review = models.TextField()
    is_published = models.BooleanField(default=True)


class Enquiry(models.Model):
    package = models.ForeignKey(TourPackage, null=True, blank=True, on_delete=models.SET_NULL, related_name='enquiries')
    full_name = models.CharField(max_length=120)
    email = models.EmailField()
    phone = models.CharField(max_length=30)
    message = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)


class CMSPageSection(models.Model):
    section_key = models.CharField(max_length=100, unique=True)
    title = models.CharField(max_length=180)
    content = models.TextField()
    image_url = models.URLField(blank=True)
