from scapy.all import ARP, Ether, srp

# network range
target_ip = "192.168.2.0/24"

arp = ARP(pdst=target_ip)
ether = Ether(dst="ff:ff:ff:ff:ff:ff")

packet = ether/arp

result = srp(packet, timeout=3, verbose=0)[0]

print("Devices on the network:")
print("-----------------------------------")

for sent, received in result:
    print(f"IP: {received.psrc}   MAC: {received.hwsrc}")