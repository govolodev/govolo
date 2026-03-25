from rest_framework import viewsets
from .models import CMSPageSection, Destination, Enquiry, Testimonial, TourPackage
from .permissions import IsAdminOnly, IsAdminOrReadOnly, IsPublicCreateAdminRead
from .serializers import (
    CMSPageSectionSerializer,
    DestinationSerializer,
    EnquirySerializer,
    TestimonialSerializer,
    TourPackageSerializer,
)


class DestinationViewSet(viewsets.ModelViewSet):
    queryset = Destination.objects.all()
    serializer_class = DestinationSerializer
    filterset_fields = ['region', 'slug']
    permission_classes = [IsAdminOrReadOnly]


class TourPackageViewSet(viewsets.ModelViewSet):
    queryset = TourPackage.objects.select_related('destination').all()
    serializer_class = TourPackageSerializer
    filterset_fields = ['destination__slug', 'is_featured', 'slug']
    permission_classes = [IsAdminOrReadOnly]


class TestimonialViewSet(viewsets.ModelViewSet):
    queryset = Testimonial.objects.filter(is_published=True)
    serializer_class = TestimonialSerializer
    permission_classes = [IsAdminOrReadOnly]


class EnquiryViewSet(viewsets.ModelViewSet):
    queryset = Enquiry.objects.select_related('package').all().order_by('-created_at')
    serializer_class = EnquirySerializer
    http_method_names = ['get', 'post', 'head', 'options']
    permission_classes = [IsPublicCreateAdminRead]


class CMSPageSectionViewSet(viewsets.ModelViewSet):
    queryset = CMSPageSection.objects.all()
    serializer_class = CMSPageSectionSerializer
    permission_classes = [IsAdminOnly]
