# DHCP Server Dashboard

The DHCP Server Dashboard is a web-based interface designed to display information about a DHCP server.
The dashboard allows users to view server status, network information, firewall status, connected DHCP clients, and recent DHCP logs.

## Front-End Technologies and Files
- The project uses HTML (index.html) to build the dashboard
- CSS (style.css) for its design
- JavaScript (script.js) to handle and display data
- JSON (data.json) to provide server information.
- The README.md file contains the project documentation.

## Dashboard Features

1. Server Status: Shows if the DHCP server is running or stopped, and its PID.
2. Server Interface: Shows the network interface and server IP.
3. IP Pool Range: Shows the IP range and lease time.
4. Firewall Status: Shows if the firewall is active and if UDP port 67 is allowed.
5. DHCP Clients: Shows connected clients and their IP, MAC, hostname, and lease information.
6. Recent DHCP Logs: Shows recent DHCP requests and acknowledgments.
7. Refresh Button: Updates the dashboard with the latest data.

## Code Description

The HTML code creates the dashboard sections, the CSS code controls their appearance, and the JavaScript code reads the JSON data and displays the server information. The Refresh button loads the latest available data.
