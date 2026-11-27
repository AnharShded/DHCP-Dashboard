/* const refreshButton = document.getElementById("refreshBtn");
const message = document.getElementById("message");

refreshButton.addEventListener("click", function () {
    message.textContent =
        "Backend is not connected yet.";
});
*/
//===========

//Get data from  server
function loadDashboard() {

    fetch("data.json") // مكان الرابط
    .then(response => response.json())

    .then(data => {

        //Server Status
        if (data.server.status == "running") {
            document.getElementById("serverStatus").textContent = "Running";
        } else {
            document.getElementById("serverStatus").textContent = "Stopped";
        }

        document.getElementById("serverPID").textContent = data.server.pid;

        //Network Information
        document.getElementById("interfaceName").textContent = data.network.interface;
        document.getElementById("serverIP").textContent = data.network.ip;

        //IP Pool
        document.getElementById("ipPool").textContent =
            data.network.poolStart + " - " + data.network.poolEnd;

        document.getElementById("leaseTime").textContent =
            data.network.leaseTime + " seconds";

        //Firewall Status
        if (data.firewall.status == "active") {
            document.getElementById("firewallStatus").textContent = "Active";
        } else {
            document.getElementById("firewallStatus").textContent = "Inactive";
        }

        document.getElementById("firewallPort").textContent = data.firewall.portStatus;

        //DHCP Clients
        let table = document.getElementById("clientsTableBody");
        table.innerHTML = "";

        if (data.clients.length == 0) {
            table.innerHTML = "<tr><td colspan='6'>No clients found</td></tr>";
        } else {
            for (let i = 0; i < data.clients.length; i++) {

                let client = data.clients[i];
                let row = table.insertRow();

                row.insertCell().textContent = client.ip;
                row.insertCell().textContent = client.mac;
                row.insertCell().textContent = client.hostname;
                row.insertCell().textContent = client.leaseStart;
                row.insertCell().textContent = client.leaseEnd;
                row.insertCell().textContent = client.status;
            }
        }

        //DHCP Logs
        let logs = document.getElementById("logsContainer");
        logs.innerHTML = "";

        if (data.logs.length == 0) {
            logs.textContent = "No recent logs";
        } else {
            for (let i = 0; i < data.logs.length; i++) {
                logs.innerHTML += "<p>" + data.logs[i] + "</p>";
            }
        }

        document.getElementById("connectionStatus").textContent =
            "Connected to DHCP Server";

    })
    .catch(error => {
        document.getElementById("connectionStatus").textContent =
            "Backend is not connected";
    
});
}

//Refresh Button
document.getElementById("refreshBtn").addEventListener("click", function() {
    loadDashboard();
});
loadDashboard();