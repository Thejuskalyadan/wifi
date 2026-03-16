from scapy.all import ARP, Ether, srp
import time
import requests

known_devices = set()

def get_vendor(mac):

    try:
        url = f"https://api.macvendors.com/{mac}"
        response = requests.get(url, timeout=5)

        if response.status_code == 200:
            return response.text
        else:
            return "Unknown"

    except:
        return "Unknown"


def scan_network():

    target_ip = "192.168.2.0/24"

    arp = ARP(pdst=target_ip)
    ether = Ether(dst="ff:ff:ff:ff:ff:ff")

    packet = ether / arp

    result = srp(packet, timeout=3, verbose=0)[0]

    current_devices = set()

    for sent, received in result:

        device = (received.psrc, received.hwsrc)
        current_devices.add(device)

    return current_devices


print("🔎 Initial network scan...\n")

known_devices = scan_network()

for ip, mac in known_devices:

    vendor = get_vendor(mac)

    print("Device:")
    print("IP:", ip)
    print("MAC:", mac)
    print("Vendor:", vendor)
    print("-----------------------")

print("\n Monitoring network for new devices...\n")


while True:

    time.sleep(20)

    current_devices = scan_network()

seen_macs = set()

for device in current_devices:

    ip, mac = device

    if mac not in seen_macs:

        vendor = get_vendor(mac)

        print("\n⚠ NEW DEVICE DETECTED")
        print("IP:", ip)
        print("MAC:", mac)
        print("Vendor:", vendor)
        print("-----------------------")

        seen_macs.add(mac)

    known_devices = current_devices