function submitFeedback(event) {
  event.preventDefault();

  const email = document.getElementById("email").value.trim();
  const contact = document.getElementById("contact").value.trim();
  const message = document.getElementById("message").value.trim();

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const mobilePattern = /^[0-9]{10}$/;

  if (!emailPattern.test(email)) {
    alert("Enter valid email");
    return;
  }

  if (!mobilePattern.test(contact)) {
    alert("Enter valid 10-digit mobile number");
    return;
  }

  const feedback = {
    email,
    contact,
    message
  };

  let feedbacks = JSON.parse(localStorage.getItem("feedbacks")) || [];

  feedbacks.push(feedback);

  localStorage.setItem("feedbacks", JSON.stringify(feedbacks));

  alert("Feedback submitted successfully!");

  event.target.reset();
}