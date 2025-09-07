document.getElementById("quizForm").addEventListener("submit", function(e) {
  e.preventDefault();

  let subject = document.getElementById("q1").value;
  let interest = document.getElementById("q2").value;
  const preference = document.getElementById("q3").value;
  let career = "";

  // Simple matching logic
  if (subject === "science" && interest === "helping"  && preference === "people") {
    career = "Doctor";
  } else if (subject === "math" && interest === "solving" && preference === "technology") {
    career = "Engineer";
  } else if (subject === "art" && interest === "creating" && preference === "people") {
    career = "Designer";
  } else if (subject === "sports" && interest === "leading") {
    career = "Sports Coach";
  } else if (subject === "business" && interest === "managing" && preference === "people") {
    career = "Business Manager";
  } else if (subject === "english" && interest === "writing") {
    career = "Content Writer";
  } else if (subject === "business" && interest === "leading") {
    career = "Entrepreneur";
  } else {
    career = "Teacher";  //default suggestion
  }

  // Redirect to result page with career
  window.location.href = "result.html?career=" + encodeURIComponent(career);
});
