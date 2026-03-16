from flask import Flask, jsonify
from flask_cors import CORS
from scapy.all import ARP, Ether, srp
import requests

app = Flask(__name__)
CORS(app)

def get_vendor(mac):
    try:
        url = f"https://api.macvendors.com/{mac}"
        r = requests.get(url, timeout=3)

        if r.status_code == 200:
            return r.text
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

    devices = []

    for sent, received in result:

        ip = received.psrc
        mac = received.hwsrc
        vendor = get_vendor(mac)

        devices.append({
            "ip": ip,
            "mac": mac,
            "vendor": vendor
        })

    return devices

@app.route("/devices")
def get_devices():
    devices = scan_network()
    return jsonify(devices)

if __name__ == "__main__":
    app.run(port=5000, debug=True)
