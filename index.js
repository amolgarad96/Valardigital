//  this code is to handle hamburger
 
 var hamburger = document.querySelector('.nav-hamburger');
  var navLinks = document.querySelector('.nav-link');
  hamburger.addEventListener('click', function() {
    var expanded = this.getAttribute('aria-expanded') === 'true';
    this.setAttribute('aria-expanded', String(!expanded));
    navLinks.style.display = expanded ? '' : 'flex';
    navLinks.style.flexDirection = 'column';
    navLinks.style.position = 'absolute';
    navLinks.style.top = '64px';
    navLinks.style.left = '0';
    navLinks.style.right = '0';
    navLinks.style.background = '#fdfcfa';
    navLinks.style.padding = '16px 24px 24px';
    // navLinks.style.borderBottom = '1px solid #d4e8d4';
    navLinks.style.zIndex = '200';
    navLinks.style.color = 'white';
    navLinks.style.background= 'rgba(255, 255, 255, 0.25)';
    navLinks.style.backdropFilter = 'blur(2px)'
    if (expanded) navLinks.removeAttribute('style');
  });

//   z-index: 200;
//     color: white;
//     background: rgba(255, 255, 255, 0.25);
//     backdrop-filter: blur(2px);
//     -webkit-backdrop-filter: blur(10px);


    const featureItems = document.querySelectorAll(".feature-item");
    const featureImage = document.getElementById("featureMainImage");

    featureItems.forEach((item) => {

        item.addEventListener("click", () => {

            // Remove active class
            featureItems.forEach((el) => {
                el.classList.remove("active");
            });

            // Add active class
            item.classList.add("active");

            // Change image
            const newImage = item.getAttribute("data-image");

            featureImage.style.opacity = 0;

            setTimeout(() => {
                featureImage.src = newImage;
                featureImage.style.opacity = 1;
            }, 200);

        });

    });


    const faqItems = document.querySelectorAll(".faq-item");

    faqItems.forEach((item) => {

        const question = item.querySelector(".faq-question");

        question.addEventListener("click", () => {

            const isOpen = item.classList.contains("open");

            faqItems.forEach((faq) => {
                faq.classList.remove("open");
            });

            if (!isOpen) {
                item.classList.add("open");
            }

        });

    });