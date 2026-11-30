from PIL import Image

DEFAULT_QUALITY = 85


class Thumbnails:
    def resize(
        self,
        image: Image,
        quality: int = DEFAULT_QUALITY,
    ) -> None:
        image.thumbnail((256, 256))
        image.save(self.path, quality=quality)
