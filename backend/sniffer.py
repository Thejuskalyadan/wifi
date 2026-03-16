from scapy.all import sniff, IP

seen_devices = set()

def detect_devices(packet):

    if packet.haslayer(IP):

        src = packet[IP].src
        dst = packet[IP].dst

        # show only local devices
        if src.startswith("192.168."):

            if src not in seen_devices:
                seen_devices.add(src)
                print(" New device detected:", src)

sniff(prn=detect_devices, store=0)