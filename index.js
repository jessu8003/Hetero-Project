
    // Open popup when any "middle section" button is clicked
    document.querySelectorAll('.about-readmore-btn, .milestones-btn, .portfolio-btn, .explore-btn').forEach(function(btn){
      btn.addEventListener('click', function(e){
        e.preventDefault();
        document.getElementById('popupOverlay').style.display = 'flex';
      });
    });
    
    // Close popup
    function closePopup(){
      document.getElementById('popupOverlay').style.display = 'none';
    }
    
    // Optionally reset form after submit
    document.getElementById('popupForm').addEventListener('submit',function(e){
      e.preventDefault();
      // You can add form integration here (ex: with Google Sheets)
      alert('Form submitted!');
      closePopup();
      this.reset();
    });
    