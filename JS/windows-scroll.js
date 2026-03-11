




// To scroll to top

  window.onscroll = function () {
    const btn = document.getElementById("scrollBtn");

    // To Check if user has reached the bottom of the page
    const scrollTop = window.scrollY ;
    const windowHeight = window.innerHeight;
    const fullHeight = document.documentElement.scrollHeight;

    // JS CSS to hide and unhide button
    if (scrollTop + windowHeight >= fullHeight - 470) {
      btn.style.display = "block"; // Show button
    } else {
      btn.style.display = "none"; // Hide button
    }
  };

  // function to scroll to top 
  function scrollToTop() {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  }