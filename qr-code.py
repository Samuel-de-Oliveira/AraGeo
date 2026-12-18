# QR Code Generator!
# USAGE: python qr-code.py "[Link of the solid]" [Image name]

# QRCode python module
import qrcode
from qrcode.image.styledpil import StyledPilImage
from qrcode.image.styles.moduledrawers.pil import RoundedModuleDrawer

import sys
import os

args: list = sys.argv[1:] # Arguments
if not len(args) >= 2:
    # Error message in case of no arguments.
    # The program needs the complete 2 arguments to work
    print(
        "There isn't enough arguments...",
        '\n\033[33;1mUSAGE:\033[m python qr-code.py "[Link of the solid]" [Image name]',
    )
    sys.exit()

# Main
if __name__ == "__main__":
    # Start QR Code
    qr = qrcode.QRCode(
        version=1,
        error_correction=qrcode.constants.ERROR_CORRECT_H,
        box_size=10,
        border=4,
    )

    # Render QR Code
    qr.add_data(args[0])
    qr.make(fit=True)

    # Set Color
    img = qr.make_image(
        image_factory=StyledPilImage,
        module_drawer=RoundedModuleDrawer(radius_ratio=0.6),
        eye_drawer=RoundedModuleDrawer(radius_ratio=1.0),
        fill_color="black",
        back_color="white",
    )

    # Create QR Code directory
    os.makedirs("qr-codes", exist_ok=True)
    img.save(f"qr-codes/{args[1]}.svg")
