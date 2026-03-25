from django.contrib import admin
from .models import CMSPageSection, Destination, Enquiry, ItineraryDay, Testimonial, TourPackage

admin.site.register(Destination)
admin.site.register(TourPackage)
admin.site.register(ItineraryDay)
admin.site.register(Testimonial)
admin.site.register(Enquiry)
admin.site.register(CMSPageSection)
