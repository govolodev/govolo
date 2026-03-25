import graphene
from graphene_django import DjangoObjectType
from apps.core.models import Destination, Testimonial, TourPackage


class DestinationType(DjangoObjectType):
    class Meta:
        model = Destination
        fields = '__all__'


class TourPackageType(DjangoObjectType):
    class Meta:
        model = TourPackage
        fields = '__all__'


class TestimonialType(DjangoObjectType):
    class Meta:
        model = Testimonial
        fields = '__all__'


class Query(graphene.ObjectType):
    destinations = graphene.List(DestinationType)
    packages = graphene.List(TourPackageType)
    testimonials = graphene.List(TestimonialType)

    def resolve_destinations(root, info):
        return Destination.objects.all()

    def resolve_packages(root, info):
        return TourPackage.objects.all()

    def resolve_testimonials(root, info):
        return Testimonial.objects.filter(is_published=True)


schema = graphene.Schema(query=Query)
