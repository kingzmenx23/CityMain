from datetime import date, datetime, time, timedelta
from typing import NamedTuple

from django.core.management.base import BaseCommand
from django.db import transaction
from django.utils import timezone

from core.models import Business, City, Event, Place, Service, ServiceSlot

DEMO_BUSINESS_DESCRIPTION = "Fictional listing for development only."
DEMO_EVENT_VENUE = "Demo venue (not a real reservation)"
DEMO_SERVICE_DESCRIPTION = "Demonstration appointment only"

EVENT_LEAD_DAYS = 14
EVENT_START = time(17, 0)
EVENT_DURATION = timedelta(hours=2)
EVENT_CAPACITY = 25

SLOT_DAY_OFFSETS = (14, 15, 16)
SLOT_START = time(11, 0)
SLOT_CAPACITY = 1
SERVICE_DURATION_MINUTES = 30


class PlaceSeed(NamedTuple):
    name: str
    category: str
    description: str


class BusinessSeed(NamedTuple):
    category: str
    name: str


class EventSeed(NamedTuple):
    title: str
    day_offset: int  # days after the first demo event


class ServiceSeed(NamedTuple):
    business_category: str
    name: str


PLACES = (
    PlaceSeed("Fort Kochi", "heritage",
              "Example listing; confirm visiting details with official sources."),
    PlaceSeed("Chinese Fishing Nets", "heritage",
              "Example listing; confirm access details with official sources."),
    PlaceSeed("Mattancherry Palace", "heritage",
              "Example listing; verify opening information before visiting."),
)

BUSINESSES = (
    BusinessSeed("salon", "Demo Harbour Salon"),
    BusinessSeed("store", "Demo Kochi Local Store"),
    BusinessSeed("restaurant", "Demo Coast Restaurant"),
    BusinessSeed("hotel", "Demo Riverside Hotel"),
)

EVENTS = (
    EventSeed("Demo Kochi Art Walk", 0),
    EventSeed("Demo Music Evening", 1),
)

SERVICES = (
    ServiceSeed("salon", "Demo Haircut"),
    ServiceSeed("store", "Demo Store Consultation"),
)


def local_datetime(day: date, at: time) -> datetime:
    """Combine a date and time in the project's current time zone."""
    return timezone.make_aware(datetime.combine(day, at))


class Command(BaseCommand):
    help = "Create explicitly labeled demo-only Kochi listings and sample slots."

    def handle(self, *args, **options):
        self.created = 0
        self.existing = 0
        today = timezone.localdate()

        with transaction.atomic():
            city = self._seed_city()
            self._seed_places(city)
            businesses = self._seed_businesses(city)
            self._seed_events(city, today)
            self._seed_services(businesses, today)

        self.stdout.write(self.style.SUCCESS(
            f"Demo Kochi listings seeded ({self.created} created, "
            f"{self.existing} already present). "
            "No real bookings or businesses are connected."
        ))

    # ------------------------------ helpers ------------------------------

    def _get_or_create(self, model, defaults=None, **lookup):
        obj, created = model.objects.get_or_create(defaults=defaults, **lookup)
        if created:
            self.created += 1
        else:
            self.existing += 1
        return obj

    # ------------------------------ seeders ------------------------------

    def _seed_city(self) -> City:
        return self._get_or_create(
            City, slug="kochi", defaults={"name": "Kochi"},
        )

    def _seed_places(self, city: City) -> None:
        for seed in PLACES:
            self._get_or_create(
                Place,
                city=city,
                name=seed.name,
                defaults={
                    "category": seed.category,
                    "description": seed.description,
                    "is_published": True,
                    "is_demo": True,
                },
            )

    def _seed_businesses(self, city: City) -> dict[str, Business]:
        return {
            seed.category: self._get_or_create(
                Business,
                city=city,
                name=seed.name,
                defaults={
                    "category": seed.category,
                    "description": DEMO_BUSINESS_DESCRIPTION,
                    "is_published": True,
                    "is_approved": True,
                    "is_demo": True,
                },
            )
            for seed in BUSINESSES
        }

    def _seed_events(self, city: City, today: date) -> None:
        first_day = today + timedelta(days=EVENT_LEAD_DAYS)

        for seed in EVENTS:
            starts_at = local_datetime(first_day + timedelta(days=seed.day_offset), EVENT_START)
            self._get_or_create(
                Event,
                city=city,
                title=seed.title,
                defaults={
                    "venue": DEMO_EVENT_VENUE,
                    "starts_at": starts_at,
                    "ends_at": starts_at + EVENT_DURATION,
                    "capacity": EVENT_CAPACITY,
                    "is_published": True,
                    "is_demo": True,
                    "is_free": True,
                },
            )

    def _seed_services(self, businesses: dict[str, Business], today: date) -> None:
        for seed in SERVICES:
            service = self._get_or_create(
                Service,
                business=businesses[seed.business_category],
                name=seed.name,
                defaults={
                    "description": DEMO_SERVICE_DESCRIPTION,
                    "duration_minutes": SERVICE_DURATION_MINUTES,
                },
            )
            for offset in SLOT_DAY_OFFSETS:
                self._get_or_create(
                    ServiceSlot,
                    service=service,
                    starts_at=local_datetime(today + timedelta(days=offset), SLOT_START),
                    defaults={"capacity": SLOT_CAPACITY},
                )