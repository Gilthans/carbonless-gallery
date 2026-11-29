from PIL import Image

DEFAULT_QUALITY = 85


class Thumbnails:
    def resize(self, image: Image) -> None:
        image.thumbnail((256, 256))
        image.save(self.path, quality=DEFAULT_QUALITY)
