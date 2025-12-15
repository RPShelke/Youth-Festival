function generateTicket() {
  let name = document.getElementById("name").value;
  let event = document.getElementById("event").value;
  let dateValue = document.getElementById("date").value;

  if (name === "") {
    alert("Please enter participant name");
    return;
  }

  // Convert date to DD/MM/YYYY
  let dateObj = new Date(dateValue);
  let formattedDate =
    String(dateObj.getDate()).padStart(2, '0') + "/" +
    String(dateObj.getMonth() + 1).padStart(2, '0') + "/" +
    dateObj.getFullYear();

  let ticketId = "YF-" + Math.floor(1+ Math.random() * 500);

  document.getElementById("ticket").style.display = "block";
  document.getElementById("tName").innerText = name;
  document.getElementById("tEvent").innerText = event;
  document.getElementById("tDate").innerText = formattedDate;
  document.getElementById("tId").innerText = ticketId;

  document.getElementById("qrcode").innerHTML = "";
  new QRCode("qrcode", {
    text: ticketId + " | " + name + " | " + event,
    width: 100,
    height: 100
  });
}

function downloadTicket() {
  const ticket = document.getElementById("ticket");

  html2canvas(ticket).then(canvas => {
    const link = document.createElement("a");
    link.download = "HANUMAN_CHALISA_TICKET.png";
    link.href = canvas.toDataURL("image/png");
    link.click();
  });
}
