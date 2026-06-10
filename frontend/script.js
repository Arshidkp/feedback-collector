
const SERVER_URL = "http://localhost:5000";

async function submitFeedback() {

  const nameInput    = document.getElementById("nameInput");
  const messageInput = document.getElementById("messageInput");
  const statusMsg    = document.getElementById("statusMessage");

  const name    = nameInput.value.trim();    // .trim() removes extra spaces
  const message = messageInput.value.trim();

  if (name === "" || message === "") {
    statusMsg.textContent = "Please enter your name and feedback!";
    statusMsg.className   = "error";
    return; 
  }

  try {

    const response = await fetch(SERVER_URL + "/addFeedback", {
      method: "POST",                          
      headers: {
        "Content-Type": "application/json"     
      },
      body: JSON.stringify({                   
        name: name,
        message: message
      })
    });

    if (response.ok) {
      statusMsg.textContent = "Feedback submitted successfully!";
      statusMsg.className   = "success";

      nameInput.value    = "";
      messageInput.value = "";

      loadFeedbacks();

    } else {
      const data = await response.json();
      statusMsg.textContent = "Error: " + data.error;
      statusMsg.className   = "error";
    }

  } catch (error) {
    statusMsg.textContent = "Cannot connect to server. Is the backend running?";
    statusMsg.className   = "error";
  }

  setTimeout(function() {
    statusMsg.textContent = "";
    statusMsg.className   = "";
  }, 4000);

}


async function loadFeedbacks() {

  const feedbackList = document.getElementById("feedbackList");

  try {

    const response = await fetch(SERVER_URL + "/feedbacks");

    const feedbacks = await response.json();

    feedbackList.innerHTML = "";

    if (feedbacks.length === 0) {
      feedbackList.innerHTML = "<p>No feedbacks yet. Be the first to submit!</p>";
      return;
    }

    
    feedbacks.forEach(function(feedback) {

      const card = document.createElement("div");
      card.className = "feedback-card";

      const date = new Date(feedback.createdAt);
      const dateString = date.toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric"
      });

      
      card.innerHTML =
        '<p class="card-name"> ' + feedback.name + '</p>' +
        '<p class="card-message">' + feedback.message + '</p>' +
        '<p class="card-date"> ' + dateString + '</p>' +
        '<button class="delete-btn" onclick="deleteFeedback(\'' + feedback._id + '\')">🗑 Delete</button>';

      feedbackList.appendChild(card);

    });

  } catch (error) {
    feedbackList.innerHTML = "<p>Could not load feedbacks. Is the backend running?</p>";
  }

}


async function deleteFeedback(feedbackId) {

  const confirmed = confirm("Are you sure you want to delete this feedback?");

  if (!confirmed) {
    return; 
  }

  try {

    const response = await fetch(SERVER_URL + "/feedback/" + feedbackId, {
      method: "DELETE"   
    });

    if (response.ok) {
      
      loadFeedbacks();
    } else {
      alert("Could not delete feedback. Please try again.");
    }

  } catch (error) {
    alert("Cannot connect to server. Is the backend running?");
  }

}


loadFeedbacks();
