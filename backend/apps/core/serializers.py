from django.conf import settings
from django.core.mail import send_mail
from rest_framework import serializers
from .models import CMSPageSection, Destination, Enquiry, ItineraryDay, Testimonial, TourPackage


class DestinationSerializer(serializers.ModelSerializer):
    class Meta:
        model = Destination
        fields = '__all__'


class ItineraryDaySerializer(serializers.ModelSerializer):
    class Meta:
        model = ItineraryDay
        fields = ['day_number', 'title', 'activities', 'accommodation_notes']


class TourPackageSerializer(serializers.ModelSerializer):
    destination_name = serializers.CharField(source='destination.name', read_only=True)
    destination_slug = serializers.CharField(source='destination.slug', read_only=True)
    itinerary_days = ItineraryDaySerializer(many=True, read_only=True)

    class Meta:
        model = TourPackage
        fields = '__all__'


class TestimonialSerializer(serializers.ModelSerializer):
    class Meta:
        model = Testimonial
        fields = '__all__'


class EnquirySerializer(serializers.ModelSerializer):
    package_slug = serializers.CharField(write_only=True, required=False)

    class Meta:
        model = Enquiry
        fields = ['id', 'full_name', 'email', 'phone', 'message', 'created_at', 'package', 'package_slug']
        read_only_fields = ['id', 'created_at', 'package']

    def create(self, validated_data):
        package_slug = validated_data.pop('package_slug', None)
        if package_slug:
            validated_data['package'] = TourPackage.objects.filter(slug=package_slug).first()
        enquiry = super().create(validated_data)
        package_title = enquiry.package.title if enquiry.package else 'General Enquiry'
        send_mail(
            subject=f'New enquiry for {package_title}',
            message=(
                f'Name: {enquiry.full_name}\n'
                f'Email: {enquiry.email}\n'
                f'Phone: {enquiry.phone}\n'
                f'Package: {package_title}\n\n'
                f'Message:\n{enquiry.message}\n'
            ),
            from_email=settings.DEFAULT_FROM_EMAIL,
            recipient_list=[settings.ADMIN_NOTIFICATION_EMAIL],
            fail_silently=True,
        )
        return enquiry


class CMSPageSectionSerializer(serializers.ModelSerializer):
    class Meta:
        model = CMSPageSection
        fields = '__all__'
