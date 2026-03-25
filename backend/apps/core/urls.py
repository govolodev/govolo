from rest_framework.routers import DefaultRouter
from .views import CMSPageSectionViewSet, DestinationViewSet, EnquiryViewSet, TestimonialViewSet, TourPackageViewSet

router = DefaultRouter()
router.register('destinations', DestinationViewSet, basename='destinations')
router.register('packages', TourPackageViewSet, basename='packages')
router.register('testimonials', TestimonialViewSet, basename='testimonials')
router.register('enquiries', EnquiryViewSet, basename='enquiries')
router.register('cms-sections', CMSPageSectionViewSet, basename='cms-sections')

urlpatterns = router.urls
